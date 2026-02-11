import { onCartAddItem, type Product } from '@mfe-lab/shared';
import { useEffect, useMemo, useState } from 'react';

export default function CartApp() {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const unsubscribe = onCartAddItem((product) => {
      setItems((prev) => [...prev, product]);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const total = useMemo(() => items.reduce((sum, item) => sum + item.price, 0), [items]);

  return (
    <div className="cart">
      <p>
        <strong>Itens:</strong> {items.length}
      </p>
      <p>
        <strong>Total:</strong> R$ {total.toFixed(2)}
      </p>
      <ul>
        {items.map((item, index) => (
          <li key={`${item.id}-${index}`}>
            {item.name} - R$ {item.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}
