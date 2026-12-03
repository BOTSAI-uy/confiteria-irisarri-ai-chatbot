import { appsheetClient } from './appsheetClient.mjs'

const NAME_TABLE = 'OutOfService'

export const OutOfServiceAppsheet = {
	//ss cargar brain por id
	async getById(id) {
		const res = await SCHEMA.findById(id)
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
	}
})
