type ControlButtonsProps = {
	soundEnabled: boolean
	copied: boolean
	onThemeChange: () => void
	onSoundToggle: () => void
	onCopy: () => void
}

export const ControlButtons = ({
	soundEnabled,
	copied,
	onThemeChange,
	onSoundToggle,
	onCopy,
}: ControlButtonsProps) => {
	return (
		<div className='top-controls'>
			<button
				className='control-btn'
				onClick={onThemeChange}
				title='Сменить тему'
			>
				🎨
			</button>
			<button
				className='control-btn'
				onClick={onSoundToggle}
				title={soundEnabled ? 'Выключить звук' : 'Включить звук'}
			>
				{soundEnabled ? '🔊' : '🔇'}
			</button>
			<button
				className={`control-btn ${copied ? 'copied' : ''}`}
				onClick={onCopy}
				title='Скопировать результат'
			>
				{copied ? '✓' : '📋'}
			</button>
		</div>
	)
}
