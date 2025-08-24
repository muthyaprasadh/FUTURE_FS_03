import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Nike - Just Do It | Redesigned with AI',
  description: 'Experience Nike like never before with our AI-powered redesign. Modern UI/UX, cutting-edge design, and seamless shopping experience.',
  keywords: 'Nike, sneakers, athletic wear, sports, AI design, modern UI, shopping',
  authors: [{ name: 'Nike Redesign Team' }],
  creator: 'AI-Powered Design',
  openGraph: {
    title: 'Nike - Just Do It | Redesigned with AI',
    description: 'Experience Nike like never before with our AI-powered redesign.',
    url: 'https://nike-redesign-ai.vercel.app',
    siteName: 'Nike Redesign',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nike Redesign - AI-Powered Website',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nike - Just Do It | Redesigned with AI',
    description: 'Experience Nike like never before with our AI-powered redesign.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
