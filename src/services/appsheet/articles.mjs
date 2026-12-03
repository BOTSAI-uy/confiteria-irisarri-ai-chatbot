import { getData } from '#utilities/appsheet/getData.mjs'
import { revertFormatDateTime } from '#utilities/appsheet/formatDateTime.mjs'

const NAME_TABLE = 'ARTICLES'

export const ArticlesAppsheet = {
	// ss obtener todos los artículos
	async getAllArticles() {
		const res = await getData(NAME_TABLE)
		const result = DataFormatter.buildData(res)
		return Array.isArray(result) ? result : [result]
	},

	//ss obtener artículo por código
	async getArticleByCode(code) {
		const res = await getData(NAME_TABLE, {
			Selector: `Filter(${NAME_TABLE}, [code] = "${code}")`
		})
		return DataFormatter.buildData(res[0])
	},

	//ss obtener artículos actualizados desde una fecha
	async getUpdatedArticles(sinceDate) {
		const dateValid = revertFormatDateTime(sinceDate)
		const res = await getData(NAME_TABLE, {
			Selector: `Filter(${NAME_TABLE}, [updateDate] > "${dateValid}")`
		})
		return DataFormatter.buildData(res)
	}
}

const DataFormatter = {
	//ss construir datos de configuración
	buildData(data) {
		const allData = Array.isArray(data) ? data : [data]

		// mapear datos al formato requerido
		const result = allData.map((item) => ({
			codigo: item.code,
			descripcion: item.description,
			descripcionAvanzada: item.advancedDescription,
			stockActual: Number.parseFloat(item.stock),
			ramo: item.branch,
			familia: item.family,
			grupo: item.group,
			precioVenta: Number.parseFloat(item.salePrice),
			unidadMedida: item.unit,
			fotoPortada: item.coverPhoto,
			fechaUpdate: item.updateDate,
			// otros campos
			active: item.active
		}))

		// validar si es un solo objeto o un array
		if (result.length === 1) {
			return result[0]
		}
		// devolver array de objetos
		return result
	}
}
