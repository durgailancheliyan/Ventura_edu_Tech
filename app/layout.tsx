import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: 'Ventura EduTech - Unified Edutech System',
  description: 'Cloud-based SaaS platform for Schools, Colleges, Universities, and Educational Institutions. Integrated academic management, LMS, assessments, and more.',
  keywords: ['EdTech', 'SaaS', 'LMS', 'Education', 'School Management', 'University', 'India'],
}

export const viewport = {
  themeColor: '#7A8F5C',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${_inter.variable} ${_spaceGrotesk.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
