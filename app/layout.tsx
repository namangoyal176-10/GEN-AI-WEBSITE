import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope, Space_Mono } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#07110C',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'EDEN — Nature Reengineered | Immersive Interactive 3D World',
  description: 'Life begins with balance. Everything in nature is connected. Witness the birth, growth, evolution and seasonal metamorphosis of an interactive miniature ecosystem.',
  keywords: ['3D ecosystem', 'Three.js', 'WebGL', 'generative nature', 'botanical architecture', 'interactive art', 'Awwwards'],
  authors: [{ name: 'EDEN Creative Lab' }],
  openGraph: {
    title: 'EDEN — Nature Reengineered',
    description: 'An interactive 3D digital art exhibition combined with a living miniature ecosystem.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} ${spaceMono.variable}`}>
      <body className="bg-[#07110C] text-[#F4F5EB] font-sans antialiased overflow-x-hidden selection:bg-[#52734D] selection:text-[#DCE8B5]">
        {children}
      </body>
    </html>
  );
}
