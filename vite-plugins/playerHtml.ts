import { execFile } from 'child_process';
import { readFile } from 'fs/promises';
import path from 'path';
import { promisify } from 'util';
import { Plugin } from 'vite';

const moduleId = 'virtual:player-html';
const resolvedModuleId = '\0' + moduleId;
const devUrl = '/@player-html';

const projectRoot = path.resolve(__dirname, '..');
const viteBin = path.join(projectRoot, 'node_modules/vite/bin/vite.js');
const playerConfig = path.join(projectRoot, 'vite.config.renderer.ts');
const playerDist = path.join(projectRoot, 'renderer/dist');

async function buildPlayerHtml() {
    await promisify(execFile)(
        process.execPath,
        [viteBin, 'build', '--config', playerConfig, '--logLevel', 'error'],
        { cwd: projectRoot, env: { ...process.env, NODE_ENV: 'production' } }
    );
    return readFile(path.join(playerDist, 'index.html'), 'utf-8');
}

export function playerHtml(): Plugin {
    let isServe = false;
    let cachedHtml: Promise<string> | null = null;

    const getHtml = () => cachedHtml ??= buildPlayerHtml().catch((error) => {
        cachedHtml = null;
        throw error;
    });

    return {
        name: 'player-html',
        configResolved(config) {
            isServe = config.command === 'serve';
        },
        configureServer(server) {
            server.watcher.add([path.join(projectRoot, 'renderer'), path.join(projectRoot, 'src')]);
            server.watcher.on('all', (_, file) => {
                if (!file.startsWith(playerDist)) {
                    cachedHtml = null;
                }
            });
            server.middlewares.use(devUrl, (_, res, next) => {
                getHtml().then((html) => {
                    res.setHeader('Content-Type', 'text/html');
                    res.end(html);
                }, next);
            });
        },
        resolveId(id) {
            return id === moduleId ? resolvedModuleId : undefined;
        },
        async load(id) {
            if (id !== resolvedModuleId) {
                return;
            }
            if (isServe) {
                return `export const loadPlayerHtml = () => fetch('${devUrl}').then((response) => {
    if (!response.ok) throw new Error('player build failed');
    return response.text();
});`;
            }
            return `const html = ${JSON.stringify(await getHtml())};
export const loadPlayerHtml = async () => html;`;
        },
    };
}
