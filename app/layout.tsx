import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import KitScript from '@/components/KitScript'

export const metadata: Metadata = {
  title: 'Guía de Estudio Efectivo',
  description: 'Descarga gratis la guía con los 5 cambios que te permitirán estudiar menos y rendir más',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {children}
        <KitScript />
      </body>
    </html>
  )
}
