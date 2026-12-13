import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  plugins: [react()],
  server: { host: '0.0.0.0', port: 8080 },
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
});
