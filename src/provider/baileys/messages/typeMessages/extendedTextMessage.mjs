import { agentResponse } from '#ai/agent.mjs'
import { formatIncomingMessage } from '#utilities/formatIncomingMessage.mjs'

export function extendedTextMessage(message, userId, host, messageOriginType, list) {
	const contentType = 'extendedTextMessage'
	console.log(`baileys - Mensaje de texto: ${contentType}`)
	const text = message.message.extendedTextMessage.text
	void agentResponse(userId, { type: 'text', text }, messageOriginType, 'whatsapp', message)
	const formatMessage = formatIncomingMessage('whatsapp', 'baileys', 'user', userId, host, {
		type: 'text',
		text
	})
	list.push(formatMessage)
}
