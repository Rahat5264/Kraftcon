import React from "react"
import type { Metadata } from 'next'
import { Inter,  } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import './globals.css'
import localFont from 'next/font/local';


const Optima = localFont({
  src: [
    {
      path: '../public/Optima-LT-Std-Medium.ttf', // Adjust path based on your file location
      weight: '400',
      style: 'normal',
    },
    // Add other weights/styles if available (e.g., bold, italic)
    // {
    //   path: '../../public/fonts/MyFont-Bold.ttf',
    //   weight: '700',
    //   style: 'normal',
    // },
  ],
  display: 'swap', // Ensures the fallback font is swapped with the custom font as soon as it loads
  variable: '--font-optima', // Optional: for use with CSS variables, especially Tailwind CSS
});


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Kraftcon | Industrial & Commercial Construction Excellence', 
  description: 'Pakistan\'s trusted partner for industrial construction, delivering precision engineering and reliable infrastructure solutions.',
  keywords: ['industrial construction', 'construction company', 'Pakistan', 'civil engineering', 'steel fabrication'],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${Optima.className} antialiased`}>
        <Header />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
