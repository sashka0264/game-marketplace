/* eslint-disable @next/next/no-img-element */
import { SearchIcon } from "@/components/icons";
import Dropdown from "@/components/ui/Dropdown";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-line bg-white">
      <div className="mx-auto flex h-full w-[1128px] items-center">
        <a href="#" className="shrink-0">
          <img src="/images/logo.svg" alt="STARVELL" width={118} height={24} />
        </a>

        <label className="ml-[50px] flex h-8 w-96 items-center gap-3 rounded-md bg-white px-3 shadow-search">
          <SearchIcon className="h-4 w-4 shrink-0 text-[#9A9BA3]" />
          <input
            type="search"
            aria-label="Поиск игр и приложений"
            placeholder="Поиск игр и приложений..."
            className="h-full w-full bg-transparent text-sm leading-5 text-ink placeholder:text-ink-400 focus:outline-none"
          />
        </label>

        <nav className="ml-auto flex items-center gap-4">
          <Dropdown
            variant="header"
            label="Поддержка"
            menuAlign="right"
            options={["Написать в поддержку", "Центр помощи", "Правила"]}
          />
          <Dropdown
            variant="header"
            label="Русский"
            menuAlign="right"
            options={["Русский", "English"]}
          />
          <Dropdown
            variant="header"
            label="RUB"
            menuAlign="right"
            options={["RUB", "USD", "EUR"]}
          />
        </nav>

        <div className="ml-6 flex items-center gap-2">
          <button
            type="button"
            className="flex h-8 w-[58px] items-center justify-center rounded-md bg-white text-sm font-medium leading-5 text-ink shadow-btn"
          >
            Вход
          </button>
          <button
            type="button"
            className="flex h-8 w-[114px] items-center justify-center rounded-md bg-brand-cta text-sm font-medium leading-5 text-white shadow-cta"
          >
            Регистрация
          </button>
        </div>
      </div>
    </header>
  );
}