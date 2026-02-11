import type { ReactNode } from 'react';
import QueryProvider from '../components/QueryProvider';

export const metadata = {
  title: 'Next Data Layer Lab',
  description: 'Estudo de cache e mutacoes com React Query'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: '1rem', fontFamily: 'Segoe UI, sans-serif' }}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
