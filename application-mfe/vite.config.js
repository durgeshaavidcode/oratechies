import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/application-mfe/' : '/',
  plugins: [
    react(),
    federation({
      name: 'application_mfe',
      filename: 'remoteEntry.js',
      exposes: {
        './Application': './src/Application.jsx',
      },
      shared: [
        'react',
        'react-dom',
        'react-router-dom',
        'react-redux',
      ],
    }),
  ],
  server: {
    host: true,
    port: 5003,
    strictPort: true,
    cors: true,
  },
  preview: {
    host: true,
    port: 5003,
    strictPort: true,
    cors: true,
  },
  build: {
    target: 'esnext',
    cssTarget: 'safari14',
    minify: false,
    modulePreload: false,
  },
}));
