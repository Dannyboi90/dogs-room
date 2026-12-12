export const locales = [
  { code: 'en', route: '/', file: 'index.html', lang: 'en', dir: null, notFound: 'Page not found' },
  { code: 'ar', route: '/ar/', file: 'ar/index.html', lang: 'ar-SA', dir: 'rtl', notFound: 'الصفحة ما لقيناها' },
  { code: 'cs', route: '/cs/', file: 'cs/index.html', lang: 'cs-CZ', dir: null, notFound: 'Stránka nenalezena' },
  { code: 'es', route: '/es/', file: 'es/index.html', lang: 'es-ES', dir: null, notFound: 'Página no encontrada' },
  { code: 'fr', route: '/fr/', file: 'fr/index.html', lang: 'fr-FR', dir: null, notFound: 'Page introuvable' },
  { code: 'hi', route: '/hi/', file: 'hi/index.html', lang: 'hi-IN', dir: null, notFound: 'पन्ना नहीं मिला' },
  { code: 'it', route: '/it/', file: 'it/index.html', lang: 'it-IT', dir: null, notFound: 'Pagina non trovata' },
  { code: 'pt', route: '/pt/', file: 'pt/index.html', lang: 'pt-BR', dir: null, notFound: 'Página não encontrada' },
  { code: 'ru', route: '/ru/', file: 'ru/index.html', lang: 'ru-RU', dir: null, notFound: 'Страница не найдена' },
  { code: 'ur', route: '/ur/', file: 'ur/index.html', lang: 'ur-PK', dir: 'rtl', notFound: 'صفحہ نہیں ملا' }
];

export const alternateHrefs = new Map(
  locales.map(({ route, lang }) => [lang === 'en' ? 'en' : lang, `https://room.catnamed.dog${route}`])
);
alternateHrefs.set('x-default', 'https://room.catnamed.dog/');
