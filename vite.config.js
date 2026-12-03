import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths working on GitHub Pages under any repo name
export default defineConfig({ plugins: [react()], base: './' });
