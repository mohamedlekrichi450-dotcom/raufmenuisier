import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'RAUF Menuiserie - Artisan Menuisier en Île-de-France',
  description: 'Artisan menuisier passionné avec 30 ans d\'expérience. Cuisine sur mesure, agencement intérieur, portes, parquets et rénovation en Île-de-France.',
  keywords: ['menuiserie', 'artisan', 'cuisine sur mesure', 'agencement', 'Île-de-France', 'Goussainville'],
  authors: [{ name: 'Mubasher Rauf' }],
  openGraph: {
    title: 'RAUF Menuiserie - Artisan Menuisier',
    description: '30 ans d\'expérience en menuiserie sur mesure',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster position="top-right" />
      </body>
    </html>
  )
}