import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Xoctionary | English dictionary REST API',
  description:
    'Search 176,023 English dictionary definitions through a small, documented REST API.',
  metadataBase: new URL(process.env['APP_URL'] || 'http://localhost:3000'),
  authors: [{ name: 'Xodobyte', url: 'https://github.com/xodo2fast4u/' }],
  keywords: ['dictionary api', 'rest api', 'english dictionary', 'developer api', 'nextjs api'],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Xoctionary | English dictionary REST API',
    description:
      'Search 176,023 English dictionary definitions through a small, documented REST API.',
    type: 'website',
    siteName: 'Xoctionary',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Xoctionary | English dictionary REST API',
    description:
      'Search 176,023 English dictionary definitions through a small, documented REST API.',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

const restoreTheme = `try{const t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
