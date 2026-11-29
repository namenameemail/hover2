import { readFileSync } from 'fs';
import { Plugin } from 'vite';
import { JSON_PLACEHOLDER } from '../src/LevelEditor/components/Export/placeholders';

export function playerDevData(dataFile: string): Plugin {
    return {
        name: 'player-dev-data',
        apply: 'serve',
        transformIndexHtml: (html) => html.replace(JSON_PLACEHOLDER, readFileSync(dataFile, 'utf-8')),
    };
}
