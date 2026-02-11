import { formatCurrency } from '../../lib/formatCurrency';

describe('formatCurrency', () => {
  it('formata numero para BRL', () => {
    expect(formatCurrency(1234.56)).toBe('R$\u00a01.234,56');
  });
});
