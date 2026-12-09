import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, BookOpen, Check, Clock, Copy, PenSquare } from 'lucide-react';
import { useArticles } from '@/context/ArticlesContext';
import { type LegalArticle } from '@/data/articlesData';
import { PRACTICE_AREAS, type PracticeArea, type PracticeId } from '@/data/practiceAreas';
import { cn } from '@/lib/utils';
import { SectionHeading } from './ui/SectionHeading';

interface PracticeSectionProps {
  selectedPractice: PracticeId;
  onSelectPractice: (id: PracticeId) => void;
  onConsultWithPractice: (id: PracticeId) => void;
  onOpenArticle: (article: LegalArticle) => void;
  onCreateArticle: (practiceId: PracticeId) => void;
}

export function PracticeSection({
  selectedPractice,
  onSelectPractice,
  onConsultWithPractice,
  onOpenArticle,
  onCreateArticle,
}: PracticeSectionProps) {
  const { getArticlesByPractice } = useArticles();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeArea: PracticeArea =
    PRACTICE_AREAS.find((a) => a.id === selectedPractice) ?? PRACTICE_AREAS[0];

  const directionArticles = getArticlesByPractice(activeArea.id);

  const handleCopyTags = async (area: PracticeArea) => {
    try {
      await navigator.clipboard.writeText(area.tags.join(' '));
      setCopiedId(area.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Буфер обмена недоступен
    }
  };

  return (
    <section id="practices" className="border-b border-[#DCE1DF]/90 bg-[#FBFBF9]/[0.88] py-20 backdrop-blur-[3px] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          topic="Специализация практики"
          title="Шесть направлений правовой защиты"
          description="Выберите отрасль права слева, чтобы изучить объём помощи, перечень срочных ситуаций, профильные теги и статьи по теме."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky index */}
          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
                {PRACTICE_AREAS.map((area) => {
                  const isActive = area.id === activeArea.id;
                  const count = getArticlesByPractice(area.id).length;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => onSelectPractice(area.id)}
                      className={cn(
                        'border-l-2 px-4 py-3.5 text-left transition-colors',
                        isActive
                          ? 'border-[#174E3E] bg-[#F2F4F3] text-[#131B23]'
                          : 'border-[#DCE1DF] bg-transparent text-[#52606D] hover:border-[#52606D] hover:bg-[#F2F4F3]/50 hover:text-[#131B23]'
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-lg font-semibold leading-snug">
                          {area.title}
                        </span>
                        <span className="shrink-0 text-xs text-[#52606D]">
                          {count} ст.
                        </span>
                      </div>
                      <div className="mt-1 text-xs leading-relaxed text-[#52606D]">
                        {area.tagline}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right open editorial brief */}
          <div className="min-w-0 lg:col-span-8 lg:border-l lg:border-[#DCE1DF] lg:pl-10">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeArea.id}
                initial={{ opacity: 0.75 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.75 }}
                transition={{ duration: 0.14 }}
              >
                <p className="text-sm font-medium text-[#174E3E]">{activeArea.legalFocus}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#131B23] sm:text-4xl">
                  {activeArea.title}
                </h3>
                <p className="mt-4 max-w-[65ch] text-base leading-[1.7] text-[#33414F]">
                  {activeArea.summary}
                </p>

                <div className="mt-8 grid gap-8 border-t border-[#DCE1DF] pt-8 md:grid-cols-12">
                  {/* Included services */}
                  <div className="md:col-span-7">
                    <h4 className="text-sm font-semibold text-[#131B23]">
                      Что входит в правовую помощь
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {activeArea.services.map((service) => (
                        <li
                          key={service}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#2C3744]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#174E3E]" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Urgent cases box */}
                  <div className="md:col-span-5">
                    <div className="rounded-md border border-[#9A3412]/25 bg-[#FDF5F2] p-5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#9A3412]">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>Когда обращаться немедленно</span>
                      </div>
                      <ul className="mt-3 space-y-2.5">
                        {activeArea.urgentSituations.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#432316]"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9A3412]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Hashtags for this direction */}
                <div className="mt-8 border-t border-[#DCE1DF] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#131B23]">
                      Теги направления для соцсетей
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyTags(activeArea)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE1DF] bg-white px-3 py-1.5 text-xs font-medium text-[#131B23] transition-colors hover:border-[#174E3E] hover:text-[#174E3E]"
                    >
                      {copiedId === activeArea.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#174E3E]" />
                          <span>Теги скопированы</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Скопировать теги</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeArea.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F2F4F3] px-2.5 py-1 text-xs font-medium text-[#2C3744]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Articles matching this direction */}
                <div className="mt-8 border-t border-[#DCE1DF] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-[#131B23]">
                        Статьи по теме «{activeArea.shortTitle}»
                      </h4>
                      <p className="mt-0.5 text-xs text-[#52606D]">
                        Разборы практики и памятки доверителям по этому направлению
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCreateArticle(activeArea.id)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#174E3E] bg-white px-3 py-1.5 text-xs font-medium text-[#174E3E] transition-colors hover:bg-[#174E3E] hover:text-[#FBFBF9]"
                    >
                      <PenSquare className="h-3.5 w-3.5" />
                      <span>Написать статью по теме</span>
                    </button>
                  </div>

                  {directionArticles.length === 0 ? (
                    <p className="mt-4 text-sm text-[#52606D]">
                      По этому направлению ещё нет опубликованных статей. Нажмите «Написать статью по теме», чтобы добавить первую публикацию.
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-[#DCE1DF] rounded-md border border-[#DCE1DF] bg-[#F2F4F3]/45">
                      {directionArticles.map((article) => (
                        <div
                          key={article.id}
                          className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => onOpenArticle(article)}
                              className="text-left font-display text-lg font-semibold leading-snug text-[#131B23] hover:text-[#174E3E]"
                            >
                              {article.title}
                            </button>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#52606D]">
                              {article.summary}
                            </p>
                            <div className="mt-1.5 flex items-center gap-3 text-[11px] text-[#52606D]">
                              <span>{article.publishedAt}</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {article.readMinutes} мин
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenArticle(article)}
                            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[#DCE1DF] bg-white px-3 py-2 text-xs font-medium text-[#131B23] transition-colors hover:border-[#174E3E] hover:text-[#174E3E] sm:self-center"
                          >
                            <BookOpen className="h-3.5 w-3.5 text-[#174E3E]" />
                            <span>Читать</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onConsultWithPractice(activeArea.id)}
                    className="rounded-md bg-[#174E3E] px-5 py-3 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#103A2E]"
                  >
                    Обсудить дело по этому направлению
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
