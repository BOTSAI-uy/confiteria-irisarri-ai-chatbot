//SS MODELOS
import { SendRequestTagsAppsheet } from '#services/appsheet/sendRequestTags.mjs'

export const SendRequestTagsDb = {
	//ss Método para obtener el proveedor actual
	getProvider() {
		return new SendRequestTagsAppsheet()
	}
}
