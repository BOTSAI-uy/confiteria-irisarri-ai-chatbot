import { getServices } from '#config/services/services.mjs'

export function getCredentials() {
	const services = getServices()
	const chatwoot = services.find((service) => service.platform === 'chatwoot')
	if (chatwoot) {
		return chatwoot
	} else {
		return null
	}
}
