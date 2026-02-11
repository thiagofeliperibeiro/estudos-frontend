import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UserCard from '../../components/UserCard';

describe('UserCard', () => {
  it('abre detalhes ao clicar no botao', async () => {
    render(<UserCard name="Thiago" monthlyBudget={5000} />);

    expect(screen.queryByTestId('details')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /mostrar detalhes/i }));

    expect(screen.getByTestId('details')).toBeInTheDocument();
  });
});
