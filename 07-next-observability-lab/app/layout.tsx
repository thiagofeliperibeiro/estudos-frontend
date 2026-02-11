import type { ReactNode } from 'react';

export const metadata = {
  title: 'Next Observability Lab',
  description: 'Tracing, logs e monitoracao no Next'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: '1rem', fontFamily: 'Segoe UI, sans-serif' }}>{children}</body>
    </html>
  );
}
