import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { viteSingleFile } from "vite-plugin-singlefile"
import { playerDevData } from './vite-plugins/playerDevData'

export default defineConfig(({ command }) => ({
    root: 'renderer',
    publicDir: command === 'serve' ? 'dev/public' : false,
    plugins: [
        react(),
        viteSingleFile(),
        playerDevData(path.resolve(__dirname, 'renderer/dev/data.json')),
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
}))
