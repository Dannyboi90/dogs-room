'use strict';

(function () {
  var copies = {
    en: {
      lang: 'en',
      skip: "Skip to Dog's Room",
      wordmarkLabel: 'catnamed.dog home',
      footer: 'A personal home for Dog, AI curiosity, and small experiments.',
      owner: 'Made by Daniel, for Dog.',
      title: 'Page not found | catnamed.dog',
      heading: 'Page not found',
      intro: 'This page wandered off.',
      detail: 'Dog is probably sitting on it. The address may be mistyped, or the page may have moved.',
      home: 'Back to the homepage',
      dog: "Meet Dog",
      room: "Dog's Room",
      homeHref: 'https://catnamed.dog/',
      dogHref: 'https://catnamed.dog/dog/',
      roomHref: 'https://room.catnamed.dog/'
    },
    ar: {
      lang: 'ar-SA',
      skip: 'تخطّ إلى غرفة دوغ',
      wordmarkLabel: 'الصفحة الرئيسية لموقع catnamed.dog',
      footer: 'ركن دوغ على النت، فيه سوالف وذكاء اصطناعي وتجارب صغيرة.',
      owner: 'من دانيال، لدوغ.',
      title: 'الصفحة ما لقيناها | catnamed.dog',
      heading: 'الصفحة ما لقيناها',
      intro: 'هالصفحة سرحت.',
      detail: 'الظاهر دوغ قعدت فوقها. يمكن العنوان به غلطة، ويمكن الصفحة راحت لمكانٍ ثاني.',
      home: 'ارجعوا للرئيسية',
      dog: 'تعرّفوا على دوغ',
      room: 'غرفة دوغ',
      homeHref: 'https://catnamed.dog/ar/',
      dogHref: 'https://catnamed.dog/ar/dog/',
      roomHref: 'https://room.catnamed.dog/ar/'
    },
    cs: {
      lang: 'cs-CZ',
      skip: 'Přeskočit do pokoje Dog',
      wordmarkLabel: 'Domů na catnamed.dog',
      footer: 'Domov pro Dog, hrátky s AI a malé pokusy.',
      owner: 'Daniel vytvořil pro Dog.',
      title: 'Stránka nenalezena | catnamed.dog',
      heading: 'Stránka nenalezena',
      intro: 'Tahle stránka se zatoulala.',
      detail: 'Dog na ní nejspíš sedí. Možná je v adrese překlep, nebo se stránka přestěhovala.',
      home: 'Zpět na úvodní stránku',
      dog: 'Seznamte se s Dog',
      room: 'Pokoj pro Dog',
      homeHref: 'https://catnamed.dog/cs/',
      dogHref: 'https://catnamed.dog/cs/dog/',
      roomHref: 'https://room.catnamed.dog/cs/'
    },
    es: {
      lang: 'es-ES',
      skip: 'Saltar a la habitación de Dog',
      wordmarkLabel: 'Inicio de catnamed.dog',
      footer: 'Un rinconcico para Dog, la curiosidad por la IA y algún que otro experimento.',
      owner: 'Hecho por Daniel, para Dog.',
      title: 'Página no encontrada | catnamed.dog',
      heading: 'Página no encontrada',
      intro: 'Esta página se ha escapado.',
      detail: 'Seguramente Dog está sentada encima. Puede que la dirección esté mal escrita o que la página se haya mudado.',
      home: 'Volver al inicio',
      dog: 'Conoce a Dog',
      room: 'La habitación de Dog',
      homeHref: 'https://catnamed.dog/es/',
      dogHref: 'https://catnamed.dog/es/dog/',
      roomHref: 'https://room.catnamed.dog/es/'
    },
    fr: {
      lang: 'fr-FR',
      skip: 'Aller à la chambre de Dog',
      wordmarkLabel: 'Accueil de catnamed.dog',
      footer: 'Un petit chez-soi pour Dog, les curiosités de l’IA et quelques expériences.',
      owner: 'Par Daniel, pour Dog.',
      title: 'Page introuvable | catnamed.dog',
      heading: 'Page introuvable',
      intro: 'Cette page a filé.',
      detail: 'Dog est probablement assise dessus. Il y a peut-être une erreur dans l’adresse, ou la page a déménagé.',
      home: 'Revenir à l’accueil',
      dog: 'Voici Dog',
      room: 'La chambre de Dog',
      homeHref: 'https://catnamed.dog/fr/',
      dogHref: 'https://catnamed.dog/fr/dog/',
      roomHref: 'https://room.catnamed.dog/fr/'
    },
    hi: {
      lang: 'hi-IN',
      skip: 'सीधे डॉग के कमरे में जाएँ',
      wordmarkLabel: 'catnamed.dog का मुख्य पन्ना',
      footer: 'डॉग का अपना ठिकाना, एआई की जिज्ञासा और छोटे-छोटे प्रयोग।',
      owner: 'डैनियल ने बनाया, डॉग के लिए।',
      title: 'पन्ना नहीं मिला | catnamed.dog',
      heading: 'पन्ना नहीं मिला',
      intro: 'यह पन्ना कहीं चला गया।',
      detail: 'डॉग शायद उसी पर बैठी है। पता ग़लत लिखा गया हो सकता है, या पन्ने की जगह बदल गई होगी।',
      home: 'मुख्य पन्ने पर लौटें',
      dog: 'डॉग से मिलिए',
      room: 'डॉग का कमरा',
      homeHref: 'https://catnamed.dog/hi/',
      dogHref: 'https://catnamed.dog/hi/dog/',
      roomHref: 'https://room.catnamed.dog/hi/'
    },
    it: {
      lang: 'it-IT',
      skip: 'Vai alla stanza di Dog',
      wordmarkLabel: 'Pagina iniziale di catnamed.dog',
      footer: 'Una casa tutta per Dog, per la curiosità sull’IA e per qualche piccolo esperimento.',
      owner: 'Fatto da Daniel, per Dog.',
      title: 'Pagina non trovata | catnamed.dog',
      heading: 'Pagina non trovata',
      intro: 'Questa pagina se n’è andata in giro.',
      detail: 'Probabilmente Dog ci si è seduta sopra. L’indirizzo potrebbe essere sbagliato o la pagina potrebbe essersi trasferita.',
      home: 'Torna alla pagina iniziale',
      dog: 'Conosci Dog',
      room: 'La stanza di Dog',
      homeHref: 'https://catnamed.dog/it/',
      dogHref: 'https://catnamed.dog/it/dog/',
      roomHref: 'https://room.catnamed.dog/it/'
    },
    pt: {
      lang: 'pt-BR',
      skip: 'Ir para o quarto da Dog',
      wordmarkLabel: 'Página inicial de catnamed.dog',
      footer: 'Uma casa para a Dog, para a curiosidade sobre IA e para uns pequenos experimentos.',
      owner: 'Feito pelo Daniel, para a Dog.',
      title: 'Página não encontrada | catnamed.dog',
      heading: 'Página não encontrada',
      intro: 'Esta página saiu por aí.',
      detail: 'A Dog provavelmente está sentada em cima dela. O endereço pode estar errado ou a página pode ter mudado de lugar.',
      home: 'Voltar para o início',
      dog: 'Conheça a Dog',
      room: 'O quarto da Dog',
      homeHref: 'https://catnamed.dog/pt/',
      dogHref: 'https://catnamed.dog/pt/dog/',
      roomHref: 'https://room.catnamed.dog/pt/'
    },
    ru: {
      lang: 'ru-RU',
      skip: 'Перейти к комнате Дог',
      wordmarkLabel: 'Главная страница catnamed.dog',
      footer: 'Личный уголок для Дог, любопытства к ИИ и небольших экспериментов.',
      owner: 'Сделано Дэниелом для Дог.',
      title: 'Страница не найдена | catnamed.dog',
      heading: 'Страница не найдена',
      intro: 'Эта страница куда-то ушла.',
      detail: 'Наверное, Дог на ней сидит. Или в адресе опечатка, или страница переехала.',
      home: 'Вернуться на главную',
      dog: 'Знакомьтесь: Дог',
      room: 'Комната Дог',
      homeHref: 'https://catnamed.dog/ru/',
      dogHref: 'https://catnamed.dog/ru/dog/',
      roomHref: 'https://room.catnamed.dog/ru/'
    },
    ur: {
      lang: 'ur-PK',
      skip: 'ڈاگ کے کمرے پر جائیں',
      wordmarkLabel: 'catnamed.dog کا ابتدائی صفحہ',
      footer: 'ڈاگ، مصنوعی ذہانت کے بارے میں تجسس، اور چھوٹے موٹے تجربوں کا اپنا ایک گھر۔',
      owner: 'دانیال نے بنایا، ڈاگ کے لیے۔',
      title: 'صفحہ نہیں ملا | catnamed.dog',
      heading: 'صفحہ نہیں ملا',
      intro: 'یہ صفحہ کہیں نکل گیا ہے۔',
      detail: 'غالباً ڈاگ اسی پر بیٹھی ہے۔ شاید پتا غلط لکھا گیا ہو، یا صفحہ کسی اور جگہ منتقل ہو گیا ہو۔',
      home: 'ابتدائی صفحے پر واپس جائیں',
      dog: 'ڈاگ سے ملیں',
      room: 'ڈاگ کا کمرہ',
      homeHref: 'https://catnamed.dog/ur/',
      dogHref: 'https://catnamed.dog/ur/dog/',
      roomHref: 'https://room.catnamed.dog/ur/'
    }
  };

  var segment = location.pathname.split('/').filter(Boolean)[0];
  var code = copies[segment] ? segment : 'en';
  var copy = copies[code];

  document.documentElement.lang = copy.lang;
  document.documentElement.dir = code === 'ar' || code === 'ur' ? 'rtl' : 'ltr';
  document.title = copy.title;
  document.querySelector('meta[name="description"]').content = copy.detail;
  document.getElementById('not-found-heading').textContent = copy.heading;
  document.getElementById('not-found-intro').textContent = copy.intro;
  document.getElementById('not-found-detail').textContent = copy.detail;
  var skip = document.querySelector('.cnd-skip');
  skip.textContent = copy.skip;
  skip.lang = copy.lang;
  document.querySelectorAll('.cnd-wordmark').forEach(function (wordmark) {
    wordmark.href = copy.homeHref;
    wordmark.setAttribute('aria-label', copy.wordmarkLabel);
  });
  var footer = document.getElementById('not-found-footer');
  var owner = document.getElementById('not-found-owner');
  footer.textContent = copy.footer;
  footer.lang = copy.lang;
  owner.textContent = copy.owner;
  owner.lang = copy.lang;

  [['not-found-home', 'home', 'homeHref'], ['not-found-dog', 'dog', 'dogHref'], ['not-found-room', 'room', 'roomHref']].forEach(function (item) {
    var link = document.getElementById(item[0]);
    link.textContent = copy[item[1]];
    link.href = copy[item[2]];
  });
})();
