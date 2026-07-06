export interface Seller {
  id: string;
  name: string;
  rating: number;
  online: boolean;
  tenure: string;
  avatar: string;
}

export interface Offer {
  id: number;
  description: string;
  seller: Seller;
  amount: number | null;
  price: number;
}

type SellerBase = Omit<Seller, "rating">;

const sellers = {
  hearts: {
    id: "hearts",
    name: "0xHearts.com",
    online: true,
    tenure: "3 года на сайте, 4288 отзывов",
    avatar: "/images/avatar-1.png",
  },
  igor: {
    id: "igor",
    name: "IgorDun4enkoff",
    online: true,
    tenure: "1 год на сайте, 45 отзывов",
    avatar: "/images/avatar-2.png",
  },
  dendi: {
    id: "dendi",
    name: "Dendi",
    online: false,
    tenure: "2 дня на сайте, 4 отзыва",
    avatar: "/images/avatar-3.png",
  },
  qewbie: {
    id: "qewbie",
    name: "qewbie",
    online: true,
    tenure: "5 лет на сайте, 200 отзывов",
    avatar: "/images/avatar-4.png",
  },
} satisfies Record<string, SellerBase>;

function withRating(base: SellerBase, rating: number): Seller {
  return { ...base, rating };
}

export const offers: Offer[] = [
  {
    id: 1,
    description: "🤑🔥🕘Аренда Вип Сервера | 24 часа🕒🔥🤑, VIP-сервер",
    seller: withRating(sellers.hearts, 4.9),
    amount: 322,
    price: 0.64,
  },
  {
    id: 2,
    description:
      "❤ФРУКТ СПИРИТ, СПИРИТ, БЛОКС ФРУКТ, SPIRIT💛💢, Предметы, Трейд",
    seller: withRating(sellers.igor, 2.0),
    amount: null,
    price: 0.63,
  },
  {
    id: 3,
    description:
      "🤲Куплю и пройду рейд БУДДЫ - БУДДА РЕЙД - БУДА - место будды - Рейды буды - BUDDHA RAID - 🤲, Услуги",
    seller: withRating(sellers.dendi, 5.0),
    amount: 4556,
    price: 0.6,
  },
  {
    id: 4,
    description:
      "🍩 / Рейд Теста - Куплю и пройду рейд Теста - РЕЙДЫ ТЕСТА - МЕСТО ТЕСТА - ДОУЧ - 🍩, Услуги",
    seller: withRating(sellers.qewbie, 1.0),
    amount: 15666,
    price: 0.55,
  },
  {
    id: 5,
    description: "💛Фрукт Будда 💛 🟡Buddha Fruit🟡, Предметы, Трейд",
    seller: withRating(sellers.qewbie, 3.0),
    amount: 104242,
    price: 0.55,
  },
  {
    id: 6,
    description: "🧠spirit fruit | Спирит | фрукт Спирит🧠, Предметы, Трейд",
    seller: withRating(sellers.hearts, 4.9),
    amount: 322,
    price: 0.64,
  },
  {
    id: 7,
    description: "🟦Rumble Fruit🟦Фрукт Грохот, Предметы, Трейд",
    seller: withRating(sellers.igor, 2.1),
    amount: null,
    price: 0.63,
  },
  {
    id: 8,
    description: "🐘 Фрукт Мамонта 🐘 Мамонт/Mammoth 🐘, Предметы, Трейд",
    seller: withRating(sellers.dendi, 4.9),
    amount: 1502410,
    price: 0.6,
  },
  {
    id: 9,
    description:
      "🔑 🔪  Заспавню и убью катакури в1 / Получение бледного шарфа / бледный шарф  🔪 🔑, Услуги",
    seller: withRating(sellers.qewbie, 3.6),
    amount: 15666,
    price: 0.55,
  },
  {
    id: 10,
    description:
      "👾Призову / Убью(если надо) рип индру / активирую все плиты / Rip_indra / rip_indra / выбью чашу👾, Услуги",
    seller: withRating(sellers.qewbie, 3.6),
    amount: 15666,
    price: 0.55,
  },
  {
    id: 11,
    description:
      "🔑👑 Заспавню и убью катакури в2 / Получение рейда теста / миррор фрактал / зеркальный фрактал /👑🔑, Услуги",
    seller: withRating(sellers.igor, 2.1),
    amount: null,
    price: 0.63,
  },
  {
    id: 12,
    description:
      "⚔️ КУПЛЮ И ПРОЙДУ ЛО - БОСС ЛО - ЛО - РЕЙД ЛО - ЧИП ЛО - БУСТ - RAID LO - LO - ⚔️, Услуги",
    seller: withRating(sellers.qewbie, 3.6),
    amount: 15666,
    price: 0.55,
  },
  {
    id: 13,
    description: "Вандо, Услуги",
    seller: withRating(sellers.dendi, 4.9),
    amount: 1502410,
    price: 0.6,
  },
  {
    id: 14,
    description: "✨🍀Прокачка LvL цена за 1 уровень🍀✨, Услуги",
    seller: withRating(sellers.qewbie, 3.6),
    amount: 15666,
    price: 0.55,
  },
  {
    id: 15,
    description:
      "💝Набор 3 в 1 Покупка Легендарных мечей 💝 wando / shisui / saddi / ТТК / TTK / Вандо / Шисуи/ Садди, Услуги",
    seller: withRating(sellers.qewbie, 3.6),
    amount: 104242,
    price: 0.55,
  },
];