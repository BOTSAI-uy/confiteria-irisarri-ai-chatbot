import { getCacheDuration } from '#config/config.mjs'
import { CacheManager } from '#db/cache/cacheManager.mjs'
import { getPromotionById } from '#db/promotions/getPromotionById.mjs'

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

	// Establecer dato en la caché
	set(key, value) {
		this.cache.set(key, {
			value,
			timestamp: Date.now()
		})
	},

	// Limpiar la caché
	clear() {
		this.cache.clear()
	},

	// Recargar dato específico
	async reload(key) {
		const promotion = await getPromotionById(key)
		if (promotion) {
			console.info(`Promoción recargada en caché para ID ${key}`)
		}
	}
}

CacheManager.addData('outOfService', CacheData)
