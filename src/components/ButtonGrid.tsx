import type {Operation} from '../types'

type ButtonGridProps = {
	onNumber: (num: string) => void
	onDecimal: () => void
	onPercent: () => void
	onOperation: (op: Operation) => void
	onEquals: () => void
	onClear: () => void
	onDelete: () => void
}

export const ButtonGrid = ({
	onNumber,
	onDecimal,
	onPercent,
	onOperation,
	onEquals,
	onClear,
	onDelete,
}: ButtonGridProps) => {
	return (
		<div className='buttons'>
			<button className='btn btn-function' onClick={onClear}>
				C
			</button>
			<button className='btn btn-function' onClick={onDelete}>
				DEL
			</button>
			<button className='btn btn-function' onClick={onPercent}>
				%
			</button>
			<button className='btn btn-operator' onClick={() => onOperation('/')}>
				/
			</button>

			<button className='btn' onClick={() => onNumber('7')}>
				7
			</button>
			<button className='btn' onClick={() => onNumber('8')}>
				8
			</button>
			<button className='btn' onClick={() => onNumber('9')}>
				9
			</button>
			<button className='btn btn-operator' onClick={() => onOperation('*')}>
				*
			</button>

			<button className='btn' onClick={() => onNumber('4')}>
				4
			</button>
			<button className='btn' onClick={() => onNumber('5')}>
				5
			</button>
			<button className='btn' onClick={() => onNumber('6')}>
				6
			</button>
			<button className='btn btn-operator' onClick={() => onOperation('-')}>
				-
			</button>

			<button className='btn' onClick={() => onNumber('1')}>
				1
			</button>
			<button className='btn' onClick={() => onNumber('2')}>
				2
			</button>
			<button className='btn' onClick={() => onNumber('3')}>
				3
			</button>
			<button className='btn btn-equals' onClick={onEquals}>
				=
			</button>

			<button className='btn btn-zero' onClick={() => onNumber('0')}>
				0
			</button>
			<button className='btn' onClick={onDecimal}>
				.
			</button>
		</div>
	)
}
