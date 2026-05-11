import type {Metadata} from 'next';
import { Noto_Serif_SC, Inter } from 'next/font/google';
import './globals.css';

const notoSerifSC = Noto_Serif_SC({
  weight: ['300', '400', '500', '700'],
  variable: '--font-serif',
  display: 'swap',
  preload: false,
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '未来回信 | 团岛科技',
  description: '给未来的自己写一封信',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="zh-CN" className={`${inter.variable} ${notoSerifSC.variable}`}>
      <body className="font-sans text-[#2C2C2C] antialiased min-h-screen bg-[#F9F8F6] overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
