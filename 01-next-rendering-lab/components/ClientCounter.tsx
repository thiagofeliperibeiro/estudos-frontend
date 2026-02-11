'use client';

import { useState } from 'react';

export default function ClientCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <p>
        <span className="badge">Client</span> Estado local: {count}
      </p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Incrementar
      </button>
    </div>
  );
}
