import {useState} from 'react'
import './App.css'
import {Calculator} from './components/Calculator'
import {useCalculator} from './hooks/useCalculator'
import {useClipboard} from './hooks/useClipboard'
import {useKeyboard} from './hooks/useKeyboard'
import {useMemory} from './hooks/useMemory'
import {useScientific} from './hooks/useScientific'
import {useSound} from './hooks/useSound'
import {useTheme} from './hooks/useTheme'

function App() {
	const [soundEnabled, setSoundEnabled] = useState(true)
	const [showHistory, setShowHistory] = useState(false)
	const [scientificMode, setScientificMode] = useState(false)

	const playSound = useSound(soundEnabled)
	const {theme, cycleTheme} = useTheme(playSound)
	const {copied, copyToClipboard} = useClipboard(playSound)

	const calculator = useCalculator(playSound)
	const memory = useMemory(playSound)
	const scientific = useScientific(playSound)

	useKeyboard({
		handleNumber: calculator.handleNumber,
		handleDecimal: calculator.handleDecimal,
		handlePercent: calculator.handlePercent,
		handleOperation: calculator.handleOperation,
		handleEquals: calculator.handleEquals,
		handleClear: calculator.handleClear,
		handleDelete: calculator.handleDelete,
		copyToClipboard: () => copyToClipboard(calculator.display),
	})

	const handleHistorySelect = (result: string) => {
		calculator.setDisplay(result)
		calculator.setNewNumber(true)
	}

	const handleScientificFunction = (fn: (value: string) => string) => {
		const result = fn(calculator.display)
		calculator.setDisplay(result)
		calculator.setNewNumber(true)
	}

	return (
		<Calculator
			theme={theme}
			display={calculator.display}
			previousValue={calculator.previousValue}
			operation={calculator.operation}
			history={calculator.history}
			showHistory={showHistory}
			soundEnabled={soundEnabled}
			copied={copied}
			scientificMode={scientificMode}
			memory={memory.memory}
			onThemeChange={cycleTheme}
			onSoundToggle={() => setSoundEnabled(!soundEnabled)}
			onCopy={() => copyToClipboard(calculator.display)}
			onHistoryToggle={() => setShowHistory(!showHistory)}
			onHistoryClear={calculator.clearHistory}
			onHistorySelect={handleHistorySelect}
			onNumber={calculator.handleNumber}
			onDecimal={calculator.handleDecimal}
			onPercent={calculator.handlePercent}
			onOperation={calculator.handleOperation}
			onEquals={calculator.handleEquals}
			onClear={calculator.handleClear}
			onDelete={calculator.handleDelete}
			onScientificToggle={() => setScientificMode(!scientificMode)}
			onMemoryAdd={() => memory.memoryAdd(calculator.display)}
			onMemorySubtract={() => memory.memorySubtract(calculator.display)}
			onMemoryRecall={() => {
				calculator.setDisplay(memory.memoryRecall())
				calculator.setNewNumber(true)
			}}
			onMemoryClear={memory.memoryClear}
			onSqrt={() => handleScientificFunction(scientific.sqrt)}
			onSquare={() => handleScientificFunction(scientific.square)}
			onSin={() => handleScientificFunction(scientific.sin)}
			onCos={() => handleScientificFunction(scientific.cos)}
			onTan={() => handleScientificFunction(scientific.tan)}
			onLog={() => handleScientificFunction(scientific.log)}
			onLn={() => handleScientificFunction(scientific.ln)}
			onInverse={() => handleScientificFunction(scientific.inverse)}
		/>
	)
}

export default App
