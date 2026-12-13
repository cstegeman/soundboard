import { configDefaults, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    !!process.env.ANALYZE && visualizer({ filename: 'build/stats.html', open: true })
  ],
  server: { port: 3000, host: true },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    exclude: [...configDefaults.exclude, 'e2e/**'],
    restoreMocks: true,
    unstubGlobals: true,

    setupFiles: ['tests/setup.ts']
  }
});
