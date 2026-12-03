export const Clients = {
	clients: new Map(),

	// agregar cliente de compañía a la sesión
	addClient(key, client) {
		this.clients.set(key, client)
		return client
	},

	// obtener cliente de compañía de la sesión
	getClient(key) {
		return this.clients.get(key) || null
	}
}
