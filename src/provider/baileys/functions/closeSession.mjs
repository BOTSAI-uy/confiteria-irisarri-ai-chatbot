import { provider } from '#provider/provider.mjs'

export async function closeSession() {
	if (provider.whatsapp.sock) {
		console.log('Cerrando sesión')
		try {
			await provider.whatsapp.sock.logout()
			console.info('Sesión cerrada correctamente')
		} catch (e) {
			console.error('Error al cerrar sesión:', e)
		}
		return true
	} else {
		console.warn('No hay proveedor de WhatsApp activo')
		return false
	}
}
