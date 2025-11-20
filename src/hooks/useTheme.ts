import {useCallback, useState} from 'react'
import type {Theme} from '../types'

export const useTheme = (playSound: (freq: number, dur: number) => void) => {
	const [theme, setTheme] = useState<Theme>('cyan')

	const cycleTheme = useCallback(() => {
		const themes: Theme[] = ['cyan', 'purple', 'green']
		const currentIndex = themes.indexOf(theme)
		const nextTheme = themes[(currentIndex + 1) % themes.length]
		setTheme(nextTheme)
		playSound(800, 0.1)
	}, [theme, playSound])

	return {theme, cycleTheme}
}
