import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Holiday Wishes',
  description: 'Create and share holiday greeting cards',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
