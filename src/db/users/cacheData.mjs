import { getCacheDuration } from '#config/config.mjs'
import { CacheManager } from '#db/cache/cacheManager.mjs'

const CACHE_TTL = getCacheDuration()
export const CacheData = {
	cache: new Map(),

	// Obtener dato de la caché
	get(key) {
		const cached = this.cache.get(key)
		if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
			return cached.value
		}
		this.cache.delete(key)
		return null
	},

	// Obtener dato de la caché por plataforma
	getByPlatform(id, platform) {
		const currentTime = Date.now()

		for (const cached of this.cache.values()) {
			// Solo verificar validez del cache sin eliminarlo
			if (currentTime - cached.timestamp < CACHE_TTL) {
				const platformData = cached.value[platform]
				if (platformData?.id === id) {
					return cached.value
				}
			}
		}
		return null
	},

	// Establecer dato en la caché
	set(key, value) {
		this.cache.set(key, {
			value,
			timestamp: Date.now()
		})
	},

	// Eliminar dato de la caché
	delete(key) {
		this.cache.delete(key)
	},

	// Limpiar la caché
	clear() {
		this.cache.clear()
	}
}

CacheManager.addData('users', CacheData)
