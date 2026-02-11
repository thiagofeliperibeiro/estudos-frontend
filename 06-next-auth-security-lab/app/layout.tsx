import type { ReactNode } from 'react';

export const metadata = {
  title: 'Next Auth Security Lab',
  description: 'Estudo de auth e seguranca no Next.js'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: 'Segoe UI, sans-serif', margin: 0, padding: '1.2rem' }}>{children}</body>
    </html>
  );
}
