import { getShippingAvailability as getShippingAvailabilityTool } from '#tools/orders/getShippingAvailability.mjs'
import { DELIVERY_MODES, BLOCKED_ORDER_DATES } from '#enums/tools/orders.mjs'

export async function getShippingAvailability(args) {
	// validar que existan artículos en el pedido
	if (!args.deliveryMode) {
		return { success: false, message: 'El modo de entrega es requerido.' }
	}

	const isDelivery = args.deliveryMode === DELIVERY_MODES.HOME_DELIVERY

	// Obtener disponibilidad de envío desde la herramienta
	const availability = await getShippingAvailabilityTool(isDelivery)

	// Verificar si se obtuvo correctamente
	if (!availability || availability.length === 0) {
		console.error('No se pudo obtener la disponibilidad para: ', args.deliveryMode)
		return {
			success: false,
			message: 'No se pudo obtener la disponibilidad de envío.'
		}
	}

	const filteredAvailability = availability.filter((day) => !BLOCKED_ORDER_DATES.includes(day.date))
	if (filteredAvailability.length === 0) {
		return {
			success: false,
			message: 'No hay fechas disponibles para asignar pedidos en este momento.',
			blockedDates: BLOCKED_ORDER_DATES
		}
	}

	console.info('🧩 Respuesta de función <getShippingAvailability>: \n', JSON.stringify(filteredAvailability, null, 2))
	return {
		success: true,
		availability: filteredAvailability,
		blockedDates: BLOCKED_ORDER_DATES
	}
}
