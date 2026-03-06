import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';

export default defineConfig({
    plugins: [solidPlugin()],
    base: '/terminal-portfolio/',
    server: {
        port: 3000,
    },
    build: {
        target: 'esnext',
    },
});
