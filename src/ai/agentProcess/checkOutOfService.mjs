import { getByDate } from '#db/outOfService/getByDate.mjs'
import { sendToChannels } from '#channels/channels.mjs'
import { providerSendMessage } from '#provider/provider.mjs'
import { getAssistantById } from '#db/assistants/getAssistantById.mjs'
import { getTemplateById } from '#provider/whatsapp-meta/templates/getTemplateById.mjs'
import { buildTemplate } from '#provider/whatsapp-meta/utilities/buildTemplate.mjs'
import { sendTemplate } from '#provider/whatsapp-meta/templates/sendTemplate.mjs'
import { isProductionEnv } from '#config/config.mjs'
import { TemporalBlock } from '#tools/temporalBlock.mjs'

export async function checkOutOfService(userId, platform, user, userIdKey, message) {
	try {
		const now = new Date()
		const outOfServiceRecords = await getByDate(now)

		// validar si existe el registro de fecha
		if (!outOfServiceRecords) {
			return false
		}

		// validar si hay un registro de fecha valido
		const records = Array.isArray(outOfServiceRecords) ? outOfServiceRecords : [outOfServiceRecords]
		const activeOutOfService = records.find((record) => isOutOfServiceActive(record, now))

		// si no hay registro de fuera de servicio valido
		if (!activeOutOfService) {
			return false
		}

		console.info(`Agente: Servicio fuera de línea (${activeOutOfService.type || 'sin tipo'})`)

		// enviar mensaje de fuera de servicio
		if (activeOutOfService.message) {
			const outOfServiceMsg = await providerSendMessage(
				userId,
				{ type: 'text', text: activeOutOfService.message },
				platform,
				'bot',
				'outgoing',
				'bot'
			)
			if (outOfServiceMsg) {
				sendToChannels(outOfServiceMsg)
			}
		}

		// enviar notificación a asistentes si está configurado
		if (activeOutOfService.notify) {
			void sendNotification(activeOutOfService, user, userIdKey, platform, message)
		}

		return true
	} catch (error) {
		console.error('checkOutOfService: Error al validar fuera de servicio:', error.message)
		return false
	}
}

function isOutOfServiceActive(record, now) {
	if (!record) return false

	// validar si aplica todo el dia
	if (record.type?.trim().toLowerCase() === 'all day') {
		return true
	}
	// validar si es rango
	else if (record.type?.trim().toLowerCase() === 'range') {
		const startSeconds = parseTimeToSeconds(record.startTime)
		const endSeconds = parseTimeToSeconds(record.endTime)

		if (startSeconds === null || endSeconds === null) {
			console.warn(`checkOutOfService: Horario inválido en rango (${record.startTime} - ${record.endTime})`)
			return false
		}

		const currentSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()
		if (startSeconds <= endSeconds) {
			return currentSeconds >= startSeconds && currentSeconds <= endSeconds
		}
		return currentSeconds >= startSeconds || currentSeconds <= endSeconds
	} else {
		console.error(`checkOutOfService: Tipo de fuera de servicio inválido: ${record.type}`)
		return false
	}
}

function parseTimeToSeconds(timeStr) {
	if (!timeStr || typeof timeStr !== 'string') return null
	const parts = timeStr.trim().split(':')
	if (parts.length < 2 || parts.length > 3) return null
	const [hours, minutes, seconds = 0] = parts.map(Number)
	if (
		Number.isNaN(hours) ||
		Number.isNaN(minutes) ||
		Number.isNaN(seconds) ||
		hours < 0 ||
		hours > 23 ||
		minutes < 0 ||
		minutes > 59 ||
		seconds < 0 ||
		seconds > 59
	) {
		return null
	}
	return hours * 3600 + minutes * 60 + seconds
}

function getIncomingMessageText(message) {
	if (message?.type === 'text' && message.text) {
		return message.text
	}
	if (message?.type === 'media') {
		return message.media?.caption || `[Multimedia: ${message.media?.fileType || 'archivo'}]`
	}
	return 'El usuario envió un mensaje mientras el servicio está fuera de línea.'
}

//ss enviar notificación a asistentes configurados en fuera de servicio
async function sendNotification(outOfService, user, userIdKey, platform, message) {
	try {
		if (!isProductionEnv()) {
			console.info('checkOutOfService: No se enviarán notificaciones porque no estamos en un entorno de producción')
			return
		}

		// validar asistentes
		if (!outOfService.assistants || outOfService.assistants.length === 0) {
			console.warn('checkOutOfService: El registro fuera de servicio no tiene asistentes asignados')
			return
		}

		// validar plantilla
		if (!outOfService.templateId) {
			console.warn('checkOutOfService: No se ha configurado una plantilla para la notificación de fuera de servicio')
			return
		}

		// cargar plantilla
		const template = await getTemplateById(outOfService.templateId)
		if (!template) {
			console.error('checkOutOfService: No se ha encontrado la plantilla con id', outOfService.templateId)
			return
		}

		// cargar asistentes
		const assistants = []
		for (const assistantId of outOfService.assistants) {
			const assistant = await getAssistantById(assistantId)
			if (assistant) {
				assistants.push(assistant)
			}
		}

		// validar asistentes encontrados
		if (assistants.length === 0) {
			console.warn('checkOutOfService: Ninguno de los asistentes asignados al fuera de servicio fue encontrado')
			return
		}

		// bloquear usuario temporalmente
		const hourMs = 60 * 60 * 1000
		const unblockDate = new Date(Date.now() + hourMs)
		const blockText = `Usuario bloqueado temporalmente hasta ${unblockDate.toLocaleString()}`
		console.info(`🧩 ${blockText}`)

		if (userIdKey) {
			TemporalBlock.addContact(userIdKey, hourMs)
		}

		const incomingText = getIncomingMessageText(message)
		const details = `${incomingText}  <${blockText}>`

		console.info('notificación fuera de servicio completa para enviar: ', details)

		// crear valores de plantilla
		const templateValues = [
			{
				key: 'nombre',
				type: 'string',
				value: user?.name || 'desconocido'
			},
			{
				key: 'telefono',
				type: 'string',
				value: user?.whatsapp?.id || user?.[platform]?.id || 'desconocido'
			},
			{
				key: 'asunto',
				type: 'string',
				value: 'Mensaje fuera de servicio'
			},
			{
				key: 'solicitud',
				type: 'string',
				value: details
			}
		]

		// construir plantilla con valores
		const builtTemplate = buildTemplate(template, templateValues)

		// enviar plantilla a cada asistente
		for (const assistant of assistants) {
			if (!assistant.whatsappId) {
				console.warn(
					`checkOutOfService: El asistente ${assistant.name} no tiene un ID de WhatsApp configurado, se omitirá la notificación`
				)
				continue
			}
			console.info(
				`Enviando notificación de fuera de servicio al asistente ${assistant.name} (${assistant.whatsappId})`
			)
			await sendTemplate(assistant.whatsappId, builtTemplate)
		}
	} catch (error) {
		console.error('checkOutOfService: Error al enviar notificación a asistentes:', error.message)
	}
}
