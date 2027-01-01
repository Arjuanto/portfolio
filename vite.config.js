import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // two pages: the English portfolio at / and the Indonesian one for local businesses at /id
  build: isSsrBuild ? {} : { rollupOptions: { input: { index: 'index.html', id: 'id/index.html' } } },
}));
