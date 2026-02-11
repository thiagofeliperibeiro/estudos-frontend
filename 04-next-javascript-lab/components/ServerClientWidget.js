'use client';

import { useState } from 'react';

export default function ServerClientWidget() {
  const [payload, setPayload] = useState(null);

  const load = async () => {
    const response = await fetch('/api/random', { cache: 'no-store' });
    const data = await response.json();
    setPayload(data);
  };

  return (
    <section>
      <button type="button" onClick={load}>Buscar dado server-side pela API</button>
      {payload ? <pre>{JSON.stringify(payload, null, 2)}</pre> : null}
    </section>
  );
}
