export const particles = Array.from({length: 50}).map((_, i) => ({
	id: i,
	left: Math.random() * 100,
	delay: Math.random() * 20,
	duration: 20 + Math.random() * 10,
}))
