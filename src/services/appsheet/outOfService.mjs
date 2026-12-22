import { appsheetClient } from './appsheetClient.mjs'

const NAME_TABLE = 'OutOfService'

export const OutOfServiceAppsheet = {
	async getByDate(date) {
		//Format date to "YYYY-MM-DD" string using local time
		const year = date.getFullYear()
		const month = String(date.getMonth() + 1).padStart(2, '0')
		const day = String(date.getDate()).padStart(2, '0')
		const formattedDate = `${year}-${month}-${day}`
		const res = await SCHEMA.find({
			Selector: `Filter(${NAME_TABLE}, [date] = "${formattedDate}")`
		})
		if (!res) {
			return null
		}
		return res
	}
}

export const SCHEMA = appsheetClient.createSchema(NAME_TABLE, {
	id: {
		type: 'string',
		primary: true
	},
	date: {
		type: 'string'
	},
	type: {
		type: 'string'
	},
	startTime: {
		type: 'string'
	},
	endTime: {
		type: 'string'
	},
	message: {
		type: 'string'
	},
	notify: {
		type: 'boolean'
	},
	templateId: {
		type: 'string'
	},
	assistants: {
		type: 'array',
		itemType: 'string'
	}
})
