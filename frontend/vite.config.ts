import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const API_TARGET = 'http://127.0.0.1:3000';

const proxy = {
  '/api': API_TARGET,
};

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy,
  },
  preview: {
    port: 4173,
    proxy,
  },
});
