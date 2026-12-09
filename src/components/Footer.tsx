import { useState } from 'react';
import { ArrowUp, RotateCcw, X } from 'lucide-react';
import { LAWYER_CONFIG } from '@/data/lawyerConfig';
import { SocialPlatformIcon } from './ui/SocialIcons';

export function Footer({ onReplayIntro }: { onReplayIntro: () => void }) {
  const [policyOpen, setPolicyOpen] = useState(false);

  return (
    <footer className="bg-[#11171D]/84 pt-14 pb-10 text-[#FBFBF9] backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#8EC2AF]/40 bg-[#174E3E] font-display text-lg font-semibold text-[#FBFBF9]">
                {LAWYER_CONFIG.monogram}
              </div>
              <div>
                <div className="font-display text-xl font-semibold text-[#FBFBF9]">
                  Адвокат {LAWYER_CONFIG.fullName}
                </div>
                <div className="text-xs text-[#8EC2AF]">{LAWYER_CONFIG.barChamber}</div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#D8E0E6]">
              {LAWYER_CONFIG.collegiumBranch}
            </p>
            <p className="mt-1.5 text-xs text-[#A3B1BD]">
              {LAWYER_CONFIG.domain} · {LAWYER_CONFIG.officeAddress} · {LAWYER_CONFIG.phoneDisplay}
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#8C9AA7]">
              Информация на сайте носит ознакомительный характер и не является публичной офертой.
              Обращения охраняются адвокатской тайной в соответствии со ст. 8 ФЗ № 63.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-sm font-semibold text-[#FBFBF9]">Навигация</div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A3B1BD]">
              <li>
                <a href="#practices" className="hover:text-[#8EC2AF]">
                  Шесть направлений практики
                </a>
              </li>
              <li>
                <a href="#articles" className="hover:text-[#8EC2AF]">
                  Статьи по направлениям
                </a>
              </li>
              <li>
                <a href="#approach" className="hover:text-[#8EC2AF]">
                  Порядок работы
                </a>
              </li>
              <li>
                <a href="#channels" className="hover:text-[#8EC2AF]">
                  Каналы и теги
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#8EC2AF]">
                  Вопросы и гарантии
                </a>
              </li>
              <li>
                <a href="#consultation" className="hover:text-[#8EC2AF]">
                  Запись на консультацию
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-sm font-semibold text-[#FBFBF9]">Площадки адвоката</div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {LAWYER_CONFIG.socialChannels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noreferrer"
                  title={`${channel.name}: ${channel.handle}`}
                  className="flex items-center gap-2 rounded-md border border-white/12 bg-white/5 px-3 py-2 text-xs text-[#D8E0E6] transition-colors hover:border-[#8EC2AF]/50 hover:text-[#FBFBF9]"
                >
                  <SocialPlatformIcon platform={channel.id} className="h-4 w-4 shrink-0 text-[#8EC2AF]" />
                  <span className="truncate">{channel.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#8C9AA7]">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} Адвокат {LAWYER_CONFIG.fullName}</span>
            <button
              type="button"
              onClick={() => setPolicyOpen(true)}
              className="text-[#8EC2AF] underline-offset-4 hover:underline"
            >
              Политика конфиденциальности (152-ФЗ)
            </button>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-[#D8E0E6] underline-offset-4 hover:text-[#8EC2AF] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Повторить заставку</span>
            </button>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#D8E0E6] transition-colors hover:text-[#8EC2AF]"
          >
            <span>Наверх</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {policyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Политика конфиденциальности"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#DCE1DF] bg-[#FBFBF9] p-6 text-[#131B23] sm:p-8">
            <button
              type="button"
              onClick={() => setPolicyOpen(false)}
              aria-label="Закрыть окно"
              className="absolute top-4 right-4 rounded-md border border-[#DCE1DF] p-1.5 text-[#52606D] hover:text-[#131B23]"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-2xl font-semibold text-[#131B23]">
              Политика конфиденциальности и адвокатская тайна
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#52606D]">
              <p>
                1. Сведения, вводимые пользователем в форму заявки, используются исключительно для
                подготовки к первичной консультации с адвокатом {LAWYER_CONFIG.fullName}.
              </p>
              <p>
                2. В локальной версии сайта черновик обращения и добавленные статьи сохраняются
                только в памяти вашего браузера (localStorage) и передаются адвокату по вашему
                выбору через прямой переход в Telegram, WhatsApp или Email.
              </p>
              <p>
                3. Любые данные, связанные с оказанием юридической помощи, охраняются режимом
                адвокатской тайны (ст. 8 Федерального закона от 31.05.2002 № 63-ФЗ) и требованиями
                ФЗ от 27.07.2006 № 152-ФЗ «О персональных данных».
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
