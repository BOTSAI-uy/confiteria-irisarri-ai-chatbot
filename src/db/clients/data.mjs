import { isFacturappActive } from '#config/config.mjs'
import { FACTURAPP_ACCESS } from '#enums/facturapp.mjs'

//SS MODELOS
import { ClientsAppsheet } from '#services/appsheet/clients.mjs'
import { ClientsFacturapp } from '#services/facturapp/clients.mjs'

export const ClientsDb = {
	//ss Método para obtener el proveedor actual
	getProvider() {
		if (isFacturappActive(FACTURAPP_ACCESS.CLIENTS)) {
			return ClientsFacturapp
		}
		return ClientsAppsheet
	},

	//ss cargar cliente por código
	async getClientByCode(code) {
		try {
			return await this.getProvider().getClientByCode(code)
		} catch (error) {
			console.error('ClientsDb: Error al obtener el cliente por código:', error.message)
			throw error
		}
	},

	//ss cargar cliente por teléfono
	async getClientByPhone(phone) {
		try {
			return await this.getProvider().getClientByPhone(phone)
		} catch (error) {
			console.info(`ClientsDb: No se encontró el cliente por teléfono: ${phone}`)
			throw error
		}
	},

	//ss cargar cliente por dni
	async getClientByDni(dni) {
		try {
			return await this.getProvider().getClientByDni(dni)
		} catch (error) {
			console.warn(`ClientsDb: Error al obtener el cliente por dni: ${dni}`)
			throw error
		}
	},

	//ss cargar cliente por rut
	async getClientByRut(rut) {
		try {
			return await this.getProvider().getClientByRut(rut)
		} catch (error) {
			console.warn(`ClientsDb: Error al obtener el cliente por rut: ${rut}`)
			throw error
		}
	},

	//ss agregar nuevo cliente
	async addNewClient(clientData) {
		try {
			return await this.getProvider().addNewClient(clientData)
		} catch (error) {
			console.error('ClientsDb: Error al crear nuevo cliente:', error.message)
			throw error
		}
	}
}
