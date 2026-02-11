import type { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata = {
  title: 'Next Design System Lab',
  description: 'Estudo de design system em Next.js'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
