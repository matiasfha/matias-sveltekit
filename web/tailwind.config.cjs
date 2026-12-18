/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: "class",
	content: [
		"./src/**/*.{html,js,svelte,ts}",
	],
	theme: {
		fontFamily: {
			'sans': ['Poppins', 'sans-serif'],
			'body': ['Anonymous Pro', 'monospace'],
			'mono': ['"Fira Code"', '"Anonymous Pro"', 'monospace']
		},
		extend: {
			colors: {
				// Tailwind 3.1 predates zinc-950; DESIGN.md's Obsidian Ink canvas needs it.
				zinc: { 950: '#09090b' },
				'primary': {
					DEFAULT: '#06b6d4',
					50: '#ecfeff',
					100: '#cffafe',
					200: '#a5f3fc',
					300: '#67e8f9',
					400: '#22d3ee',
					500: '#06b6d4',
					600: '#0891b2',
					700: '#0e7490',
					800: '#155e75',
					900: '#164e63',
					950: '#083344'
				},
				'ebony-clay': { DEFAULT: '#18181b', '50': '#f4f4f5', '100': '#e4e4e7', '200': '#d4d4d8', '300': '#a1a1aa', '400': '#71717a', '500': '#52525b', '600': '#3f3f46', '700': '#27272a', '800': '#18181b', '900': '#09090b' },
				'purple': { DEFAULT: '#06b6d4' },
				'blueGray': '#94a3b8'
			},
			typography: theme => {
				const fontSize = size => {
					const result = theme(`fontSize.${size}`)
					return Array.isArray(result) ? result[0] : result
				}
				return {
					DEFAULT: {
						css: [
							{
								a: {
									textDecoration: 'none',
									whiteSpace: 'pre-wrap',
									color: '#0e7490' // cyan-700: 5.4:1 on white (AA)
								},
								hr: { borderColor: theme('colors.zinc.200') },
								'strong, h1, h2, h3, h4, h5, h6': {
									color: theme('colors.zinc.900')
								},
								'h1, h2, h3, h4, h5, h6': {
									margin: '0 auto',
									whiteSpace: 'pre-wrap'
								},
								strong: {
									fontWeight: theme('fontWeight.bold'),
									fontSize: fontSize('lg'),
								},
								pre: {
									backgroundColor: theme('colors.zinc.900')
								},
								code: {
									fontSize: '0.9em',
									letterSpacing: '-0.5px',
									padding: '4.5px 6px',
									margin: '1px -1px',
									borderRadius: '3px',
									color: '#0e7490',
									fontStyle: 'normal'
								},
								'code::before': { content: 'none' },
								'code::after': { content: 'none' },
								th: {
									color: theme('colors.zinc.900')
								}
							}
						]
					},
					dark: {
						css: [
							{
								'strong, h1, h2, h3, h4, h5, h6': {
									color: theme('colors.white')
								},
								a: {
									color: '#22d3ee'
								},
								code: {
									color: '#22d3ee'
								},
								th: {
									color: theme('colors.white')
								}
							}
						]
					},
					light: {
						css: [
							{
								hr: { borderColor: theme('colors.zinc.200') },
								'strong, h1, h2, h3, h4, h5, h6': {
									color: theme('colors.zinc.900')
								},
								a: {
									color: '#0e7490'
								}
							}
						]
					}
				}
			}
		}
	},
	plugins: [
		require('@tailwindcss/typography'),
	],
}
