import { emitCartAddItem, type Product } from '@mfe-lab/shared';

const products: Product[] = [
  { id: 1, name: 'Curso React Avancado', price: 299 },
  { id: 2, name: 'Mentoria Next.js', price: 499 },
  { id: 3, name: 'Livro JavaScript', price: 129 }
];

export default function CatalogApp() {
  return (
    <div className="list">
      {products.map((product) => (
        <article key={product.id} className="product">
          <h3>{product.name}</h3>
          <p>R$ {product.price.toFixed(2)}</p>
          <button type="button" onClick={() => emitCartAddItem(product)}>
            Adicionar ao carrinho
          </button>
        </article>
      ))}
    </div>
  );
}
