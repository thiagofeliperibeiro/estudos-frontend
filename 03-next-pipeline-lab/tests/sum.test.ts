import { sum } from '../lib/sum';

describe('sum', () => {
  it('soma dois numeros', () => {
    expect(sum(2, 3)).toBe(5);
  });
});
