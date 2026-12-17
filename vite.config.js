import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            output: {
                // Stable vendor chunks cache across deploys while app code changes
                manualChunks: {
                    react: ['react', 'react-dom'],
                    mantine: ['@mantine/core', '@mantine/hooks', '@mantine/form', '@mantine/notifications']
                }
            }
        }
    },
    server: {
        host: 'localhost',
        port: 3000
    },
    preview: {
        port: 3000
    }
});
