import type { ReactNode } from 'react';

export const metadata = {
  title: 'Next BFF Node Lab',
  description: 'Frontend Next consumindo BFF em Node/Fastify'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: '1rem', fontFamily: 'Segoe UI, sans-serif' }}>{children}</body>
    </html>
  );
}
