import { agentResponse } from '#ai/agent.mjs'
import { formatIncomingMessage } from '#utilities/formatIncomingMessage.mjs'

export function reactionMessage(message, userId, host, messageOriginType, list) {
	const contentType = 'reactionMessage'
	console.log(`baileys - Reacción: ${contentType}`)
	const text = message.message.reactionMessage.text

	// Verificar que se ha añadido el mensaje
	if (!text) {
		console.log('Se elimino la reacción a un mensaje')
		return
	}

	void agentResponse(userId, { type: 'text', text }, messageOriginType, 'whatsapp', message)
	const formatMessage = formatIncomingMessage('whatsapp', 'baileys', 'user', userId, host, {
		type: 'text',
		text
	})
	list.push(formatMessage)
}
