import type { Metadata, Viewport } from 'next';
import { Press_Start_2P, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';

const pixelFont = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#F2CA50',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'KnowledgeVerse — AI-Powered Gamified Education RPG | Official Website & APK',
  description:
    'Explore floating islands, unlock magical academies, and master subjects through AI-generated explanations and gamified RPG progression. Download the Android APK today.',
  keywords: [
    'KnowledgeVerse',
    'AI education',
    'educational RPG',
    'gamified learning',
    'Gemini AI education',
    'ElevenLabs voice learning',
    'Flutter game',
    'Flame engine',
    'Android APK download',
  ],
  authors: [{ name: 'KnowledgeVerse Team' }],
  creator: 'KnowledgeVerse Team',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'KnowledgeVerse — AI-Powered Gamified Education RPG',
    description:
      'Turn learning into an adventure across magical worlds, interactive academies, AI-powered lessons, and game progression.',
    siteName: 'KnowledgeVerse',
    images: [
      {
        url: '/images/in_game_world_gameplay.png',
        width: 1527,
        height: 915,
        alt: 'KnowledgeVerse Floating Academy World',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KnowledgeVerse — AI-Powered Gamified Education RPG',
    description:
      'Learn through adventure in a magical floating archipelago. Powered by Google Gemini AI & ElevenLabs audio.',
    images: ['/images/in_game_world_gameplay.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pixelFont.variable} ${sansFont.variable} ${displayFont.variable} dark`}
    >
      <body className="min-h-screen bg-[#0d0f18] text-slate-100 antialiased selection:bg-[#F2CA50] selection:text-black">
        {children}
      </body>
    </html>
  );
}
