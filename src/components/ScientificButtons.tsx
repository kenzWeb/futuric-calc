type ScientificButtonsProps = {
	onSqrt: () => void
	onSquare: () => void
	onSin: () => void
	onCos: () => void
	onTan: () => void
	onLog: () => void
	onLn: () => void
	onInverse: () => void
}

export const ScientificButtons = ({
	onSqrt,
	onSquare,
	onSin,
	onCos,
	onTan,
	onLog,
	onLn,
	onInverse,
}: ScientificButtonsProps) => {
	return (
		<div className='scientific-buttons'>
			<button className='btn btn-scientific' onClick={onSqrt}>
				√
			</button>
			<button className='btn btn-scientific' onClick={onSquare}>
				x²
			</button>
			<button className='btn btn-scientific' onClick={onInverse}>
				1/x
			</button>
			<button className='btn btn-scientific' onClick={onSin}>
				sin
			</button>
			<button className='btn btn-scientific' onClick={onCos}>
				cos
			</button>
			<button className='btn btn-scientific' onClick={onTan}>
				tan
			</button>
			<button className='btn btn-scientific' onClick={onLog}>
				log
			</button>
			<button className='btn btn-scientific' onClick={onLn}>
				ln
			</button>
		</div>
	)
}
