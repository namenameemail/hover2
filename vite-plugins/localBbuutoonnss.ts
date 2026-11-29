import path from 'path';
import { Alias, loadEnv } from 'vite';

export function localBbuutoonnss(command: string, mode: string, projectRoot: string) {
    const source = command === 'serve' ? loadEnv(mode, projectRoot, 'BBUUTOONNSS_').BBUUTOONNSS_SRC : undefined;
    if (!source) {
        return { alias: [] as Alias[], fsAllow: [] as string[] };
    }
    const dir = path.resolve(projectRoot, source);
    return {
        alias: [
            { find: /^bbuutoonnss$/, replacement: path.join(dir, 'src/index.tsx') },
            { find: /^bbuutoonnss\/style\.css$/, replacement: path.join(dir, 'src/export.css') },
        ],
        fsAllow: [dir],
    };
}
