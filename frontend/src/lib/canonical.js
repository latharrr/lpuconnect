// Canonical URL for the pages meant to be indexed. The app is a single-page app with one
// index.html, so a static canonical tag would point every route at the home page. This sets
// it per path instead, and only for the public pages listed in sitemap.xml.
const SITE = 'https://lputv.vercel.app';
const PUBLIC_PATHS = ['/', '/privacy', '/terms', '/safety'];

export function setCanonical() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    if (!PUBLIC_PATHS.includes(path)) return;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
    }
    link.href = SITE + (path === '/' ? '/' : path);
}
