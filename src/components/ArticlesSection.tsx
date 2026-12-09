import { useState } from 'react';
import { BookOpen, Check, Clock, Copy, PenSquare, RotateCcw } from 'lucide-react';
import { useArticles } from '@/context/ArticlesContext';
import { type LegalArticle } from '@/data/articlesData';
import { PRACTICE_AREAS, type PracticeId } from '@/data/practiceAreas';
import { cn } from '@/lib/utils';
import { SectionHeading } from './ui/SectionHeading';

interface ArticlesSectionProps {
  onOpenArticle: (article: LegalArticle) => void;
  onCreateArticle: (practiceId: PracticeId) => void;
  onSelectPracticeInDirectory: (practiceId: PracticeId) => void;
}

export function ArticlesSection({
  onOpenArticle,
  onCreateArticle,
  onSelectPracticeInDirectory,
}: ArticlesSectionProps) {
  const { articles, resetArticles } = useArticles();
  const [filterPractice, setFilterPractice] = useState<PracticeId | 'all'>('all');
  const [copiedJson, setCopiedJson] = useState(false);

  const visibleArticles =
    filterPractice === 'all'
      ? articles
      : articles.filter((item) => item.practiceId === filterPractice);

  const handleExportArticles = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(articles, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Буфер обмена недоступен
    }
  };

  return (
    <section id="articles" className="border-b border-[#DCE1DF]/90 bg-[#F2F4F3]/[0.86] py-20 backdrop-blur-[3px] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            topic="Правовые разборы и публикации"
            title="Статьи адвоката по направлениям практики"
            description="Практические памятки и разборы судебных ситуаций. Каждая статья привязана к соответствующему разделу «Направления» — вы можете читать материалы и публиковать новые."
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onCreateArticle(filterPractice === 'all' ? 'criminal' : filterPractice)
              }
              className="inline-flex items-center gap-2 rounded-md bg-[#174E3E] px-5 py-3 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#103A2E]"
            >
              <PenSquare className="h-4 w-4" />
              <span>Написать статью</span>
            </button>
          </div>
        </div>

        {/* Filter bar across all 6 directions */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterPractice('all')}
            className={cn(
              'rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm',
              filterPractice === 'all'
                ? 'border-[#174E3E] bg-[#174E3E] text-[#FBFBF9]'
                : 'border-[#DCE1DF] bg-white text-[#52606D] hover:text-[#131B23]'
            )}
          >
            Все направления ({articles.length})
          </button>
          {PRACTICE_AREAS.map((area) => {
            const count = articles.filter((a) => a.practiceId === area.id).length;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setFilterPractice(area.id)}
                className={cn(
                  'rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                  filterPractice === area.id
                    ? 'border-[#174E3E] bg-[#174E3E] text-[#FBFBF9]'
                    : 'border-[#DCE1DF] bg-white text-[#52606D] hover:text-[#131B23]'
                )}
              >
                {area.shortTitle} ({count})
              </button>
            );
          })}
        </div>

        {/* Hairline editorial list of articles */}
        {visibleArticles.length === 0 ? (
          <div className="mt-8 rounded-md border border-[#DCE1DF] bg-white p-8 text-center">
            <p className="text-sm text-[#52606D]">
              В этом направлении пока нет публикаций.
            </p>
            <button
              type="button"
              onClick={() =>
                onCreateArticle(filterPractice === 'all' ? 'criminal' : filterPractice)
              }
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#174E3E] px-4 py-2 text-sm font-medium text-[#FBFBF9] hover:bg-[#103A2E]"
            >
              <PenSquare className="h-4 w-4" />
              <span>Написать первую статью</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 divide-y divide-[#C8D0CD] border-t border-b border-[#C8D0CD]">
            {visibleArticles.map((article) => {
              const area = PRACTICE_AREAS.find((p) => p.id === article.practiceId);
              return (
                <article
                  key={article.id}
                  className="grid gap-4 py-6 lg:grid-cols-12 lg:items-start lg:gap-8"
                >
                  <div className="lg:col-span-3">
                    <button
                      type="button"
                      onClick={() => onSelectPracticeInDirectory(article.practiceId)}
                      className="text-left text-xs font-semibold text-[#174E3E] underline-offset-4 hover:underline"
                    >
                      {area?.shortTitle ?? 'Практика'}
                    </button>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-[#52606D]">
                      <span>{article.publishedAt}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readMinutes} мин
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#131B23] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="text-left transition-colors hover:text-[#174E3E]"
                      >
                        {article.title}
                      </button>
                    </h3>
                    <p className="mt-2 max-w-[65ch] text-sm leading-[1.65] text-[#52606D]">
                      {article.summary}
                    </p>
                    {article.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {article.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-white px-2 py-0.5 text-xs text-[#2C3744]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center lg:col-span-3 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="inline-flex items-center gap-2 rounded-md border border-[#DCE1DF] bg-white px-4 py-2 text-xs font-medium text-[#131B23] transition-colors hover:border-[#174E3E] hover:text-[#174E3E] sm:text-sm"
                    >
                      <BookOpen className="h-4 w-4 text-[#174E3E]" />
                      <span>Читать статью</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#52606D]">
          <span>
            Статьи сохраняются в памяти этого браузера и сразу отображаются в разделе «Направления».
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleExportArticles}
              className="inline-flex items-center gap-1.5 font-medium text-[#131B23] hover:text-[#174E3E]"
            >
              {copiedJson ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#174E3E]" />
                  <span>JSON статей скопирован</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Экспортировать статьи (JSON)</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={resetArticles}
              className="inline-flex items-center gap-1.5 hover:text-[#131B23]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Восстановить исходные статьи</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
