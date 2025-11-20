import {useEffect} from 'react'
import type {Operation} from '../types'

type KeyboardHandlers = {
	handleNumber: (num: string) => void
	handleDecimal: () => void
	handlePercent: () => void
	handleOperation: (op: Operation) => void
	handleEquals: () => void
	handleClear: () => void
	handleDelete: () => void
	copyToClipboard: () => void
}

export const useKeyboard = (handlers: KeyboardHandlers) => {
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key >= '0' && e.key <= '9') {
				handlers.handleNumber(e.key)
			} else if (e.key === '.') {
				handlers.handleDecimal()
			} else if (e.key === '%') {
				handlers.handlePercent()
			} else if (
				e.key === '+' ||
				e.key === '-' ||
				e.key === '*' ||
				e.key === '/'
			) {
				handlers.handleOperation(e.key as Operation)
			} else if (e.key === 'Enter' || e.key === '=') {
				e.preventDefault()
				handlers.handleEquals()
			} else if (e.key === 'Escape') {
				handlers.handleClear()
			} else if (e.key === 'Backspace') {
				handlers.handleDelete()
			} else if (e.key === 'c' || e.key === 'C') {
				handlers.copyToClipboard()
			}
		}

		window.addEventListener('keydown', handleKeyDown)
		return () => window.removeEventListener('keydown', handleKeyDown)
	}, [handlers])
}
