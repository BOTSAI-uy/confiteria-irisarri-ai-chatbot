export const OrdersCache = {
	cache: new Map(),

	get(orderId) {
		// cargar la orden desde la caché
		const entry = this.cache.get(orderId)
		return entry ? entry.data : null
	},

	add(orderId, orderData) {
		this.cache.set(orderId, {
			data: orderData
		})
	}
}

export const OrdersInProgress = {
	cache: new Map(),

	validate(orderId, timestamp) {
		const entry = this.cache.get(orderId)

		// validar que exista la orden
		if (!entry) {
			console.warn('🔹 Orden no encontrada en caché')
			return true
		}

		// validar que el timestamp sea mayor (mas reciente)
		if (entry.timestamp > timestamp) {
			console.log('🔹 Ya hay una orden mas reciente, cancelando orden actual')
			return false
		}

		// si no se ha cancelado la orden, se puede continuar
		return true
	},

	setInProgressOrder(orderId, timestamp) {
		this.cache.set(orderId, { timestamp })
	}
}
