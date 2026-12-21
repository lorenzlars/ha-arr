import { readFileSync } from 'fs';

import json from '@rollup/plugin-json';
import resolve from '@rollup/plugin-node-resolve';
import replace from '@rollup/plugin-replace';
import terser from '@rollup/plugin-terser';
import esbuild from 'rollup-plugin-esbuild';

const isProd = process.env.NODE_ENV === 'prod';

const suffix = isProd ? '' : '-dev';
const outputDir = '../custom_components/ha_arr/www';
const cardFile = `ha-arr-card${suffix}.js`;
const editorFile = `editor${suffix}.js`;

const packageJson = JSON.parse(readFileSync('./package.json', 'utf-8'));
const version = packageJson.version;

function plugins() {
  return [
    replace({
      preventAssignment: true,
      delimiters: ['', ''],
      "CURRENT: 'vPLACEHOLDER'": `CURRENT: '${version}'`,
      'CURRENT_LOG_LEVEL: 3': `CURRENT_LOG_LEVEL: ${isProd ? 0 : 3}`,
      'ha-arr-card-dev': isProd ? 'ha-arr-card' : 'ha-arr-card-dev',
      './editor-dev.js': `./${editorFile}`,
    }),
    json(),
    esbuild({
      tsconfig: 'tsconfig.json',
      target: 'es2021',
      supported: { 'import-meta': true },
      sourceMap: false,
      define: {
        'process.env.NODE_ENV': JSON.stringify('production'),
      },
    }),
    resolve({
      browser: true,
      exportConditions: ['production', 'default'],
      mainFields: ['browser', 'module', 'main'],
    }),
    terser({
      compress: {
        drop_console: false,
        drop_debugger: true,
        pure_funcs: ['console.debug'],
        passes: 2,
      },
      format: {
        comments: false,
      },
    }),
  ];
}

export default [
  {
    input: 'src/ha-arr-card.ts',
    output: { file: `${outputDir}/${cardFile}`, format: 'es', sourcemap: false },
    plugins: plugins(),
  },
  {
    input: 'src/rendering/editor/editor.ts',
    output: { file: `${outputDir}/${editorFile}`, format: 'es', sourcemap: false },
    plugins: plugins(),
  },
];
