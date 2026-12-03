//SS MODELOS
import { SendRequestDataAppsheet } from '#services/appsheet/sendRequestData.mjs'

export const SendRequestDataDb = {
	//ss Método para obtener el proveedor actual
	getProvider() {
		return new SendRequestDataAppsheet()
	}
}
