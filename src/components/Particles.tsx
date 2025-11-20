import {particles} from '../utils/particles'

export const Particles = () => {
	return (
		<div className='particles'>
			{particles.map((particle) => (
				<div
					key={particle.id}
					className='particle'
					style={{
						left: `${particle.left}%`,
						animationDelay: `${particle.delay}s`,
						animationDuration: `${particle.duration}s`,
					}}
				/>
			))}
		</div>
	)
}
