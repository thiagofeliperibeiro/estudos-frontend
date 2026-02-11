import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Next Rendering Lab',
  description: 'Estudo de SSR, SSG, ISR, CSR e RSC'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
