//SS MODELOS
import { TemplatesAppsheet } from '#services/appsheet/templates.mjs'

export const TemplatesDb = {
	//ss Método para obtener el proveedor actual
	getProvider() {
		return new TemplatesAppsheet()
	}
}
