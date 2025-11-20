type DisplayProps = {
	value: string
	previousValue: string | null
	operation: string | null
}

export const Display = ({value, previousValue, operation}: DisplayProps) => {
	return (
		<div className='display'>
			{previousValue && operation && (
				<div className='display-preview'>
					{previousValue} {operation}
				</div>
			)}
			{value}
		</div>
	)
}
