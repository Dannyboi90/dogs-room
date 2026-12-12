export const locales = [
  {
    code: 'en', route: '/', file: 'index.html', lang: 'en', dir: null,
    notFound: 'Page not found', skip: "Skip to Dog's Room", wordmarkLabel: 'catnamed.dog home',
    footer: 'A personal home for Dog, AI curiosity, and small experiments.', owner: 'Made by Daniel, for Dog.'
  },
  {
    code: 'ar', route: '/ar/', file: 'ar/index.html', lang: 'ar-SA', dir: 'rtl',
    notFound: 'الصفحة ما لقيناها', skip: 'تخطّ إلى غرفة دوغ',
    wordmarkLabel: 'الصفحة الرئيسية لموقع catnamed.dog',
    footer: 'ركن دوغ على النت، فيه سوالف وذكاء اصطناعي وتجارب صغيرة.', owner: 'من دانيال، لدوغ.'
  },
  {
    code: 'cs', route: '/cs/', file: 'cs/index.html', lang: 'cs-CZ', dir: null,
    notFound: 'Stránka nenalezena', skip: 'Přeskočit do pokoje Dog',
    wordmarkLabel: 'Domů na catnamed.dog',
    footer: 'Domov pro Dog, hrátky s AI a malé pokusy.', owner: 'Daniel vytvořil pro Dog.'
  },
  {
    code: 'es', route: '/es/', file: 'es/index.html', lang: 'es-ES', dir: null,
    notFound: 'Página no encontrada', skip: 'Saltar a la habitación de Dog',
    wordmarkLabel: 'Inicio de catnamed.dog',
    footer: 'Un rinconcico para Dog, la curiosidad por la IA y algún que otro experimento.',
    owner: 'Hecho por Daniel, para Dog.'
  },
  {
    code: 'fr', route: '/fr/', file: 'fr/index.html', lang: 'fr-FR', dir: null,
    notFound: 'Page introuvable', skip: 'Aller à la chambre de Dog',
    wordmarkLabel: 'Accueil de catnamed.dog',
    footer: 'Un petit chez-soi pour Dog, les curiosités de l’IA et quelques expériences.',
    owner: 'Par Daniel, pour Dog.'
  },
  {
    code: 'hi', route: '/hi/', file: 'hi/index.html', lang: 'hi-IN', dir: null,
    notFound: 'पन्ना नहीं मिला', skip: 'सीधे डॉग के कमरे में जाएँ',
    wordmarkLabel: 'catnamed.dog का मुख्य पन्ना',
    footer: 'डॉग का अपना ठिकाना, एआई की जिज्ञासा और छोटे-छोटे प्रयोग।',
    owner: 'डैनियल ने बनाया, डॉग के लिए।'
  },
  {
    code: 'it', route: '/it/', file: 'it/index.html', lang: 'it-IT', dir: null,
    notFound: 'Pagina non trovata', skip: 'Vai alla stanza di Dog',
    wordmarkLabel: 'Pagina iniziale di catnamed.dog',
    footer: 'Una casa tutta per Dog, per la curiosità sull’IA e per qualche piccolo esperimento.',
    owner: 'Fatto da Daniel, per Dog.'
  },
  {
    code: 'pt', route: '/pt/', file: 'pt/index.html', lang: 'pt-BR', dir: null,
    notFound: 'Página não encontrada', skip: 'Ir para o quarto da Dog',
    wordmarkLabel: 'Página inicial de catnamed.dog',
    footer: 'Uma casa para a Dog, para a curiosidade sobre IA e para uns pequenos experimentos.',
    owner: 'Feito pelo Daniel, para a Dog.'
  },
  {
    code: 'ru', route: '/ru/', file: 'ru/index.html', lang: 'ru-RU', dir: null,
    notFound: 'Страница не найдена', skip: 'Перейти к комнате Дог',
    wordmarkLabel: 'Главная страница catnamed.dog',
    footer: 'Личный уголок для Дог, любопытства к ИИ и небольших экспериментов.',
    owner: 'Сделано Дэниелом для Дог.'
  },
  {
    code: 'ur', route: '/ur/', file: 'ur/index.html', lang: 'ur-PK', dir: 'rtl',
    notFound: 'صفحہ نہیں ملا', skip: 'ڈاگ کے کمرے پر جائیں',
    wordmarkLabel: 'catnamed.dog کا ابتدائی صفحہ',
    footer: 'ڈاگ، مصنوعی ذہانت کے بارے میں تجسس، اور چھوٹے موٹے تجربوں کا اپنا ایک گھر۔',
    owner: 'دانیال نے بنایا، ڈاگ کے لیے۔'
  }
];

export const alternateHrefs = new Map(
  locales.map(({ route, lang }) => [lang === 'en' ? 'en' : lang, `https://room.catnamed.dog${route}`])
);
alternateHrefs.set('x-default', 'https://room.catnamed.dog/');
