import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { LAWYER_CONFIG } from '@/data/lawyerConfig';

const NAV_ITEMS = [
  { href: '#practices', label: 'Направления' },
  { href: '#articles', label: 'Статьи' },
  { href: '#approach', label: 'Порядок работы' },
  { href: '#channels', label: 'Каналы и теги' },
  { href: '#faq', label: 'Вопросы' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/12 bg-[#11171D]/82 text-[#FBFBF9] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#8EC2AF]">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#8EC2AF]/35 bg-[#174E3E] font-display text-lg font-semibold tracking-wider text-[#FBFBF9]">
            {LAWYER_CONFIG.monogram}
          </div>
          <div>
            <div className="font-display text-lg font-semibold leading-tight text-[#FBFBF9]">
              Адвокат {LAWYER_CONFIG.shortName}
            </div>
            <div className="text-xs text-[#9BB0BE]">{LAWYER_CONFIG.city}</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#C8D3DC] transition-colors hover:text-[#FBFBF9]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:+${LAWYER_CONFIG.phoneRaw}`}
            className="flex items-center gap-2 text-sm font-semibold tabular-nums text-[#FBFBF9] transition-colors hover:text-[#8EC2AF]"
          >
            <Phone className="h-4 w-4 text-[#8EC2AF]" />
            <span>{LAWYER_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href="#consultation"
            className="rounded-md bg-[#174E3E] px-4 py-2.5 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#103A2E]"
          >
            Записаться на приём
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-white/20 p-2 text-[#FBFBF9] transition-colors hover:bg-white/10 lg:hidden"
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/12 bg-[#11171D]/95 px-4 py-4 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Мобильное меню">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[#FBFBF9] hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 border-t border-white/12 pt-3">
              <a
                href={`tel:+${LAWYER_CONFIG.phoneRaw}`}
                className="flex items-center gap-2 px-3 py-2 text-sm font-semibold tabular-nums text-[#8EC2AF]"
              >
                <Phone className="h-4 w-4" />
                <span>{LAWYER_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href="#consultation"
                onClick={() => setMobileOpen(false)}
                className="mt-2 block rounded-md bg-[#174E3E] px-4 py-2.5 text-center text-sm font-medium text-[#FBFBF9]"
              >
                Записаться на приём
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
