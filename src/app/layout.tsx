import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '3D Custom Desk Configurator',
  description: 'Parametric 3D Desk Configurator & E-commerce Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="h-full w-full bg-neutral-950 text-neutral-100 overflow-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}