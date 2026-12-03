//SS MODELOS
import { SendRequestAppsheet } from '#services/appsheet/sendRequest.mjs'

export const SendRequestDb = {
	//ss Método para obtener el proveedor actual
	getProvider() {
		return new SendRequestAppsheet()
	}
}
