import {useCallback} from 'react'

export const useScientific = (
	playSound: (freq: number, dur: number) => void,
) => {
	const sqrt = useCallback(
		(value: string) => {
			playSound(650, 0.1)
			const num = parseFloat(value)
			return String(Math.sqrt(num))
		},
		[playSound],
	)

	const square = useCallback(
		(value: string) => {
			playSound(680, 0.1)
			const num = parseFloat(value)
			return String(num * num)
		},
		[playSound],
	)

	const sin = useCallback(
		(value: string) => {
			playSound(700, 0.1)
			const num = parseFloat(value)
			return String(Math.sin((num * Math.PI) / 180))
		},
		[playSound],
	)

	const cos = useCallback(
		(value: string) => {
			playSound(720, 0.1)
			const num = parseFloat(value)
			return String(Math.cos((num * Math.PI) / 180))
		},
		[playSound],
	)

	const tan = useCallback(
		(value: string) => {
			playSound(740, 0.1)
			const num = parseFloat(value)
			return String(Math.tan((num * Math.PI) / 180))
		},
		[playSound],
	)

	const log = useCallback(
		(value: string) => {
			playSound(760, 0.1)
			const num = parseFloat(value)
			return String(Math.log10(num))
		},
		[playSound],
	)

	const ln = useCallback(
		(value: string) => {
			playSound(780, 0.1)
			const num = parseFloat(value)
			return String(Math.log(num))
		},
		[playSound],
	)

	const inverse = useCallback(
		(value: string) => {
			playSound(800, 0.1)
			const num = parseFloat(value)
			return String(1 / num)
		},
		[playSound],
	)

	return {
		sqrt,
		square,
		sin,
		cos,
		tan,
		log,
		ln,
		inverse,
	}
}
