export const DELIVERY_MODES = Object.freeze({
	HOME_DELIVERY: 'domicilio',
	PICKUP: 'recogida'
})

// métodos de pago
export const PAYMENT_METHODS = Object.freeze({
	CASH: 'contado',
	CREDIT: 'crédito'
})

// fechas bloqueadas para asignación de pedidos (AAAA-MM-DD)
export const BLOCKED_ORDER_DATES = Object.freeze([
	'2026-12-23',
	'2026-12-24',
	'2026-12-30',
	'2026-12-31'
])
