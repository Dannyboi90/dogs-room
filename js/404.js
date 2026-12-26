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

  const revision = {"ar":{"intro":"دورت تحت دوغ؟","detail":"يمكنها جالسة على الصفحة. راجع العنوان، أو ارجع للرئيسية لين تقوم من مكانها."},"en":{"intro":"Has anyone checked under Dog?","detail":"She may be sitting on this page. Check the address or head home while we wait for her to move."},"fr":{"intro":"Vous avez regardé sous Dog ?","detail":"Elle est peut-être assise dessus. À moins qu’une faute de frappe se soit glissée dans l’adresse ou que la page ait déménagé."},"es":{"intro":"¿Has mirado debajo de Dog?","detail":"Puede que esté sentada encima. O que haya una errata en la dirección o la página se haya movido."},"it":{"intro":"Hai guardato sotto Dog?","detail":"Magari ci si è seduta sopra. Oppure c’è un errore nell’indirizzo o la pagina è stata spostata."},"cs":{"intro":"Už jste se podívali pod kočku?","detail":"Možná na té stránce sedí Dog. Možná je v adrese překlep nebo se stránka přestěhovala."},"hi":{"intro":"ये पन्ना टहलने निकल गया।","detail":"हो सकता है डॉग इस पर बैठी हो। एक बार पता जाँच लें। मुमकिन है पन्ना कहीं और चला गया हो।"},"ur":{"intro":"یہ صفحہ سیر کو نکل گیا ہے۔","detail":"شاید ڈاگ اس پر بیٹھی ہے۔ ایک بار پتا دیکھ لیجیے۔ ہو سکتا ہے صفحہ کسی اور جگہ چلا گیا ہو۔"},"ru":{"intro":"Страница ушла гулять.","detail":"Скорее всего, на ней сидит Дог. Впрочем, в адрес могла закрасться опечатка, а страница могла переехать."},"pt":{"intro":"Já olhou embaixo da Dog?","detail":"Ela pode ter sentado em cima da página. Também pode ser um erro no endereço, ou a página pode ter mudado de lugar."},"de":{"lang":"de","skip":"Zu Dogs Zimmer","wordmarkLabel":"Startseite von catnamed.dog","footer":"Ein Zuhause für Dog, die Neugier auf KI und kleine Experimente.","owner":"Von Daniel für Dog gemacht.","title":"Seite nicht gefunden | catnamed.dog","heading":"Seite nicht gefunden","intro":"Diese Seite ist uns entwischt.","detail":"Vermutlich sitzt Dog darauf. Vielleicht hat sich ein Tippfehler eingeschlichen oder die Seite ist umgezogen.","home":"Zurück zur Startseite","dog":"Das ist Dog","room":"Dogs Zimmer","homeHref":"https://catnamed.dog/de/","dogHref":"https://catnamed.dog/dog/?reading=de","roomHref":"https://room.catnamed.dog/?reading=de"},"tr":{"lang":"tr","skip":"Dog’un odasına geç","wordmarkLabel":"catnamed.dog ana sayfası","footer":"Dog, yapay zekâ merakı ve küçük deneyler için kişisel bir köşe.","owner":"Daniel’den Dog’a.","title":"Sayfa bulunamadı | catnamed.dog","heading":"Sayfa bulunamadı","intro":"Bu sayfa gezmeye çıkmış.","detail":"Büyük ihtimalle Dog üstüne oturmuştur. Adreste yazım hatası olabilir ya da sayfa taşınmış olabilir.","home":"Ana sayfaya dön","dog":"Dog’la tanış","room":"Dog’un odası","homeHref":"https://catnamed.dog/tr/","dogHref":"https://catnamed.dog/dog/?reading=tr","roomHref":"https://room.catnamed.dog/?reading=tr"},"fa":{"lang":"fa","skip":"رفتن به اتاق داگ","wordmarkLabel":"صفحهٔ اصلی catnamed.dog","footer":"خانه‌ای شخصی برای داگ، کنجکاوی دربارهٔ هوش مصنوعی و آزمایش‌های کوچک.","owner":"کاری از دنیل برای داگ.","title":"صفحه پیدا نشد | catnamed.dog","heading":"صفحه پیدا نشد","intro":"این صفحه سر به هوا شده.","detail":"احتمالاً داگ رویش نشسته. شاید هم نشانی را اشتباه نوشته‌اید یا صفحه جابه‌جا شده است.","home":"بازگشت به صفحهٔ اصلی","dog":"با داگ آشنا شوید","room":"اتاق داگ","homeHref":"https://catnamed.dog/fa/","dogHref":"https://catnamed.dog/dog/?reading=fa","roomHref":"https://room.catnamed.dog/?reading=fa"},"zh-hans":{"lang":"zh-Hans","skip":"跳到 Dog 的房间","wordmarkLabel":"catnamed.dog 首页","footer":"这里有 Dog、对人工智能的好奇心和一些小实验。","owner":"Daniel 为 Dog 而作。","title":"找不到页面 | catnamed.dog","heading":"找不到页面","intro":"这页溜走了。","detail":"没准 Dog 正坐在上面。也可能是网址打错了，或者页面搬家了。","home":"回到首页","dog":"认识 Dog","room":"Dog 的房间","homeHref":"https://catnamed.dog/zh-hans/","dogHref":"https://catnamed.dog/dog/?reading=zh-Hans","roomHref":"https://room.catnamed.dog/?reading=zh-Hans"},"zh-hant":{"lang":"zh-Hant","skip":"跳到 Dog 的房間","wordmarkLabel":"catnamed.dog 首頁","footer":"這裡有 Dog、對人工智慧的好奇心和一些小實驗。","owner":"Daniel 為 Dog 而作。","title":"找不到網頁 | catnamed.dog","heading":"找不到網頁","intro":"這一頁溜走了。","detail":"說不定 Dog 正坐在上面。也可能是網址打錯了，或是網頁搬家了。","home":"回到首頁","dog":"認識 Dog","room":"Dog 的房間","homeHref":"https://catnamed.dog/zh-hant/","dogHref":"https://catnamed.dog/dog/?reading=zh-Hant","roomHref":"https://room.catnamed.dog/?reading=zh-Hant"},"ja":{"lang":"ja","skip":"Dog の部屋へ進む","wordmarkLabel":"catnamed.dog ホーム","footer":"Dog と AI への好奇心、小さな実験のための個人サイト。","owner":"Daniel から Dog へ。","title":"ページが見つかりません | catnamed.dog","heading":"ページが見つかりません","intro":"このページ、どこかにお散歩中です。","detail":"ひょっとすると、ドッグのお尻の下かも。アドレスの入力間違いか、ページが引っ越した可能性もあります。","home":"ホームに戻る","dog":"Dog を紹介します","room":"Dog の部屋","homeHref":"https://catnamed.dog/ja/","dogHref":"https://catnamed.dog/dog/?reading=ja","roomHref":"https://room.catnamed.dog/?reading=ja"},"ko":{"lang":"ko","skip":"Dog의 방으로 건너뛰기","wordmarkLabel":"catnamed.dog 홈","footer":"Dog와 AI에 대한 호기심, 작은 실험을 위한 개인 공간입니다.","owner":"Daniel이 Dog를 위해 만들었습니다.","title":"페이지를 찾을 수 없어요 | catnamed.dog","heading":"페이지를 찾을 수 없어요","intro":"이 페이지가 마실 나갔어요.","detail":"도그가 깔고 앉았을지도 몰라요. 주소를 잘못 입력했거나 페이지가 옮겨 갔을 수도 있어요.","home":"홈으로 돌아가기","dog":"Dog를 소개합니다","room":"Dog의 방","homeHref":"https://catnamed.dog/ko/","dogHref":"https://catnamed.dog/dog/?reading=ko","roomHref":"https://room.catnamed.dog/?reading=ko"},"la":{"lang":"la","skip":"Ad cubiculum felis Dog","wordmarkLabel":"Pagina prima catnamed.dog","footer":"Domus privata felis Dog, studii intellegentiae artificialis et parvorum experimentorum.","owner":"Daniel feli Dog fecit.","title":"Pagina non inventa | catnamed.dog","heading":"Pagina non inventa","intro":"Num sub fele quaesivisti?","detail":"Fortasse Dog paginae insidet. Inscriptio inspicienda est. Dum exspectamus ut surgat, ad primam paginam redi.","home":"Ad primam paginam","dog":"Cognosce Dog","room":"Cubiculum felis Dog","homeHref":"https://catnamed.dog/la/","dogHref":"https://catnamed.dog/dog/?reading=la","roomHref":"https://room.catnamed.dog/?reading=la"},"tok":{"lang":"tok","skip":"o tawa tomo pi soweli To","wordmarkLabel":"lipu open pi catnamed.dog","footer":"ni li tomo pi soweli To. mi lukin sona e ilo sona li pali e musi lili.","owner":"jan Tanije li pali e ni tawa soweli To.","title":"lipu li weka | catnamed.dog","heading":"lipu li weka","intro":"sina lukin ala lukin lon anpa pi soweli To?","detail":"ken la soweli To li lon sewi lipu. o lukin e nimi lipu anu o tawa lipu open.","home":"o tawa lipu open","dog":"o kama sona e soweli To","room":"tomo pi soweli To","homeHref":"https://catnamed.dog/tok/","dogHref":"https://catnamed.dog/dog/?reading=tok","roomHref":"https://room.catnamed.dog/?reading=tok"},"eo":{"lang":"eo","skip":"Iru al la ĉambro de Dog","wordmarkLabel":"Ĉefpaĝo de catnamed.dog","footer":"Persona hejmo por Dog, scivolemo pri artefarita inteligenteco kaj malgrandaj eksperimentoj.","owner":"Farita de Daniel por Dog.","title":"Paĝo ne trovita | catnamed.dog","heading":"Paĝo ne trovita","intro":"Ĉu vi serĉis sub Dog?","detail":"Eble ŝi sidas sur la paĝo. Kontrolu la adreson aŭ iru al la ĉefpaĝo, dum ni atendas, ke ŝi leviĝu.","home":"Reen al la ĉefpaĝo","dog":"Konatiĝu kun Dog","room":"La ĉambro de Dog","homeHref":"https://catnamed.dog/eo/","dogHref":"https://catnamed.dog/dog/?reading=eo","roomHref":"https://room.catnamed.dog/?reading=eo"}};
for (const [id, labels] of Object.entries(revision)) copies[id] = Object.assign({}, copies[id], labels);
const requested = typeof location.search === 'string' ? new URLSearchParams(location.search).get('reading') : null;
  var segment = (requested || location.pathname.split('/').filter(Boolean)[0] || '').toLowerCase();
  var code = Object.hasOwn(copies,segment) ? segment : 'en';
  var copy = copies[code];

  document.documentElement.lang = copy.lang;
  document.documentElement.dir = code === 'ar' || code === 'ur' || code === 'fa' ? 'rtl' : 'ltr';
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
