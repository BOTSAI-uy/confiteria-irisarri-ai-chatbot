//SS MODELOS
import { DailyArticlesAppsheet } from '#services/appsheet/dailyArticles.mjs'

export const DailyArticlesDb = {
	//ss Método para obtener el proveedor actual
	getProvider() {
		return DailyArticlesAppsheet
	},

	//ss cargar todos los artículos
	async getAllDailyArticles() {
		try {
			return await this.getProvider().getAllDailyArticles()
		} catch (error) {
			console.error('DailyArticlesDb: Error al obtener todos los artículos:', error.message)
			throw error
		}
	},

	//ss cargar artículo por código
	async getDailyArticleByCode(code) {
		try {
			return await this.getProvider().getDailyArticleByCode(code)
		} catch (error) {
			console.warn('DailyArticlesDb: Error al obtener el artículo por código:', error.message)
			throw error
		}
	},

	//ss cargar artículos actualizados desde una fecha
	async getUpdatedDailyArticles(sinceDate) {
		try {
			return await this.getProvider().getUpdatedDailyArticles(sinceDate)
		} catch (error) {
			console.error('DailyArticlesDb: Error al obtener artículos actualizados:', error.message)
			throw error
		}
	}
}
