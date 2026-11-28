// Unit tests run without the app's Vite plugins: those write public/setups/ and spin up an
// SSR server for the valuation groups, none of which a pure-function test needs.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});
