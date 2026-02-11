'use client';

import { useState } from 'react';
import { formatCurrency } from '../lib/formatCurrency';

type UserCardProps = {
  name: string;
  monthlyBudget: number;
};

export default function UserCard({ name, monthlyBudget }: UserCardProps) {
  // Estado simples para demonstrar comportamento em teste de integracao.
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section aria-label="user-card">
      <h2>{name}</h2>
      <p>Orcamento: {formatCurrency(monthlyBudget)}</p>
      {/* Botao intencionalmente previsivel para facilitar selecao em testes (role + name). */}
      <button type="button" onClick={() => setIsExpanded((value) => !value)}>
        {isExpanded ? 'Ocultar detalhes' : 'Mostrar detalhes'}
      </button>
      {isExpanded ? <p data-testid="details">Usuario ativo nos estudos de frontend senior.</p> : null}
    </section>
  );
}
