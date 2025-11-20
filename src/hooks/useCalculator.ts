import {useCallback, useState} from 'react'
import type {HistoryItem, Operation} from '../types'
import {calculate} from '../utils/calculator'

export const useCalculator = (
	playSound: (freq: number, dur: number) => void,
) => {
	const [display, setDisplay] = useState('0')
	const [previousValue, setPreviousValue] = useState<string | null>(null)
	const [operation, setOperation] = useState<Operation | null>(null)
	const [newNumber, setNewNumber] = useState(true)
	const [history, setHistory] = useState<HistoryItem[]>([])

	const handleNumber = useCallback(
		(num: string) => {
			playSound(400 + parseInt(num) * 50, 0.05)
			if (newNumber) {
				setDisplay(num)
				setNewNumber(false)
			} else {
				setDisplay(display === '0' ? num : display + num)
			}
		},
		[newNumber, display, playSound],
	)

	const handleDecimal = useCallback(() => {
		playSound(350, 0.05)
		if (newNumber) {
			setDisplay('0.')
			setNewNumber(false)
		} else if (!display.includes('.')) {
			setDisplay(display + '.')
		}
	}, [newNumber, display, playSound])

	const handlePercent = useCallback(() => {
		playSound(700, 0.1)
		const value = parseFloat(display) / 100
		setDisplay(String(value))
		setNewNumber(true)
	}, [display, playSound])

	const handleOperation = useCallback(
		(op: Operation) => {
			playSound(600, 0.1)
			const current = parseFloat(display)

			if (previousValue === null) {
				setPreviousValue(display)
			} else if (operation) {
				const prev = parseFloat(previousValue)
				const result = calculate(prev, current, operation)
				setDisplay(String(result))
				setPreviousValue(String(result))
			}

			setOperation(op)
			setNewNumber(true)
		},
		[display, previousValue, operation, playSound],
	)

	const handleEquals = useCallback(() => {
		playSound(900, 0.15)
		if (operation && previousValue !== null) {
			const current = parseFloat(display)
			const prev = parseFloat(previousValue)
			const result = calculate(prev, current, operation)

			const expression = `${previousValue} ${operation} ${display}`
			setHistory((prevHistory) => [
				...prevHistory,
				{expression, result: String(result)},
			])

			setDisplay(String(result))
			setPreviousValue(null)
			setOperation(null)
			setNewNumber(true)
		}
	}, [operation, previousValue, display, playSound])

	const handleClear = useCallback(() => {
		playSound(300, 0.1)
		setDisplay('0')
		setPreviousValue(null)
		setOperation(null)
		setNewNumber(true)
	}, [playSound])

	const handleDelete = useCallback(() => {
		playSound(250, 0.05)
		if (display.length > 1) {
			setDisplay(display.slice(0, -1))
		} else {
			setDisplay('0')
			setNewNumber(true)
		}
	}, [display, playSound])

	const clearHistory = useCallback(() => {
		setHistory([])
	}, [])

	return {
		display,
		setDisplay,
		previousValue,
		operation,
		newNumber,
		setNewNumber,
		history,
		handleNumber,
		handleDecimal,
		handlePercent,
		handleOperation,
		handleEquals,
		handleClear,
		handleDelete,
		clearHistory,
	}
}
