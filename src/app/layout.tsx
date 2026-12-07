import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/sections/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Enagandula Shivashankar | Azure Data Engineer & Data Engineer',
    template: '%s | Enagandula Shivashankar',
  },
  description: 'Azure Data Engineer and Data Engineer specializing in Azure Data Factory, Databricks, PySpark, Medallion Architecture, and scalable data pipelines. Built Tutoro platform and teaching ML/AI on YouTube.',
  keywords: [
    'Azure Data Engineer',
    'Data Engineer',
    'Azure Data Factory',
    'Databricks',
    'PySpark',
    'Medallion Architecture',
    'ETL',
    'Data Pipeline',
    'Machine Learning',
    'Python',
    'SQL',
  ],
  authors: [{ name: 'Enagandula Shivashankar' }],
  creator: 'Enagandula Shivashankar',
  publisher: 'Enagandula Shivashankar',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shivashankarenagandula.github.io',
    siteName: 'Enagandula Shivashankar Portfolio',
    title: 'Enagandula Shivashankar | Azure Data Engineer & Data Engineer',
    description: 'Azure Data Engineer and Data Engineer specializing in Azure Data Factory, Databricks, PySpark, Medallion Architecture, and scalable data pipelines.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Enagandula Shivashankar - Azure Data Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enagandula Shivashankar | Azure Data Engineer & Data Engineer',
    description: 'Azure Data Engineer and Data Engineer specializing in Azure Data Factory, Databricks, PySpark, Medallion Architecture, and scalable data pipelines.',
    images: ['/og-image.png'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="sitemap" href="/sitemap.xml" />
        <link rel="robots" href="/robots.txt" />
      </head>
      <body className="bg-white dark:bg-dark-950 text-dark-900 dark:text-white antialiased min-h-screen flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 pt-16 lg:pt-20">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}