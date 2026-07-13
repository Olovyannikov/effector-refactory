import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

/**
 * Library build, single entry:
 *   - effector-refactory -> dist/index.{mjs,cjs}
 * Peer deps are left external so consumers dedupe their own copies.
 */
export default defineConfig({
  build: {
    target: 'es2020',
    sourcemap: true,
    lib: {
      entry: { index: 'src/index.ts' },
      formats: ['es', 'cjs'],
      fileName: (format, entry) => `${entry}.${format === 'es' ? 'mjs' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['effector'],
    },
  },
  // rollupTypes: bundle the entry's .d.ts into one self-contained file (no
  // extensionless relative imports), so node16/nodenext type resolution works.
  plugins: [dts({ include: ['src'], rollupTypes: true })],
});
