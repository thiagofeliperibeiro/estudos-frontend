'use client';

import { useMemo, useState } from 'react';

export default function HeavyClientWidget() {
  const [size, setSize] = useState(15000);

  const computed = useMemo(() => {
    const values = Array.from({ length: size }, (_, index) => Math.sqrt(index * 17));
    return values.slice(0, 5).map((value) => value.toFixed(2)).join(', ');
  }, [size]);

  return (
    <section>
      <p>Simulacao de computacao no client usando memoizacao.</p>
      <input
        type="range"
        min={5000}
        max={50000}
        step={5000}
        value={size}
        onChange={(event) => setSize(Number(event.target.value))}
      />
      <p>Tamanho: {size}</p>
      <p>Preview: {computed}</p>
    </section>
  );
}
