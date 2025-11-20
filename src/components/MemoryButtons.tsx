type MemoryButtonsProps = {
	hasMemory: boolean
	onMemoryAdd: () => void
	onMemorySubtract: () => void
	onMemoryRecall: () => void
	onMemoryClear: () => void
}

export const MemoryButtons = ({
	hasMemory,
	onMemoryAdd,
	onMemorySubtract,
	onMemoryRecall,
	onMemoryClear,
}: MemoryButtonsProps) => {
	return (
		<div className='memory-buttons'>
			<button className='btn btn-memory' onClick={onMemoryClear}>
				MC
			</button>
			<button
				className={`btn btn-memory ${hasMemory ? 'has-value' : ''}`}
				onClick={onMemoryRecall}
			>
				MR
			</button>
			<button className='btn btn-memory' onClick={onMemoryAdd}>
				M+
			</button>
			<button className='btn btn-memory' onClick={onMemorySubtract}>
				M-
			</button>
		</div>
	)
}
