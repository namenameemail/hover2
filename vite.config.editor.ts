import { defineConfig, searchForWorkspaceRoot } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { viteSingleFile } from "vite-plugin-singlefile"
import { playerHtml } from './vite-plugins/playerHtml'
import { localBbuutoonnss } from './vite-plugins/localBbuutoonnss'
import { typecheckWatch } from './vite-plugins/typecheckWatch'

export default defineConfig(({ command, mode }) => {
    const bbuutoonnss = localBbuutoonnss(command, mode, __dirname)

    return {
        root: 'editor',
        plugins: [
            react(),
            viteSingleFile(),
            playerHtml(),
            typecheckWatch(),
        ],
        resolve: {
            dedupe: ['react', 'react-dom'],
            alias: [
                { find: '@', replacement: path.resolve(__dirname, 'src') },
                ...bbuutoonnss.alias,
            ],
        },
        server: {
            fs: {
                allow: [searchForWorkspaceRoot(__dirname), ...bbuutoonnss.fsAllow],
            },
        },
        build: {
            outDir: 'dist',
            emptyOutDir: true,
        },
    }
})
