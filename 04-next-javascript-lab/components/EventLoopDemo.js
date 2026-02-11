'use client';

import { useState } from 'react';

export default function EventLoopDemo() {
  const [logs, setLogs] = useState([]);

  const runDemo = () => {
    setLogs([]);
    setLogs((prev) => [...prev, '1) inicio']);

    setTimeout(() => {
      setLogs((prev) => [...prev, '4) setTimeout (macrotask)']);
    }, 0);

    Promise.resolve().then(() => {
      setLogs((prev) => [...prev, '3) Promise.then (microtask)']);
    });

    setLogs((prev) => [...prev, '2) fim sincrono']);
  };

  return (
    <section>
      <button type="button" onClick={runDemo}>Executar demo</button>
      <ol>
        {logs.map((log) => (
          <li key={log}>{log}</li>
        ))}
      </ol>
    </section>
  );
}
