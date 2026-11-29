import { FAVICON_PLACEHOLDER, JSON_PLACEHOLDER, TITLE_PLACEHOLDER } from './placeholders';

export interface SiteHtmlParams {
    data: unknown;
    title: string;
    faviconName?: string;
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const serializeJsonForScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

const placeholderPattern = new RegExp(
    [JSON_PLACEHOLDER, TITLE_PLACEHOLDER, FAVICON_PLACEHOLDER].map(escapeRegExp).join('|'),
    'g'
);

export function buildSiteHtml(template: string, { data, title, faviconName }: SiteHtmlParams) {
    const replacements: Record<string, string> = {
        [JSON_PLACEHOLDER]: serializeJsonForScript(data),
        [TITLE_PLACEHOLDER]: escapeHtml(title),
        [FAVICON_PLACEHOLDER]: faviconName
            ? `<link rel="icon" href="${escapeHtml(`images/${encodeURIComponent(faviconName)}`)}" />`
            : '',
    };

    return template.replace(placeholderPattern, (placeholder) => replacements[placeholder]);
}
