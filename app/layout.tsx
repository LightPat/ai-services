import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Services | Patrick Seeman',
  description: 'AI tools and services by Patrick Seeman. Coming soon.',
  openGraph: {
    title: 'AI Services',
    description: 'Coming soon',
    url: 'https://ai.patrickseeman.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
