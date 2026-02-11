import Button from '../primitives/Button';
import Card from '../primitives/Card';

type ProductCardProps = {
  name: string;
  price: number;
};

export default function ProductCard({ name, price }: ProductCardProps) {
  return (
    <Card>
      <h3 style={{ marginTop: 0 }}>{name}</h3>
      <p>R$ {price.toFixed(2)}</p>
      <Button aria-label={`Adicionar ${name} ao carrinho`}>Adicionar</Button>
    </Card>
  );
}
