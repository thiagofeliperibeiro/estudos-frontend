'use client';

import { useMemo, useState } from 'react';

export default function ThisContextDemo() {
  const [value, setValue] = useState('sem execucao');

  const user = useMemo(
    () => ({
      name: 'Thiago',
      sayName() {
        return this.name;
      }
    }),
    []
  );

  const run = () => {
    const detached = user.sayName;
    const bound = user.sayName.bind(user);

    setValue(`detached: ${String(detached())} | bound: ${bound()}`);
  };

  return (
    <section>
      <button type="button" onClick={run}>Testar this</button>
      <p>{value}</p>
    </section>
  );
}
