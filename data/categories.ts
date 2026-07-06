export interface Category {
  name: string;
  count?: number;
  active?: boolean;
  width: number;
}

export const categories: Category[] = [
  { name: "Робуксы", count: 395, width: 111 },
  { name: "Подарочные карты", count: 1193, width: 191 },
  { name: "Донат робуксов (паки)", count: 777, width: 208 },
  { name: "Premium", count: 1193, width: 115 },
  { name: "VIP-сервер", count: 395, width: 130 },
  { name: "Аккаунты", count: 1193, width: 124 },
  { name: "Скины", count: 777, width: 96 },
  { name: "Prime Gaming", count: 395, width: 145 },
  { name: "Studio", count: 1193, width: 100 },
  { name: "Прочее", count: 395, width: 103 },
  { name: "Adopt Me", count: 1193, width: 122 },
  { name: "Anime Defenders", count: 777, width: 166 },
  { name: "Arm Wrestle Simulator", count: 1193, width: 206 },
  { name: "ASTD", count: 395, width: 89 },
  { name: "Blade Ball", count: 1193, width: 122 },
  { name: "Blox Fruits", count: 777, active: true, width: 121 },
  { name: "Da Hood", count: 395, width: 109 },
  { name: "GPO", count: 1193, width: 87 },
  { name: "Jailbreak", count: 777, width: 111 },
  { name: "Jujutsu Shenanigans", count: 395, width: 194 },
  { name: "King Legacy", count: 1193, width: 139 },
  { name: "MM2", count: 777, width: 84 },
  { name: "Pet Simulator 99", count: 1193, width: 168 },
  { name: "Pet Simulator X", count: 395, width: 154 },
  { name: "Project Slayers", count: 1193, width: 157 },
  { name: "Toilet Tower Defense", count: 777, width: 191 },
  { name: "Tower Defense Simulator", count: 395, width: 219 },
  { name: "YBA", count: 1193, width: 85 },
  { name: "Прочие игры", count: 777, width: 141 },
];

export interface FilterTab {
  name: string;
  width: number;
}

export const filterTabs: FilterTab[] = [
  { name: "Все", width: 50 },
  { name: "Бели", width: 59 },
  { name: "Аккаунты", width: 92 },
  { name: "Предметы", width: 98 },
  { name: "VIP-сервер", width: 103 },
  { name: "Услуги", width: 71 },
  { name: "Гайды", width: 68 },
];

export const deliveryOptions = [
  "Подарочные карты (мгновенно)",
  "Официальный магазин (мгновенно)",
  "Roblox Plus (мгновенно 16+)",
  "Приватный сервер (5 дней)",
  "Game Pass (5 дней)",
];