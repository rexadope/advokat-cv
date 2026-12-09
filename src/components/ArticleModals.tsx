import { type FormEvent, useEffect, useState } from 'react';
import { BookOpen, Clock, Pencil, Plus, Trash2, X } from 'lucide-react';
import { type ArticleDraftInput, estimateReadMinutes, useArticles } from '@/context/ArticlesContext';
import { type LegalArticle } from '@/data/articlesData';
import { PRACTICE_AREAS, type PracticeId } from '@/data/practiceAreas';

interface ArticleReaderModalProps {
  article: LegalArticle | null;
  onClose: () => void;
  onEdit: (article: LegalArticle) => void;
  onConsult: (practiceId: PracticeId) => void;
}

export function ArticleReaderModal({
  article,
  onClose,
  onEdit,
  onConsult,
}: ArticleReaderModalProps) {
  const { deleteArticle } = useArticles();

  if (!article) return null;

  const practice = PRACTICE_AREAS.find((p) => p.id === article.practiceId);
  const paragraphs = article.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const handleDelete = () => {
    deleteArticle(article.id);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#DCE1DF] bg-[#FBFBF9] p-6 text-[#131B23] sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть статью"
          className="sticky top-0 float-right rounded-md border border-[#DCE1DF] bg-white p-1.5 text-[#52606D] hover:text-[#131B23]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#174E3E]">
          <span>{practice?.title ?? 'Правовая публикация'}</span>
          <span className="text-[#8A96A3]">|</span>
          <span className="text-[#52606D]">{article.publishedAt}</span>
          <span className="text-[#8A96A3]">|</span>
          <span className="inline-flex items-center gap-1 text-[#52606D]">
            <Clock className="h-3.5 w-3.5" />
            {article.readMinutes} мин чтения
          </span>
        </div>

        <h2 className="mt-4 font-display text-2xl font-semibold leading-tight text-[#131B23] sm:text-3xl">
          {article.title}
        </h2>

        <p className="mt-4 border-l-2 border-[#174E3E] pl-4 text-base leading-relaxed text-[#52606D]">
          {article.summary}
        </p>

        <div className="mt-7 space-y-4 border-t border-[#DCE1DF] pt-6">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="max-w-[65ch] text-base leading-[1.75] text-[#1F2933]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {article.tags.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-1.5 border-t border-[#DCE1DF] pt-5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-[#F2F4F3] px-2.5 py-1 text-xs font-medium text-[#2C3744]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE1DF] pt-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onConsult(article.practiceId);
            }}
            className="rounded-md bg-[#174E3E] px-5 py-2.5 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#103A2E]"
          >
            Получить консультацию по теме
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(article)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE1DF] bg-white px-3.5 py-2 text-xs font-medium text-[#131B23] hover:border-[#174E3E] hover:text-[#174E3E]"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Редактировать</span>
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#9A3412]/30 bg-[#FDF5F2] px-3.5 py-2 text-xs font-medium text-[#9A3412] hover:bg-[#9A3412] hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Удалить</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ArticleComposerModalProps {
  open: boolean;
  initialPracticeId: PracticeId;
  editingArticle: LegalArticle | null;
  onClose: () => void;
  onPublished: (article: LegalArticle) => void;
}

