import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./setupTests.ts'],
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.tsx']
  }
});
