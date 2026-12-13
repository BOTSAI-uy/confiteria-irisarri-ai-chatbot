import { getByDate } from '#db/outOfService/getByDate.mjs'
import { sendToChannels } from '#channels/channels.mjs'
import { providerSendMessage } from '#provider/provider.mjs'

export async function checkOutOfService(userId, platform) {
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
