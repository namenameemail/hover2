import { readFileSync } from 'fs';
import { Plugin } from 'vite';

const dataScript = /(<script type="application\/json" id="data">)[\s\S]*?(<\/script>)/;

export function playerDevData(dataFile: string): Plugin {
    return {
        name: 'player-dev-data',
        apply: 'serve',
        transformIndexHtml: (html) => html.replace(dataScript, (_, open, close) => `${open}${readFileSync(dataFile, 'utf-8')}${close}`),
    };
}
