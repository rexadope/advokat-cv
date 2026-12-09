import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { INITIAL_ARTICLES, type LegalArticle } from '@/data/articlesData';
import { type PracticeId } from '@/data/practiceAreas';

const STORAGE_KEY = 'naumov_advokat_articles_v1';

export interface ArticleDraftInput {
  practiceId: PracticeId;
  title: string;
  summary: string;
  content: string;
  tags: string[];
}

export function estimateReadMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 160));
}

function formatTodayRu(): string {
  return new Date().toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

interface ArticlesContextValue {
  articles: LegalArticle[];
  addArticle: (input: ArticleDraftInput) => LegalArticle;
  updateArticle: (id: string, input: ArticleDraftInput) => void;
  deleteArticle: (id: string) => void;
  resetArticles: () => void;
  getArticlesByPractice: (practiceId: PracticeId) => LegalArticle[];
}

const ArticlesContext = createContext<ArticlesContextValue | null>(null);

export function ArticlesProvider({ children }: { children: ReactNode }) {
  const [articles, setArticles] = useState<LegalArticle[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return INITIAL_ARTICLES;
      const parsed = JSON.parse(saved) as LegalArticle[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_ARTICLES;
    } catch {
      return INITIAL_ARTICLES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    } catch {
      // Игнорируем ошибку хранилища
    }
  }, [articles]);

  const addArticle = (input: ArticleDraftInput): LegalArticle => {
    const cleanContent = input.content.trim();
    const created: LegalArticle = {
      id: `art-custom-${Date.now()}`,
      practiceId: input.practiceId,
      title: input.title.trim(),
      summary: input.summary.trim(),
      content: cleanContent,
      tags: input.tags,
      publishedAt: formatTodayRu(),
      readMinutes: estimateReadMinutes(cleanContent),
      isCustom: true,
    };
    setArticles((prev) => [created, ...prev]);
    return created;
  };

  const updateArticle = (id: string, input: ArticleDraftInput) => {
    const cleanContent = input.content.trim();
    setArticles((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              practiceId: input.practiceId,
              title: input.title.trim(),
              summary: input.summary.trim(),
              content: cleanContent,
              tags: input.tags,
              readMinutes: estimateReadMinutes(cleanContent),
            }
          : item
      )
    );
  };

  const deleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((item) => item.id !== id));
  };

  const resetArticles = () => {
    setArticles(INITIAL_ARTICLES);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Игнорируем ошибку
    }
  };

  const getArticlesByPractice = (practiceId: PracticeId) =>
    articles.filter((item) => item.practiceId === practiceId);

  return (
    <ArticlesContext.Provider
      value={{
        articles,
        addArticle,
        updateArticle,
        deleteArticle,
        resetArticles,
        getArticlesByPractice,
      }}
    >
      {children}
    </ArticlesContext.Provider>
  );
}

export function useArticles() {
  const ctx = useContext(ArticlesContext);
  if (!ctx) {
    throw new Error('useArticles должен использоваться внутри ArticlesProvider');
  }
  return ctx;
}
