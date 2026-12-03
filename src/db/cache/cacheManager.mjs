const DATA = new Map()

export const CacheManager = {
	getData(key) {
		return DATA.get(key)
	},

	addData(key, value) {
		DATA.set(key, value)
	},

	refreshData(key, keyData) {
		const data = DATA.get(key)
		if (data && typeof data.get === 'function' && data.get(keyData)) {
			console.info(`Eliminando dato de la caché para ${key} con clave ${keyData}`)
			data.delete(keyData)
			if (data.reload && typeof data.reload === 'function') {
				console.info(`Recargando dato de la caché para ${key} con clave ${keyData}`)
				data.reload(keyData)
			}
		} else {
			console.log(`No se encontró dato en la caché para ${key} con clave ${keyData}`)
		}
	},

	deleteData(key) {
		DATA.delete(key)
	}
}
