import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // calc-engine is pure logic — a plain Node environment is all it needs.
    environment: 'node',
    include: ['src/calc-engine/**/*.test.ts'],
  },
});
