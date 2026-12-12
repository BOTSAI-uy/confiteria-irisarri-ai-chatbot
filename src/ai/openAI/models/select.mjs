import { AI_MODELS } from '#enums/openai/models.mjs'
import { gpt4 } from './gpt4.mjs'
import { gpt41 } from './gpt41.mjs'
import { gpt5 } from './gpt5.mjs'
import { gpt6 } from './gpt6.mjs'

const GPT4 = new Set([AI_MODELS.GPT_4O, AI_MODELS.GPT_4O_MINI])
const GPT41 = new Set([AI_MODELS.GPT_4_41, AI_MODELS.GPT_4_41_MINI, AI_MODELS.GPT_4_41_NANO])
const GPT5 = new Set([AI_MODELS.GPT_5, AI_MODELS.GPT_5_MINI, AI_MODELS.GPT_5_NANO])
const GPT6 = new Set([AI_MODELS.GPT_6_LUNA])

export function select(model) {
	if (GPT4.has(model)) {
		return gpt4
	} else if (GPT41.has(model)) {
		return gpt41
	} else if (GPT5.has(model)) {
		return gpt5
	} else if (GPT6.has(model)) {
		return gpt6
	} else {
		console.error('Invalid model:', model)
		throw new Error('Invalid model')
	}
}
