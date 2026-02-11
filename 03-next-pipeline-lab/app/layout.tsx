import type { ReactNode } from 'react';

export const metadata = {
  title: 'Next Pipeline Lab',
  description: 'Estudo de CI/CD para frontend'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
