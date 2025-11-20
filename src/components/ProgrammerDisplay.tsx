type ProgrammerDisplayProps = {
	value: string
}

export const ProgrammerDisplay = ({value}: ProgrammerDisplayProps) => {
	// Remove spaces and handle potential non-numeric characters
	const cleanValue = value.replace(/\s/g, '')
	const num = parseInt(cleanValue, 10)
	const isValid = !isNaN(num) && isFinite(num) && !value.includes('.')

	if (!isValid) return null

	return (
		<div className='programmer-display'>
			<div className='prog-row'>
				<span className='prog-label'>HEX</span>
				<span className='prog-value'>{num.toString(16).toUpperCase()}</span>
			</div>
			<div className='prog-row'>
				<span className='prog-label'>OCT</span>
				<span className='prog-value'>{num.toString(8)}</span>
			</div>
			<div className='prog-row'>
				<span className='prog-label'>BIN</span>
				<span className='prog-value'>{num.toString(2)}</span>
			</div>
		</div>
	)
}
