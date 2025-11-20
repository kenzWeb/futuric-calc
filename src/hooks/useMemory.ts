import {useCallback, useState} from 'react'

export const useMemory = (playSound: (freq: number, dur: number) => void) => {
	const [memory, setMemory] = useState<number>(0)

	const memoryAdd = useCallback(
		(value: string) => {
			const num = parseFloat(value)
			if (!isNaN(num)) {
				setMemory((prev) => prev + num)
				playSound(500, 0.1)
			}
		},
		[playSound],
	)

	const memorySubtract = useCallback(
		(value: string) => {
			const num = parseFloat(value)
			if (!isNaN(num)) {
				setMemory((prev) => prev - num)
				playSound(450, 0.1)
			}
		},
		[playSound],
	)

	const memoryRecall = useCallback(() => {
		playSound(550, 0.1)
		return String(memory)
	}, [memory, playSound])

	const memoryClear = useCallback(() => {
		setMemory(0)
		playSound(400, 0.1)
	}, [playSound])

	return {
		memory,
		memoryAdd,
		memorySubtract,
		memoryRecall,
		memoryClear,
	}
}
