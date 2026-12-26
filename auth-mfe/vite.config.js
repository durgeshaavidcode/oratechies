import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/auth-mfe/' : '/',
  envDir: '..',
  plugins: [
    react(),
    federation({
      name: 'auth_mfe',
      filename: 'remoteEntry.js',
      exposes: {
        './Auth': './src/Auth.jsx',
      },
      shared: ['react', 'react-dom', 'react-router-dom', 'react-redux'],
    }),
  ],
  server: {
    host: true,
    port: 5001,
    strictPort: true,
    cors: true // Allow host-app to bypass cross-origin blocks
  },
  preview: {
    host: true,
    port: 5001,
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