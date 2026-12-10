import { SpeedInsights } from "@vercel/speed-insights/next"
import { Metadata } from 'next'
import { Header } from "@components/header"
import { MotionProvider } from "@components/motion-provider"
import { Instrument_Sans, Instrument_Serif } from 'next/font/google'
import React from "react"
import { Analytics } from "@vercel/analytics/react"

import './globals.css'

const instrumentSans = Instrument_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-instrument-sans', adjustFontFallback: false })
const instrumentSerif = Instrument_Serif({
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-instrument-serif',
	weight: "400",
	adjustFontFallback: false
});

const instrumentSerifItalic = Instrument_Serif({
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-instrument-italic',
	weight: "400", style: 'italic', adjustFontFallback: false
});


export const metadata: Metadata = {
	title: 'Platô Development',
	description: 'Dê vida ao seu projeto com a Platô. Desenvolvimento de websites totalmente customizados e design personalizado para impulsionar sua presença online.',
	other: {
		"google-site-verification": "_Agkqak1Myh13hbcGo7Qnv0dTCEGcmtLQYnEtOTXidw"
	}
}

export default function RootLayout({
	children
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="pt-BR" suppressHydrationWarning className={`${instrumentSans.className} ${instrumentSerif.variable} ${instrumentSerifItalic.variable} bg-primary`} >
			<body>
				<MotionProvider>
					<a
						href="#main-content"
						className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
					>
						Pular para o conteúdo
					</a>
					<Header />
					<main id="main-content">
						{children}
					</main>
					<SpeedInsights />
				</MotionProvider>
				<Analytics />
			</body>
		</html>
	)
}
