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

  splitDeclarations(outDir);
}

// The package is "type": "module", so under NodeNext/Node16 every .d.ts is
// ESM and every .d.cts is CJS, and each kind may only import its own kind.
// tsc emits extensionless specifiers, which ESM resolution rejects. Rewrite
// each .d.ts to import "./x.js" and emit a sibling .d.cts importing "./x.cjs".
function splitDeclarations(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = `${dir}/${entry.name}`;

    if (entry.isDirectory()) {
      splitDeclarations(full);
    } else if (entry.name.endsWith('.d.ts')) {
      const source = fs.readFileSync(full, 'utf8');
      fs.writeFileSync(
        full.replace(/\.d\.ts$/, '.d.cts'),
        withExtension(source, '.cjs'),
      );
      fs.writeFileSync(full, withExtension(source, '.js'));
    }
  }
}

function withExtension(source, extension) {
  return source.replace(
    /(\bfrom\s*|\bimport\(\s*)(['"])(\.{1,2}\/[^'"]*?)\2/g,
    (match, prefix, quote, spec) =>
      /\.[cm]?[jt]s$/.test(spec)
        ? match
        : `${prefix}${quote}${spec}${extension}${quote}`,
  );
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
