import type {HistoryItem, Operation} from '../types'
import {ButtonGrid} from './ButtonGrid'
import {ControlButtons} from './ControlButtons'
import {Display} from './Display'
import {HistoryPanel} from './HistoryPanel'
import {MemoryButtons} from './MemoryButtons'
import {Particles} from './Particles'
import {ScientificButtons} from './ScientificButtons'

type CalculatorProps = {
	theme: string
	display: string
	previousValue: string | null
	operation: Operation | null
	history: HistoryItem[]
	showHistory: boolean
	soundEnabled: boolean
	copied: boolean
	scientificMode: boolean
	memory: number
	onThemeChange: () => void
	onSoundToggle: () => void
	onCopy: () => void
	onHistoryToggle: () => void
	onHistoryClear: () => void
	onHistorySelect: (result: string) => void
	onNumber: (num: string) => void
	onDecimal: () => void
	onPercent: () => void
	onOperation: (op: Operation) => void
	onEquals: () => void
	onClear: () => void
	onDelete: () => void
	onScientificToggle: () => void
	onMemoryAdd: () => void
	onMemorySubtract: () => void
	onMemoryRecall: () => void
	onMemoryClear: () => void
	onSqrt: () => void
	onSquare: () => void
	onSin: () => void
	onCos: () => void
	onTan: () => void
	onLog: () => void
	onLn: () => void
	onInverse: () => void
}

export const Calculator = ({
	theme,
	display,
	previousValue,
	operation,
	history,
	showHistory,
	soundEnabled,
	copied,
	scientificMode,
	memory,
	onThemeChange,
	onSoundToggle,
	onCopy,
	onHistoryToggle,
	onHistoryClear,
	onHistorySelect,
	onNumber,
	onDecimal,
	onPercent,
	onOperation,
	onEquals,
	onClear,
	onDelete,
	onScientificToggle,
	onMemoryAdd,
	onMemorySubtract,
	onMemoryRecall,
	onMemoryClear,
	onSqrt,
	onSquare,
	onSin,
	onCos,
	onTan,
	onLog,
	onLn,
	onInverse,
}: CalculatorProps) => {
	return (
		<div className={`calculator-container theme-${theme}`}>
			<Particles />

			<div className={`calculator ${scientificMode ? 'scientific-mode' : ''}`}>
				<ControlButtons
					soundEnabled={soundEnabled}
					copied={copied}
					onThemeChange={onThemeChange}
					onSoundToggle={onSoundToggle}
					onCopy={onCopy}
				/>

				<button
					className={`scientific-toggle ${scientificMode ? 'active' : ''}`}
					onClick={onScientificToggle}
					title='Научный режим'
				>
					{scientificMode ? 'π' : 'f(x)'}
				</button>

				<HistoryPanel
					show={showHistory}
					history={history}
					onToggle={onHistoryToggle}
					onClear={onHistoryClear}
					onSelectItem={onHistorySelect}
				/>

				<Display
					value={display}
					previousValue={previousValue}
					operation={operation}
				/>

				{memory !== 0 && <div className='memory-indicator'>M: {memory}</div>}

				<MemoryButtons
					hasMemory={memory !== 0}
					onMemoryAdd={onMemoryAdd}
					onMemorySubtract={onMemorySubtract}
					onMemoryRecall={onMemoryRecall}
					onMemoryClear={onMemoryClear}
				/>

				{scientificMode && (
					<ScientificButtons
						onSqrt={onSqrt}
						onSquare={onSquare}
						onSin={onSin}
						onCos={onCos}
						onTan={onTan}
						onLog={onLog}
						onLn={onLn}
						onInverse={onInverse}
					/>
				)}

				<ButtonGrid
					onNumber={onNumber}
					onDecimal={onDecimal}
					onPercent={onPercent}
					onOperation={onOperation}
					onEquals={onEquals}
					onClear={onClear}
					onDelete={onDelete}
				/>
			</div>
		</div>
	)
}
