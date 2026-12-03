import { getConversation } from './api/getConversation.mjs'

export async function findContactConversation(contactId, inboxId, status = 'open') {
	const conversations = await getConversation(inboxId, status)
	if (!conversations) {
		console.error('Error al buscar conversación en whatsapp')
		return null
	}

	if (!conversations.data.payload || !Array.isArray(conversations.data.payload)) {
		console.error('no se logro encontrar conversación en esta bandeja')
		return null
	}
	const conversation = conversations.data.payload.find((c) => String(c.meta.sender.id) === String(contactId))
	if (!conversation) {
		console.log(`no se encontró conversación de usuario: ${contactId}`)
		return null
	}
	return conversation
}
