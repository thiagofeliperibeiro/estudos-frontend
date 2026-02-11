import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Next Best Practices Lab',
  description: 'Quando usar SSR, ISR, SSG, CSR e cache no Next.js'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
