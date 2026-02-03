// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Set base path for nginx proxy
  // base: '/visual/',

  // OPTIONAL: Keep the same build output directory as CRA
  build: {
    outDir: 'build', 
  },
  
  // Server configuration
  // server: {
  //   port: 5173,
  //   host: '127.0.0.1'
  // }
});