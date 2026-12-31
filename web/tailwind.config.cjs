/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: "class",
	content: [
		"./src/**/*.{html,js,svelte,ts}",
	],
	theme: {
		fontFamily: {
			'sans': ['Poppins', '"Poppins Fallback"', '"Poppins Fallback Android"', 'sans-serif'],
			'body': ['Anonymous Pro', 'monospace'],
			'mono': ['"Fira Code"', '"Anonymous Pro"', 'monospace']
		},
		extend: {
			colors: {
				// Tailwind 3.1 predates the 950 shades; without them dark:*-950 classes are silently dropped.
				zinc: { 950: '#09090b' },
				cyan: { 950: '#083344' },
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
				return {
					DEFAULT: {
						css: [
							{
								// Colours come from variables so `dark:prose-invert` (and prose-zinc) can swap them.
								// Fixed colours here stayed zinc-900 in dark mode: dark headings on a dark page.
								a: {
									textDecoration: 'none',
									whiteSpace: 'pre-wrap',
									color: 'var(--prose-link)' // app.css: cyan-700 light (5.4:1), cyan-400 dark
								},
								hr: { borderColor: theme('colors.zinc.200') },
								'h1, h2, h3, h4, h5, h6': {
									color: 'var(--tw-prose-headings)',
									whiteSpace: 'pre-wrap'
								},
								// Bold is emphasis, not a size change.
								// More space above a heading than below it (the old 0 margin glued it to the text).
								h2: { marginTop: '2em', marginBottom: '0.5em' },
								h3: { marginTop: '1.75em', marginBottom: '0.5em' },
								strong: {
									color: 'var(--tw-prose-bold)',
									fontWeight: theme('fontWeight.bold')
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
									color: 'var(--prose-code)',
									fontStyle: 'normal'
								},
								'code::before': { content: 'none' },
								'code::after': { content: 'none' },
								th: {
									color: 'var(--tw-prose-headings)'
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
