import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				brand: {
					100: '#D9F0F6',
					200: '#B8E3EF',
					300: '#6CB5D0',
					400: '#59A3C2',
					500: '#478DAE',
					600: '#286786',
					700: '#245B75',
					800: '#1C455D',
					900: '#16394C',
				},
				warm: {
					50: '#FFFAF6',
					100: '#F8EFE7',
					200: '#F3E5D8',
					300: '#EAD4C2',
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		function({ addUtilities }) {
			addUtilities({
				'.scrollbar-thin': {
					'scrollbar-width': 'thin',
				},
				'.scrollbar-thumb-white\\/20': {
					'scrollbar-color': 'rgba(255, 255, 255, 0.2) transparent',
				},
				'.scrollbar-track-transparent': {
					'scrollbar-color': 'rgba(255, 255, 255, 0.2) transparent',
				},
				'.scrollbar-thin::-webkit-scrollbar': {
					width: '6px',
				},
				'.scrollbar-thin::-webkit-scrollbar-track': {
					background: 'transparent',
				},
				'.scrollbar-thin::-webkit-scrollbar-thumb': {
					background: 'rgba(255, 255, 255, 0.2)',
					'border-radius': '3px',
				},
				'.scrollbar-thin::-webkit-scrollbar-thumb:hover': {
					background: 'rgba(255, 255, 255, 0.3)',
				},
			})
		}
	],
} satisfies Config;
