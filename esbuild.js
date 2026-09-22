// esbuild.js
import { build, context } from 'esbuild';
import { execSync } from 'child_process';
import fs from 'fs';

const outDir = 'dist';
const watch = process.argv.includes('--watch');

const shared = {
  entryPoints: ['./index.ts'],
  bundle: true,
  minify: true,
  sourcemap: false,
  target: 'es2020',
  external: ['lodash'],
};

function generateTypes() {
  // esbuild does not emit type declarations, so use tsc for that.
  execSync(`npx tsc --emitDeclarationOnly --declaration --outDir ${outDir}`, {
    stdio: 'inherit',
  });

  // tsc emits dist/index.d.ts; duplicate it as dist/index.d.cts for the CJS
  // require path since there is no conditional type difference between the
  // ESM and CJS builds.
  fs.copyFileSync(`${outDir}/index.d.ts`, `${outDir}/index.d.cts`);
}

if (watch) {
  const esmCtx = await context({ ...shared, format: 'esm', outfile: `${outDir}/index.js` });
  const cjsCtx = await context({ ...shared, format: 'cjs', outfile: `${outDir}/index.cjs` });
  await Promise.all([esmCtx.watch(), cjsCtx.watch()]);
  generateTypes();
  console.log('Watching for changes...');
} else {
  // esbuild does not clean its output directory, so do it manually.
  fs.rmSync(outDir, { recursive: true, force: true });

  await build({ ...shared, format: 'esm', outfile: `${outDir}/index.js` });
  await build({ ...shared, format: 'cjs', outfile: `${outDir}/index.cjs` });

  generateTypes();
}
