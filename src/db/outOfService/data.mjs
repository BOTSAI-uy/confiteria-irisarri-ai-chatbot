import { ENV } from '#config/config.mjs'
import { DB_HOST } from '#enums/db.mjs'

//SS MODELOS
import { OutOfServiceAppsheet } from '#services/appsheet/outOfService.mjs'

export const OutOfServiceDb = {
	//ss Mapeo de proveedores de base de datos
	dbProviders: {
		// Proveedor AppSheet
		[DB_HOST.APPSHEET]: OutOfServiceAppsheet
	},

	//ss Método para obtener el proveedor actual
	getProvider() {
		const provider = this.dbProviders[ENV.DB_HOST]
		if (!provider) {
			console.error('Proveedor de base de datos no soportado')
			throw new Error('Proveedor de base de datos no soportado')
		}
		return provider
	},

	//ss cargar registros fuera de servicio por fecha
	async getByDate(date) {
		try {
			return await this.getProvider().getByDate(date)
		} catch (error) {
			console.error('OutOfServiceDb: Error al obtener fuera de servicio por fecha:', error.message)
			throw error
		}
	}
}
