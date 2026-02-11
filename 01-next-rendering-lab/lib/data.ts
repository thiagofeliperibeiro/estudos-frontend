export type Product = {
  id: number;
  name: string;
  price: number;
};

const products: Product[] = [
  { id: 1, name: 'Notebook', price: 4500 },
  { id: 2, name: 'Monitor 27', price: 1800 },
  { id: 3, name: 'Teclado', price: 350 }
];

export async function getProducts(delayMs = 250): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return products;
}

export async function getServerNow(delayMs = 120): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return new Date().toISOString();
}
