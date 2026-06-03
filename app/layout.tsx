import type { Metadata } from 'next'
import { Pirata_One, Montserrat } from 'next/font/google'
import './globals.css'

const pirataOne = Pirata_One({ 
  weight: '400', 
  subsets: ['latin'], 
  variable: '--font-pirata' 
})

const montserrat = Montserrat({ 
  weight: ['400', '500', '600', '700'], 
  subsets: ['latin'], 
  variable: '--font-montserrat' 
})

export const metadata: Metadata = {
  title: "Rhetorica '26 | Annual Literary Festival",
  description:
    "Rhetorica '26 — The Fifth Edition of the Annual Literary Festival of Techno International New Town, organised by LITWITS.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${pirataOne.variable} ${montserrat.variable} bg-white`}>
      <body className="antialiased font-montserrat">{children}</body>
    </html>
  )
}
