import { spawn } from 'child_process';
import path from 'path';
import { Plugin } from 'vite';

const projectRoot = path.resolve(__dirname, '..');
const tscBin = path.join(projectRoot, 'node_modules/typescript/lib/tsc.js');

export function typecheckWatch(): Plugin {
    return {
        name: 'typecheck-watch',
        apply: 'serve',
        configureServer(server) {
            const tsc = spawn(
                process.execPath,
                [tscBin, '--noEmit', '--watch', '--preserveWatchOutput', '--pretty', 'false', '-p', 'tsconfig.json'],
                { cwd: projectRoot, stdio: ['ignore', 'inherit', 'inherit'] }
            );
            const stop = () => tsc.kill();
            process.on('exit', stop);
            server.httpServer?.on('close', stop);
        },
    };
}
