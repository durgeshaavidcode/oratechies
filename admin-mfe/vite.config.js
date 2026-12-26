import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/admin-mfe/' : '/',
  plugins: [
    react(),
    federation({
      name: 'admin_mfe',
      filename: 'remoteEntry.js',
      exposes: {
        './Admin': './src/Admin.jsx',
      },
      shared: ['react', 'react-dom', 'react-router-dom', 'react-redux'],
    }),
  ],
  server: {
    port: 5002,
    strictPort: true,
    host: true,
    cors: true
  },
  preview: {
    host: true,
    port: 5002,
    strictPort: true,
    cors: true
  },
  build: {
    target: 'esnext',
    cssTarget: 'safari14',
    minify: false,
    modulePreload: false,
  }
}));