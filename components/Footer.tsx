/* eslint-disable @next/next/no-img-element */

const socials = [
  { src: "/images/social-1.svg", label: "Telegram" },
  { src: "/images/social-2.svg", label: "Discord" },
  { src: "/images/social-3.svg", label: "VK" },
  { src: "/images/social-4.svg", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="h-[180px] border-t border-line bg-white">
      <div className="mx-auto flex w-[1128px] items-start pt-8">
        <div className="w-[296px] shrink-0">
          <img src="/images/logo.svg" alt="STARVELL" width={118} height={24} />
          <p className="mt-3 text-sm leading-5 text-ink-500">
            © 2024 STARVELL, лучший маркетплейс цифровых товаров и услуг
          </p>
          <p className="mt-2 text-sm leading-5 text-ink-500">
            Дизайн сделан в 0xHearts.com
          </p>
        </div>

        <div className="ml-[88px] w-[232px] shrink-0">
          <h3 className="text-base font-medium leading-6 text-[#33363E]">
            Поддержка
          </h3>
          <ul className="mt-2 space-y-1 text-sm leading-5 text-ink-500">
            {[
              "Написать в поддержку",
              "Политика конфиденциальности",
              "Пользовательское соглашение",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-ink">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ml-auto flex items-center gap-3">
          {socials.map(({ src, label }) => (
            <a key={label} href="#" aria-label={label} className="block h-11 w-11">
              <img src={src} alt={label} width={44} height={44} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}