import type { ReactNode } from 'react';

export default function Card({ children }: { children: ReactNode }) {
  return (
    <article
      style={{
        background: 'var(--color-surface)',
        border: '1px solid #dbe3ef',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-4)'
      }}
    >
      {children}
    </article>
  );
}
