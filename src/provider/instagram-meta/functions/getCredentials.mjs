import { getServices } from '#config/services/services.mjs'

export function getCredentials() {
	const services = getServices()
	const meta = services.find((service) => service.platform === 'instagram' && service.provider === 'meta')
	if (meta) {
		return meta
	} else {
		return null
	}
}
