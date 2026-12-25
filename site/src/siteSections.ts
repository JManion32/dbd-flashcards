/* The site's main sections, listed in the home page's crawler HTML (vite.config.ts), so search engines learn
   which pages are the site's main ones (the ones they may show as sitelinks under a search result). */
export const siteSections = [
    { path: '/perks', label: 'Perks' },
    { path: '/add-ons', label: 'Add-Ons' },
    { path: '/offerings', label: 'Offerings' },
    { path: '/status-effects', label: 'Status Effects' },
] as const;
