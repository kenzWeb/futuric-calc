import {useCallback} from 'react'

export const useSound = (enabled: boolean) => {
	const playSound = useCallback(
		(frequency: number, duration: number) => {
			if (!enabled) return
			const audioContext = new (window.AudioContext ||
				(window as unknown as {webkitAudioContext: typeof AudioContext})
					.webkitAudioContext)()
			const oscillator = audioContext.createOscillator()
			const gainNode = audioContext.createGain()
			oscillator.connect(gainNode)
			gainNode.connect(audioContext.destination)
			oscillator.frequency.value = frequency
			oscillator.type = 'sine'
			gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
			gainNode.gain.exponentialRampToValueAtTime(
				0.01,
				audioContext.currentTime + duration,
			)
			oscillator.start(audioContext.currentTime)
			oscillator.stop(audioContext.currentTime + duration)
		},
		[enabled],
	)

	return playSound
}
