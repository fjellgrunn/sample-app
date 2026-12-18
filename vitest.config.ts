import { defineConfig } from 'vitest/config';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/**',
        'dist/**',
        '**/*.test.ts',
        '**/*.test.tsx',
        'build.js',
        'eslint.config.mjs',
        'vitest.config.ts',
        'build-client.js'
      ],
      thresholds: {
        statements: 40,
        branches: 35,
        functions: 20,
        lines: 40
      }
    },
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    globals: true
  }
});
