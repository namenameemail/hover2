import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { viteSingleFile } from "vite-plugin-singlefile"

export default defineConfig({
    root: 'renderer-dev',
    plugins: [
        react(),
        viteSingleFile()
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
    },
})

