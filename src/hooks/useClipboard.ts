import {useCallback, useState} from 'react'

export const useClipboard = (
	playSound: (freq: number, dur: number) => void,
) => {
	const [copied, setCopied] = useState(false)

	const copyToClipboard = useCallback(
		(text: string) => {
			navigator.clipboard.writeText(text)
			setCopied(true)
			playSound(1000, 0.1)
			setTimeout(() => setCopied(false), 2000)
		},
		[playSound],
	)

	return {copied, copyToClipboard}
}
