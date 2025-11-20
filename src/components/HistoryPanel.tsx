import type {HistoryItem} from '../types'

type HistoryPanelProps = {
	show: boolean
	history: HistoryItem[]
	onToggle: () => void
	onClear: () => void
	onSelectItem: (result: string) => void
}

export const HistoryPanel = ({
	show,
	history,
	onToggle,
	onClear,
	onSelectItem,
}: HistoryPanelProps) => {
	return (
		<>
			<button className='history-toggle' onClick={onToggle}>
				{show ? '✕' : '📜'}
			</button>

			{show && (
				<div className='history-panel'>
					<div className='history-header'>
						<span>История</span>
						<button onClick={onClear} className='clear-history'>
							Очистить
						</button>
					</div>
					<div className='history-list'>
						{history.length === 0 ? (
							<div className='history-empty'>Пусто</div>
						) : (
							history
								.map((item, i) => (
									<div
										key={i}
										className='history-item'
										onClick={() => onSelectItem(item.result)}
									>
										<div className='history-expression'>{item.expression}</div>
										<div className='history-result'>= {item.result}</div>
									</div>
								))
								.reverse()
						)}
					</div>
				</div>
			)}
		</>
	)
}
