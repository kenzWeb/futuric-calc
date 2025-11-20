import type {Operation} from '../types'

export const calculate = (
	prev: number,
	current: number,
	operation: Operation,
): number => {
	switch (operation) {
		case '+':
			return prev + current
		case '-':
			return prev - current
		case '*':
			return prev * current
		case '/':
			return prev / current
		default:
			return current
	}
}
