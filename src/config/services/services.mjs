import { readServicesConfig } from './functions/readServicesConfig.mjs'

let SERVICES = null

export function getServices() {
	if (!SERVICES) {
		SERVICES = readServicesConfig()
	}
	return SERVICES
}
