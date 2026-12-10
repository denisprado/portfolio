import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config = {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
	],
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: {
				"2xl": "1400px",
			},
		},

		extend: {
			fontFamily: {
				sans: ["var(--font-instrument-sans)"],
				serif: ["var(--font-instrument-serif)"],
				italic: ["var(--font-instrument-italic)"],
			},
			minHeight: {
				screenHeightWithoutHeader: "calc(100vh - 64px)",
			},
			height: {
				screenHeightWithoutHeader: "calc(100vh - 64px)",
			},
			textColor: {
				primary: "hsl(var(--primary))",
			},
			colors: {
				neutral: "hsl(var(--neutral))",
				"neutral-dark-3": "hsl(var(--neutral-dark-3))",
				"neutral-dark-2": "hsl(var(--neutral-dark-2))",
				"neutral-dark-1": "hsl(var(--neutral-dark-1))",
				"neutral-light-3": "hsl(var(--neutral-light-3))",
				"neutral-light-2": "hsl(var(--neutral-light-2))",
				"neutral-light-1": "hsl(var(--neutral-light-1))",

				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				primary: {
					DEFAULT: "hsl(var(--primary))",
					foreground: "hsl(var(--primary-foreground))",
				},
				secondary: {
					DEFAULT: "hsl(var(--secondary))",
					foreground: "hsl(var(--secondary-foreground))",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive))",
					foreground: "hsl(var(--destructive-foreground))",
				},
				info: {
					DEFAULT: "hsl(var(--info))",
				},
				muted: {
					DEFAULT: "hsl(var(--muted))",
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "hsl(var(--accent))",
					foreground: "hsl(var(--accent-foreground))",
				},
				popover: {
					DEFAULT: "hsl(var(--popover))",
					foreground: "hsl(var(--popover-foreground))",
				},
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
			keyframes: {
				"accordion-down": {
					from: { height: 0 },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: 0 },
				},
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
			},
		},
	},
	plugins: [tailwindcssAnimate],
};

export default config;
