import { rm } from 'node:fs/promises';
import { build as bundle } from 'esbuild';
import { build as buildRenderer } from 'vite';
import './build-native.mjs';

await rm('out', { recursive: true, force: true });
// These write to disjoint destinations. Packaging waits for all three.
await Promise.all([
  import('./licenses.mjs'),
  buildRenderer(),
  bundle({
    bundle: true,
    platform: 'node',
    target: 'node24',
    format: 'cjs',
    external: ['electron'],
    sourcemap: false,
    logLevel: 'info',
    legalComments: 'eof',
    entryPoints: {
      'main/index': 'src/main/index.ts',
      'main/parser-worker': 'src/main/parser-worker.ts',
      'preload/index': 'src/preload/index.ts',
      'terminal/index': 'src/terminal/index.ts',
    },
    outdir: 'out',
    outExtension: { '.js': '.cjs' },
  }),
]);
