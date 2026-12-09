import { motion } from 'framer-motion';
import { BookOpen, Clock, Globe, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { LAWYER_CONFIG } from '@/data/lawyerConfig';
import { PRACTICE_AREAS, type PracticeId } from '@/data/practiceAreas';
import { LegalEmblem } from './LegalEmblem';
import { SocialPlatformIcon } from './ui/SocialIcons';

interface HeroProps {
  onSelectPractice: (id: PracticeId) => void;
  onReplayIntro: () => void;
}

export function Hero({ onSelectPractice, onReplayIntro }: HeroProps) {
  const handleQuickPractice = (id: PracticeId) => {
    onSelectPractice(id);
    const el = document.getElementById('practices');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="border-b border-white/12 bg-transparent pt-10 pb-14 text-[#FBFBF9] sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left editorial column */}
          <div className="min-w-0 lg:col-span-6 lg:py-4">
            <div className="border-l-2 border-[#8EC2AF] pl-4 text-sm leading-snug text-[#CBD5DF]">
              <div className="font-medium text-[#FBFBF9]">{LAWYER_CONFIG.barChamber}</div>
              <div className="mt-0.5">{LAWYER_CONFIG.collegiumBranch}</div>
            </div>

            <h1 className="mt-7 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FBFBF9] drop-shadow-xs sm:text-5xl lg:text-[3.35rem]">
              Адвокат Наумов Михаил Михайлович
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-[1.65] text-[#D8E0E6] sm:text-lg">
              {LAWYER_CONFIG.subtitle}
            </p>

            {/* Primary & secondary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center rounded-md bg-[#174E3E] px-6 py-3.5 text-sm font-medium text-[#FBFBF9] shadow-sm transition-colors hover:bg-[#103A2E]"
              >
                Записаться на консультацию
              </a>
              <a
                href="#articles"
                className="group inline-flex items-center gap-2 rounded-md border border-white/25 bg-[#11171D]/65 px-5 py-3.5 text-sm font-medium text-[#FBFBF9] backdrop-blur-xs transition-colors hover:border-[#8EC2AF] hover:bg-[#174E3E]"
              >
                <BookOpen className="h-4 w-4 text-[#8EC2AF] transition-colors group-hover:text-[#FBFBF9]" />
                <span>Ознакомиться со статьями</span>
              </a>
            </div>

            {/* Quiet inline practice directory */}
            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="mb-3 text-sm font-medium text-[#FBFBF9]">
                Шесть профильных отраслей права
              </p>
              <div className="flex flex-wrap gap-2">
                {PRACTICE_AREAS.map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => handleQuickPractice(area.id)}
                    className="rounded-md border border-white/18 bg-[#11171D]/70 px-3 py-1.5 text-sm text-[#FBFBF9] backdrop-blur-xs transition-colors hover:border-[#8EC2AF] hover:bg-[#174E3E]"
                  >
                    {area.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right side: keep upper portrait area unobstructed, anchor compact frosted ledger at bottom */}
          <aside className="min-w-0 lg:col-span-6 lg:flex lg:flex-col lg:justify-end lg:pt-48 xl:pt-56">
            <div className="rounded-lg border border-white/15 bg-[#11171D]/78 p-5 text-[#FBFBF9] shadow-xl backdrop-blur-md sm:p-6">
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#8EC2AF]">Адвокатский кабинет</p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-[#FBFBF9] sm:text-2xl">
                    Прямые контакты и приём
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A3B1BD]">
                    <span>Адвокатская тайна по ФЗ № 63</span>
                    <button
                      type="button"
                      onClick={onReplayIntro}
                      className="inline-flex items-center gap-1.5 font-medium text-[#8EC2AF] underline-offset-4 hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Повторить заставку</span>
                    </button>
                  </div>
                </div>
                <LegalEmblem tone="dark" className="h-14 w-14 shrink-0" />
              </div>

              <dl className="mt-4 grid gap-3.5 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8EC2AF]" />
                  <div>
                    <dt className="text-xs text-[#A3B1BD]">Адрес кабинета</dt>
                    <dd className="mt-0.5 font-medium text-[#FBFBF9]">
                      {LAWYER_CONFIG.officeAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8EC2AF]" />
                  <div>
                    <dt className="text-xs text-[#A3B1BD]">Телефон и срочная связь</dt>
                    <dd className="mt-0.5 font-medium tabular-nums">
                      <a
                        href={`tel:+${LAWYER_CONFIG.phoneRaw}`}
                        className="text-[#FBFBF9] hover:text-[#8EC2AF]"
                      >
                        {LAWYER_CONFIG.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8EC2AF]" />
                  <div>
                    <dt className="text-xs text-[#A3B1BD]">Электронная почта</dt>
                    <dd className="mt-0.5 font-medium">
                      <a
                        href={`mailto:${LAWYER_CONFIG.email}`}
                        className="text-[#FBFBF9] hover:text-[#8EC2AF]"
                      >
                        {LAWYER_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#8EC2AF]" />
                  <div>
                    <dt className="text-xs text-[#A3B1BD]">Официальный сайт</dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#FBFBF9]">
                      <a href={LAWYER_CONFIG.siteUrl} className="hover:text-[#8EC2AF]">
                        {LAWYER_CONFIG.domain}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8EC2AF]" />
                  <div>
                    <dt className="text-xs text-[#A3B1BD]">График работы</dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-[#D8E0E6]">
                      {LAWYER_CONFIG.schedule}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* 6-platform channel directory */}
              <div className="mt-4 border-t border-white/12 pt-4">
                <div className="mb-2.5">
                  <span className="text-xs font-medium text-[#A3B1BD]">
                    Официальные каналы связи
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {LAWYER_CONFIG.socialChannels.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noreferrer"
                      title={`${channel.name}: ${channel.handle}`}
                      className="flex items-center gap-2 rounded-md border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-[#FBFBF9] transition-colors hover:border-[#8EC2AF]/60 hover:bg-white/10"
                    >
                      <SocialPlatformIcon platform={channel.id} className="h-3.5 w-3.5 shrink-0 text-[#8EC2AF]" />
                      <span className="truncate">{channel.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
