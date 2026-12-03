import { agentResponse } from '#ai/agent.mjs'
import { formatIncomingMessage } from '#utilities/formatIncomingMessage.mjs'

export function locationMessage(message, userId, host, messageOriginType, list) {
	const contentType = 'locationMessage'
	console.log(`baileys - Ubicación: ${contentType}`)
	const degreesLatitude = message.message?.locationMessage?.degreesLatitude
	const degreesLongitude = message.message?.locationMessage?.degreesLongitude
	const text = JSON.stringify({ degreesLatitude, degreesLongitude })

	void agentResponse(userId, { type: 'text', text }, messageOriginType, 'whatsapp', message)
	const formatMessage = formatIncomingMessage('whatsapp', 'baileys', 'user', userId, host, {
		type: 'text',
		text
	})
	list.push(formatMessage)
}
