import UserCard from '../components/UserCard';

export default function HomePage() {
  return (
    <main>
      <h1>Next Testing Lab</h1>
      <p>Projeto para estudar piramide de testes em frontend.</p>
      <UserCard name="Thiago" monthlyBudget={5000} />
    </main>
  );
}
