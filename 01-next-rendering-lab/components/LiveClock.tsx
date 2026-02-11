'use client';

import { useEffect, useState } from 'react';

export default function LiveClock() {
  const [now, setNow] = useState<string>(() => new Date().toLocaleTimeString('pt-BR'));

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date().toLocaleTimeString('pt-BR'));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <p>
      <span className="badge">Client</span> Hora local do navegador: <strong>{now}</strong>
    </p>
  );
}
