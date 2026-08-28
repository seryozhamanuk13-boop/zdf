export type Lang = "ru" | "en";

export const LANG_KEY = "armenia-transfer-lang";

export type DestinationCopy = {
  name: string;
  short: string;
  time: string;
  badge: string;
  history: string;
};

export type Copy = {
  navDestinations: string;
  navHow: string;
  navWhy: string;
  openMenu: string;
  closeMenu: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  chooseRoute: string;
  callNow: string;
  writeOrCall: string;
  whatsapp: string;
  telegram: string;
  heroAlt: string;
  destTitle: string;
  destLead: string;
  fromYerevan: string;
  historyCta: string;
  howTitle: string;
  howLead: string;
  steps: { t: string; d: string }[];
  whyTitle: string;
  whyLead: string;
  features: { t: string; d: string }[];
  ctaTitle: string;
  ctaLead: string;
  ctaButton: string;
  footerAbout: string;
  contacts: string;
  armeniaAll: string;
  aroundClock: string;
  popularRoutes: string;
  routes: string[];
  copyright: string;
  orderTransfer: string;
  close: string;
  destinations: Record<string, DestinationCopy>;
};

export const destinationIds = [
  "sevan",
  "tatev",
  "garni",
  "geghard",
  "dilijan",
  "khor-virap",
] as const;

export const destinationImages: Record<string, string> = {
  sevan: "/sevan.jpg",
  tatev: "/tatev.jpg",
  garni: "/garni.jpg",
  geghard: "/geghard.jpg",
  dilijan: "/dilijan.jpg",
  "khor-virap": "/khor-virap.jpg",
};

