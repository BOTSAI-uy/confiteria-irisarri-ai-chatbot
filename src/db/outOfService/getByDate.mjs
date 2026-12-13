import { OutOfServiceDb } from './data.mjs'
import { CacheData } from './cacheData.mjs'

export async function getByDate(date) {
	try {
		const dateObj = toLocalDate(date)
		if (Number.isNaN(dateObj.getTime())) {
			throw new TypeError('Fecha inválida')
		}

		const dateKey = formatLocalDate(dateObj)

		// validar caché
		const cachedOutOfService = CacheData.get(dateKey)
		if (cachedOutOfService !== null) {
			return cachedOutOfService
		}

		// obtener datos desde la base de datos
		const outOfService = await OutOfServiceDb.getByDate(dateObj)
		console.log('Fuera de servicio obtenido de la base de datos:', dateKey)

		// almacenar en caché
		if (outOfService) {
			CacheData.set(dateKey, outOfService)
		}

		return outOfService
	} catch (error) {
		console.error('getByDate: Error al obtener fuera de servicio por fecha:', error.message)
		return null
	}
}

function toLocalDate(date) {
	if (date instanceof Date) return date
	if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date.trim())) {
		const [year, month, day] = date.trim().split('-').map(Number)
		return new Date(year, month - 1, day)
	}
	return new Date(date)
}

function formatLocalDate(date) {
	const year = date.getFullYear()
	const month = String(date.getMonth() + 1).padStart(2, '0')
	const day = String(date.getDate()).padStart(2, '0')
	return `${year}-${month}-${day}`
}
