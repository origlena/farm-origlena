import type { Metadata } from 'next';
import { Inter, Noto_Sans_Bengali, Noto_Sans_Devanagari } from 'next/font/google';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-bengali',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Farm Origlena — The Intelligence Behind Every Harvest.',
  description:
    'The Intelligence Behind Every Harvest. A farmer-first AgriTech platform foundation piloted in Harirampur, Dakshin Dinajpur, West Bengal.',
  openGraph: {
    title: 'Farm Origlena — The Intelligence Behind Every Harvest.',
    description:
      'A farmer-first AgriTech platform foundation piloted in Harirampur, Dakshin Dinajpur, West Bengal.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Farm Origlena — The Intelligence Behind Every Harvest.',
    description:
      'A farmer-first AgriTech platform foundation piloted in Harirampur, Dakshin Dinajpur, West Bengal.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${notoBengali.variable} ${notoDevanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#F4F1E7] text-[#252D28] antialiased" suppressHydrationWarning>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
