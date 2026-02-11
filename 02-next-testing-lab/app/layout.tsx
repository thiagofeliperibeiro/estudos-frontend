import type { ReactNode } from 'react';

export const metadata = {
  title: 'Next Testing Lab',
  description: 'Estudo de testes no Next'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
