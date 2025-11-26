/// <reference  types="@svg-use/vite/client"  />

import { fileURLToPath } from 'node:url';
import svgUse from '@svg-use/vite';
import { devtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vite';
import tsConfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
    plugins: [
        devtools(),
        tsConfigPaths(),
        tanstackStart(),
        react(),
        svgUse(),
        visualizer({
            filename: './tmp/bundle-visualizer.html',
            gzipSize: true,
            brotliSize: true,
        }),
    ],
    build: {
        target: ['es2021', 'edge91', 'firefox90', 'chrome91', 'safari15', 'opera77'],

        chunkSizeWarningLimit: 1_000,
        assetsInlineLimit(filePath) {
            return !filePath.endsWith('.svg');
        },
    },
    resolve: {
        alias: [
            {
                find: '@/icons',
                replacement: fileURLToPath(new URL('./src/icons', import.meta.url)),
            },
            {
                find: '@',
                replacement: '/src',
            },
        ],
    },
    server: {
        port: 3000,
    },
    preview: {
        port: 4173,
    },
});
