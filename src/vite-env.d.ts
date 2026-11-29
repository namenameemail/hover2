/// <reference types="vite/client" />

declare module 'virtual:player-html' {
    export function loadPlayerHtml(): Promise<string>;
}
