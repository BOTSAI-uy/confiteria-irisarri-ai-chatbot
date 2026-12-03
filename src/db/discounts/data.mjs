//SS MODELOS
import { DiscountAppsheet } from '#services/appsheet/discounts.mjs'

export const DiscountsDb = {
	//ss Método para obtener el proveedor actual
	getProvider() {
		return new DiscountAppsheet()
	}
}
