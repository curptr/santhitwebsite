import type { Metadata } from 'next';
import { Instrument_Sans, Mulish, Source_Code_Pro } from 'next/font/google';
import './globals.css';

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-mulish',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'San Thit — IT Solution, Consultant and Support',
  description:
    'End-to-end IT solution development, cloud infrastructure, strategic consulting, corporate training, and 24/7 technical support in Yangon, Myanmar.',
  openGraph: {
    title: 'San Thit — IT Solution, Consultant and Support',
    description:
      'End-to-end IT solution development, cloud infrastructure, strategic consulting, corporate training, and 24/7 technical support in Yangon, Myanmar.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'San Thit — IT Solution, Consultant and Support',
    description:
      'End-to-end IT solution development, cloud infrastructure, strategic consulting, corporate training, and 24/7 technical support in Yangon, Myanmar.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${mulish.variable} ${instrumentSans.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="font-body antialiased bg-light-surface text-light-on-surface" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