export function ArticleComposerModal({
  open,
  initialPracticeId,
  editingArticle,
  onClose,
  onPublished,
}: ArticleComposerModalProps) {
  const { addArticle, updateArticle } = useArticles();

  const [practiceId, setPracticeId] = useState<PracticeId>(initialPracticeId);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (editingArticle) {
      setPracticeId(editingArticle.practiceId);
      setTitle(editingArticle.title);
      setSummary(editingArticle.summary);
      setContent(editingArticle.content);
      setTagsText(editingArticle.tags.join(' '));
    } else {
      setPracticeId(initialPracticeId);
      setTitle('');
      setSummary('');
      setContent('');
      const defaultTags =
        PRACTICE_AREAS.find((p) => p.id === initialPracticeId)?.tags.slice(0, 4) ?? [];
      setTagsText(defaultTags.join(' '));
    }
  }, [open, initialPracticeId, editingArticle]);

  if (!open) return null;

  const selectedArea = PRACTICE_AREAS.find((p) => p.id === practiceId) ?? PRACTICE_AREAS[0];

  const handlePracticeChange = (nextId: PracticeId) => {
    setPracticeId(nextId);
    if (!editingArticle) {
      const areaTags = PRACTICE_AREAS.find((p) => p.id === nextId)?.tags.slice(0, 4) ?? [];
      setTagsText(areaTags.join(' '));
    }
  };

  const toggleSuggestedTag = (tag: string) => {
    const current = tagsText
      .split(/[\s,]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    if (current.includes(tag)) {
      setTagsText(current.filter((t) => t !== tag).join(' '));
    } else {
      setTagsText([...current, tag].join(' '));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !content.trim()) {
      setError('Укажите заголовок и основной текст статьи.');
      return;
    }

    const parsedTags = Array.from(
      new Set(
        tagsText
          .split(/[\s,]+/)
          .map((t) => t.trim())
          .filter(Boolean)
          .map((t) => (t.startsWith('#') ? t : `#${t}`))
      )
    );

    const payload: ArticleDraftInput = {
      practiceId,
      title: title.trim(),
      summary:
        summary.trim() ||
        `${content.trim().split('\n')[0].slice(0, 160)}${content.trim().length > 160 ? '...' : ''}`,
      content: content.trim(),
      tags: parsedTags,
    };

    if (editingArticle) {
      updateArticle(editingArticle.id, payload);
      onPublished({
        ...editingArticle,
        ...payload,
        readMinutes: estimateReadMinutes(payload.content),
      });
    } else {
      const created = addArticle(payload);
      onPublished(created);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={editingArticle ? 'Редактирование статьи' : 'Написать новую статью'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#DCE1DF] bg-[#FBFBF9] p-6 text-[#131B23] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть редактор"
          className="absolute top-5 right-5 rounded-md border border-[#DCE1DF] bg-white p-1.5 text-[#52606D] hover:text-[#131B23]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-sm font-medium text-[#174E3E]">
          <BookOpen className="h-4 w-4" />
          <span>Редактор публикаций адвоката</span>
        </div>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#131B23] sm:text-3xl">
          {editingArticle ? 'Редактировать статью' : 'Написать статью по направлению'}
        </h2>
        <p className="mt-1 text-sm text-[#52606D]">
          Статья сразу появится в разделе «Направления» для выбранной темы и в общем каталоге статей.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="article-practice" className="block text-sm font-medium text-[#131B23]">
              Тема из вкладки «Направления»
            </label>
            <select
              id="article-practice"
              value={practiceId}
              onChange={(e) => handlePracticeChange(e.target.value as PracticeId)}
              className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-white px-3.5 py-2.5 text-sm text-[#131B23] focus:border-[#174E3E] focus:outline-none"
            >
              {PRACTICE_AREAS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="article-title" className="block text-sm font-medium text-[#131B23]">
              Заголовок статьи
            </label>
            <input
              id="article-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например: Как оспорить решение призывной комиссии в Омске"
              className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-white px-3.5 py-2.5 text-sm text-[#131B23] placeholder:text-[#8A96A3] focus:border-[#174E3E] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="article-summary" className="block text-sm font-medium text-[#131B23]">
              Краткий анонс (1–2 предложения)
            </label>
            <input
              id="article-summary"
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="О чём эта статья и какую проблему помогает решить"
              className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-white px-3.5 py-2.5 text-sm text-[#131B23] placeholder:text-[#8A96A3] focus:border-[#174E3E] focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="article-content" className="block text-sm font-medium text-[#131B23]">
                Текст статьи (разделяйте абзацы пустой строкой)
              </label>
              <span className="text-xs text-[#52606D]">
                ~{estimateReadMinutes(content)} мин чтения
              </span>
            </div>
            <textarea
              id="article-content"
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Изложите правовую позицию, порядок действий, ссылки на нормы закона и рекомендации..."
              className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-white px-3.5 py-3 text-sm leading-relaxed text-[#131B23] placeholder:text-[#8A96A3] focus:border-[#174E3E] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="article-tags" className="block text-sm font-medium text-[#131B23]">
              Теги публикации
            </label>
            <input
              id="article-tags"
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="#уголовноеправо #адвокатОмск"
              className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-white px-3.5 py-2 text-sm text-[#131B23] focus:border-[#174E3E] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {selectedArea.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleSuggestedTag(tag)}
                  className="inline-flex items-center gap-1 rounded bg-[#F2F4F3] px-2 py-1 text-xs text-[#2C3744] hover:bg-[#174E3E] hover:text-[#FBFBF9]"
                >
                  <Plus className="h-3 w-3" />
                  <span>{tag}</span>
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="rounded-md border border-[#9A3412]/35 bg-[#FDF5F2] px-4 py-3 text-xs font-medium text-[#9A3412]">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#DCE1DF] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#DCE1DF] bg-white px-4 py-2.5 text-sm font-medium text-[#52606D] hover:text-[#131B23]"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#174E3E] px-5 py-2.5 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#103A2E]"
            >
              {editingArticle ? 'Сохранить изменения' : 'Опубликовать статью'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
