import { getServices } from '#config/services/services.mjs'

export function getCredentials(inboxId) {
	const services = getServices()
	const chatwoot = services.find((service) => service.platform === 'chatwoot')
	if (!chatwoot) {
		console.error('Chatwoot - eventMessages: No se encontraron servicios de chatwoot')
		return null
	}
	const inbox = chatwoot.messageBox.find((messageBox) => String(messageBox.inboxId) === String(inboxId))
	if (!inbox) {
		console.error('Chatwoot - getCredentials: No se encontró la bandeja de entrada')
		return null
	}
	return { chatwoot, inbox }
}
