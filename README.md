# Game Marketplace — тестовое задание (Middle/Senior Frontend, Next.js)

Вёрстка страницы категории «Робуксы Roblox» игрового маркетплейса по макету Figma (pixel perfect, только десктопная версия — по условиям задания адаптив не требуется).

## Стек

- **Next.js 14** (App Router, React Server Components)
- **React 18**, TypeScript (strict)
- **Tailwind CSS** + `tailwind-merge`
- Шрифт **Inter Variable** локально через `next/font/local`

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production-сборка
npm run start    # запуск production-сборки
npm run lint     # ESLint (next/core-web-vitals)
```

## Структура

```
app/            # layout, страница, глобальные стили
components/     # компоненты страницы (Header, Hero, OffersTable, ReportModal…)
components/ui/  # переиспользуемые примитивы (Button, Dropdown, Toggle, Avatar…)
data/           # мок-данные (категории, офферы)
lib/            # утилиты (cn, форматирование чисел)
public/fonts/   # Inter Variable (woff2)
```

## Что реализовано

- **Поп-ап «Жалоба на продавца»** (открывается по кнопке «Продать Blox Fruits»):
  плавное появление/скрытие, портал в `document.body`, focus trap с возвратом
  фокуса, закрытие по Esc и клику на оверлей, блокировка скролла страницы,
  drag-and-drop загрузка файла с валидацией типа (JPEG/PNG) и размера (до 5 MB),
  счётчик символов, сброс формы при закрытии.
- **Таблица предложений**: рабочая сортировка по наличию и цене с индикацией
  направления и `aria-sort`, ARIA-роли таблицы.
- **Дропдауны** с полной клавиатурной навигацией (стрелки, Home/End, Enter,
  Esc), `aria-activedescendant`, поддержкой контролируемого режима.
- Интерактивные табы, теги категорий, тумблеры, ховеры и focus-состояния
  по всей странице.

## Примечания

- Бизнес-логика (реальная фильтрация, запросы к API) по условиям задания
  не реализуется — упор на визуальную часть. Компоненты `Toggle` и `Dropdown`
  поддерживают контролируемый режим, поэтому подключение логики не потребует
  их переработки.
- Данные офферов и категорий — статические моки в `data/`.