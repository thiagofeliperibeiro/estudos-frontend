import type { ReactNode } from 'react';

type DecisionCardProps = {
  title: string;
  route: string;
  bestFor: string;
  caution: string;
  children: ReactNode;
};

export default function DecisionCard({ title, route, bestFor, caution, children }: DecisionCardProps) {
  // Cartao padrao para comunicar decisao tecnica + trade-off de forma consistente.
  return (
    <article className="card">
      <h2>{title}</h2>
      <p>{children}</p>
      <p>
        <strong>Melhor para:</strong> {bestFor}
      </p>
      <p>
        <strong>Cuidado:</strong> {caution}
      </p>
      <a href={route}>Abrir exemplo</a>
    </article>
  );
}