export const copy: Record<Lang, Copy> = {
  ru: {
    navDestinations: "Направления",
    navHow: "Как заказать",
    navWhy: "Преимущества",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    heroKicker: "Трансферы по всей Армении",
    heroTitle: "К самым красивым местам страны",
    heroLead:
      "Комфортные автомобили, опытные водители и виды, которые остаются в памяти. От Еревана до Татева — мы довезём.",
    chooseRoute: "Выбрать направление",
    callNow: "Позвонить сейчас",
    writeOrCall: "Написать или позвонить",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    heroAlt: "Хор Вирап и гора Арарат на закате",
    destTitle: "Популярные направления",
    destLead:
      "Нажмите на карточку — откроется история места. Оттуда можно сразу заказать трансфер.",
    fromYerevan: "из Еревана",
    historyCta: "История →",
    howTitle: "Как заказать трансфер",
    howLead: "Три шага — и вы в пути",
    steps: [
      {
        t: "Позвоните или напишите",
        d: "Свяжитесь по телефону, в WhatsApp или Telegram: +374 93 710 148. Скажите, куда и когда нужно поехать.",
      },
      {
        t: "Подтвердите детали",
        d: "Уточним время, адрес подачи, число пассажиров и класс автомобиля.",
      },
      {
        t: "Едем",
        d: "Водитель встретит вовремя. Комфорт и приятная дорога гарантированы.",
      },
    ],
    whyTitle: "Почему выбирают нас",
    whyLead: "Знаем дороги Армении как свои",
    features: [
      {
        t: "По всей стране",
        d: "Ереван, Севан, Дилижан, Татев, Гарни, Гегард и любые другие точки.",
      },
      {
        t: "Круглосуточно",
        d: "Аэропорт Звартноц, ночные выезды и ранние рассветы у Арарата.",
      },
      {
        t: "Комфорт и безопасность",
        d: "Чистые автомобили, спокойный стиль вождения, встреча с табличкой.",
      },
      {
        t: "Русский и армянский",
        d: "Легко объясниться. Подскажем маршруты и красивые остановки.",
      },
    ],
    ctaTitle: "Готовы отправиться в путь?",
    ctaLead: "Позвоните или напишите в WhatsApp / Telegram — подберём трансфер",
    ctaButton: "Позвонить и заказать",
    footerAbout:
      "Надёжные трансферы по всей Армении. Красивые виды и комфорт на каждом километре.",
    contacts: "Контакты",
    armeniaAll: "Армения, Ереван и вся страна",
    aroundClock: "Круглосуточно",
    popularRoutes: "Популярные маршруты",
    routes: [
      "Ереван → Севан",
      "Ереван → Дилижан",
      "Ереван → Татев",
      "Ереван → Гарни / Гегард",
      "Аэропорт Звартноц → город",
    ],
    copyright: "© 2026 Armenia Transfer. Трансферы по Армении.",
    orderTransfer: "Заказать трансфер",
    close: "Закрыть",
    destinations: {
      sevan: {
        name: "Озеро Севан",
        short: "Голубая жемчужина Армении на высоте 1900 м",
        time: "1–1.5 часа",
        badge: "Популярно",
        history:
          "Озеро Севан — крупнейшее высокогорное озеро Кавказа. Его называют «голубым глазом» Армении: цвет воды меняется от бирюзы до глубокого синего.\n\nНа полуострове стоит монастырь Севанаванк, основанный в 874 году. Раньше это был остров — уровень воды снизился, и появился полуостров. Виды с монастыря на гладь озера и горы Гегам — одни из самых сильных в стране.",
      },
      tatev: {
        name: "Монастырь Татев",
        short: "Древний монастырь над пропастью и «Крылья Татева»",
        time: "3.5–4 часа",
        badge: "Must see",
        history:
          "Татев стоит на краю 300-метрового утёса над Воротанским ущельем. Основан в IX веке и был духовным и научным центром средневековой Армении.\n\nК монастырю ведёт самая длинная в мире канатная дорога с одним пролётом — «Крылья Татева». Поездка над ущельем — отдельное приключение. Виды с плато захватывают дух.",
      },
      garni: {
        name: "Храм Гарни",
        short: "Единственный сохранившийся языческий храм Армении",
        time: "40–50 мин",
        badge: "История",
        history:
          "Храм Гарни построен в I веке н.э. и посвящён богу солнца Михра. Это единственный сохранившийся языческий храм Армении — эллинистическая колоннада над ущельем реки Азат.\n\nРядом — «Симфония камней», базальтовые шестигранные колонны. Гарни обычно совмещают с Гегардом: идеальный маршрут на полдня из Еревана.",
      },
      geghard: {
        name: "Монастырь Гегард",
        short: "ЮНЕСКО: монастырь, частично высеченный в скале",
        time: "50–60 мин",
        badge: "ЮНЕСКО",
        history:
          "Гегард — «монастырь копья». По преданию, здесь хранилось копьё, которым пронзили Христа. Часть комплекса высечена прямо в скале.\n\nОбъект Всемирного наследия ЮНЕСКО. Внутри — акустика, хачкары и источники. Обычно посещают вместе с храмом Гарни.",
      },
      dilijan: {
        name: "Дилижан",
        short: "«Маленькая Швейцария» — леса, горы и свежий воздух",
        time: "1.5–2 часа",
        badge: "Природа",
        history:
          "Дилижан называют «Маленькой Швейцарией» Армении. Город утопает в лесах национального парка: буки, дубы, чистый горный воздух и старинные деревянные балконы.\n\nРядом — монастыри Агарцин и Гошаванк, озеро Парз и тропы. Осенью леса вспыхивают золотом — одно из самых красивых зрелищ страны.",
      },
      "khor-virap": {
        name: "Хор Вирап",
        short: "Монастырь с лучшим видом на гору Арарат",
        time: "40–50 мин",
        badge: "Арарат",
        history:
          "Хор Вирап («глубокая яма») — один из самых символичных монастырей Армении. По преданию, здесь 13 лет провёл Григорий Просветитель, после чего Армения первой приняла христианство как государственную религию.\n\nГлавная ценность — вид на библейскую гору Арарат. На рассвете и закате вершина окрашивается в золото. Обязательная точка для каждого гостя страны.",
      },
    },
  },
  en: {
    navDestinations: "Destinations",
    navHow: "How to book",
    navWhy: "Why us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    heroKicker: "Transfers across Armenia",
    heroTitle: "To the most beautiful places in the country",
    heroLead:
      "Comfortable cars, experienced drivers, and views you will remember. From Yerevan to Tatev — we will take you there.",
    chooseRoute: "Choose a destination",
    callNow: "Call now",
    writeOrCall: "Message or call",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    heroAlt: "Khor Virap and Mount Ararat at sunset",
    destTitle: "Popular destinations",
    destLead:
      "Tap a card to read the story of the place — then book a transfer right away.",
    fromYerevan: "from Yerevan",
    historyCta: "Story →",
    howTitle: "How to book a transfer",
    howLead: "Three steps — and you are on the road",
    steps: [
      {
        t: "Call or message",
        d: "Reach us by phone, WhatsApp or Telegram: +374 93 710 148. Tell us where and when you need to go.",
      },
      {
        t: "Confirm the details",
        d: "We will confirm pickup time, address, number of passengers, and car class.",
      },
      {
        t: "Ride",
        d: "Your driver meets you on time. Comfort and a pleasant journey are guaranteed.",
      },
    ],
    whyTitle: "Why people choose us",
    whyLead: "We know Armenia’s roads by heart",
    features: [
      {
        t: "Nationwide",
        d: "Yerevan, Sevan, Dilijan, Tatev, Garni, Geghard, and any other point in Armenia.",
      },
      {
        t: "Around the clock",
        d: "Zvartnots Airport, night rides, and early sunrises at Ararat.",
      },
      {
        t: "Comfort and safety",
        d: "Clean cars, a calm driving style, and a meet-and-greet with a sign.",
      },
      {
        t: "Russian and Armenian",
        d: "Easy to communicate. We will suggest routes and scenic stops.",
      },
    ],
    ctaTitle: "Ready to hit the road?",
    ctaLead: "Call or message us on WhatsApp / Telegram — we will match a transfer",
    ctaButton: "Call to book",
    footerAbout:
      "Reliable transfers across Armenia. Beautiful views and comfort on every kilometre.",
    contacts: "Contacts",
    armeniaAll: "Armenia — Yerevan and the whole country",
    aroundClock: "24/7",
    popularRoutes: "Popular routes",
    routes: [
      "Yerevan → Sevan",
      "Yerevan → Dilijan",
      "Yerevan → Tatev",
      "Yerevan → Garni / Geghard",
      "Zvartnots Airport → city",
    ],
    copyright: "© 2026 Armenia Transfer. Transfers across Armenia.",
    orderTransfer: "Book a transfer",
    close: "Close",
    destinations: {
      sevan: {
        name: "Lake Sevan",
        short: "The blue pearl of Armenia at 1,900 m",
        time: "1–1.5 hours",
        badge: "Popular",
        history:
          "Lake Sevan is the largest high-altitude lake in the Caucasus. Armenians call it the country’s “blue eye”: the water shifts from turquoise to deep blue.\n\nSevanavank monastery, founded in 874, stands on the peninsula. It used to be an island until the water level dropped. The views from the monastery over the lake and the Geghama mountains are among the strongest in Armenia.",
      },
      tatev: {
        name: "Tatev Monastery",
        short: "An ancient monastery above the gorge and the Wings of Tatev",
        time: "3.5–4 hours",
        badge: "Must see",
        history:
          "Tatev sits on the edge of a 300-metre cliff above the Vorotan Gorge. Founded in the 9th century, it was a spiritual and scholarly centre of medieval Armenia.\n\nThe world’s longest reversible cableway, the Wings of Tatev, leads to the monastery. The ride over the gorge is an adventure of its own. The views from the plateau take your breath away.",
      },
      garni: {
        name: "Garni Temple",
        short: "Armenia’s only surviving pagan temple",
        time: "40–50 min",
        badge: "History",
        history:
          "Garni Temple was built in the 1st century AD and dedicated to the sun god Mihr. It is Armenia’s only surviving pagan temple — a Hellenistic colonnade above the Azat River gorge.\n\nNearby is the Symphony of Stones, hexagonal basalt columns. Garni is usually combined with Geghard: a perfect half-day trip from Yerevan.",
      },
      geghard: {
        name: "Geghard Monastery",
        short: "UNESCO: a monastery partly carved into the rock",
        time: "50–60 min",
        badge: "UNESCO",
        history:
          "Geghard means “monastery of the spear.” Tradition says the spear that pierced Christ was kept here. Part of the complex is carved straight into the cliff.\n\nIt is a UNESCO World Heritage site. Inside you find remarkable acoustics, khachkars, and springs. It is usually visited together with Garni Temple.",
      },
      dilijan: {
        name: "Dilijan",
        short: "Armenia’s “Little Switzerland” — forests, mountains, fresh air",
        time: "1.5–2 hours",
        badge: "Nature",
        history:
          "Dilijan is often called Armenia’s Little Switzerland. The town sits in a national park of beech and oak forests, mountain air, and old wooden balconies.\n\nNearby are Haghartsin and Goshavank monasteries, Parz Lake, and hiking trails. In autumn the forests turn gold — one of the country’s most beautiful sights.",
      },
      "khor-virap": {
        name: "Khor Virap",
        short: "The monastery with the best view of Mount Ararat",
        time: "40–50 min",
        badge: "Ararat",
        history:
          "Khor Virap (“deep pit”) is one of Armenia’s most symbolic monasteries. Tradition says Gregory the Illuminator spent 13 years imprisoned here before Armenia became the first nation to adopt Christianity as a state religion.\n\nThe main treasure is the view of biblical Mount Ararat. At sunrise and sunset the peak turns gold. A must for every visitor to Armenia.",
      },
    },
  },
};

export function readStoredLang(): Lang {
  if (typeof window === "undefined") return "ru";
  const stored = window.localStorage.getItem(LANG_KEY);
  return stored === "en" ? "en" : "ru";
}
