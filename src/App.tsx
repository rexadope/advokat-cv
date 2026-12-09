import { useCallback, useState } from 'react';
import lawyerOfficeBg from './assets/lawyer-office-bg.jpg';
import { ArticlesProvider } from './context/ArticlesContext';
import { type LegalArticle } from './data/articlesData';
import { type PracticeId } from './data/practiceAreas';
import { AboutApproach } from './components/AboutApproach';
import { ArticleComposerModal, ArticleReaderModal } from './components/ArticleModals';
import { ArticlesSection } from './components/ArticlesSection';
import { ConsultationForm } from './components/ConsultationForm';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GavelIntro } from './components/GavelIntro';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PracticeSection } from './components/PracticeSection';
import { SocialHubSection } from './components/SocialHubSection';

export function App() {
  const [introRunId, setIntroRunId] = useState<number>(1);
  const [selectedPractice, setSelectedPractice] = useState<PracticeId>('criminal');

  const handleFinishIntro = useCallback(() => {
    setIntroRunId(0);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroRunId(Date.now());
  }, []);

  const [readingArticle, setReadingArticle] = useState<LegalArticle | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerPracticeId, setComposerPracticeId] = useState<PracticeId>('criminal');
  const [editingArticle, setEditingArticle] = useState<LegalArticle | null>(null);

  const handleConsultWithPractice = (id: PracticeId) => {
    setSelectedPractice(id);
    const el = document.getElementById('consultation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenCreateArticle = (practiceId: PracticeId) => {
    setEditingArticle(null);
    setComposerPracticeId(practiceId);
    setComposerOpen(true);
  };

  const handleEditArticle = (article: LegalArticle) => {
    setReadingArticle(null);
    setEditingArticle(article);
    setComposerPracticeId(article.practiceId);
    setComposerOpen(true);
  };

  const handleSelectPracticeInDirectory = (practiceId: PracticeId) => {
    setSelectedPractice(practiceId);
    const el = document.getElementById('practices');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ArticlesProvider>
      {introRunId > 0 && (
        <GavelIntro key={introRunId} onFinish={handleFinishIntro} />
      )}

      {/* Fixed studio portrait backdrop across the entire site */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#11171D]"
      >
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-35 blur-3xl"
          style={{ backgroundImage: `url(${lawyerOfficeBg})` }}
        />
        <div className="relative mx-auto h-full max-w-[1600px]">
          <img
            src={lawyerOfficeBg}
            alt=""
            className="h-full w-full object-cover object-[58%_22%] opacity-80 md:ml-auto md:w-[68%] md:object-[center_20%] md:opacity-92 lg:w-[54%] xl:w-[46%]"
          />
          <div className="absolute inset-y-0 right-0 hidden bg-gradient-to-r from-[#11171D] via-[#11171D]/30 via-25% to-[#11171D]/45 md:block md:w-[68%] lg:w-[54%] xl:w-[46%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#11171D]/55 via-transparent via-35% to-[#11171D]/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#11171D]/94 via-[#11171D]/68 to-transparent md:via-[#11171D]/45" />
        </div>
      </div>

      <div className="relative z-10 min-h-screen text-[#131B23]">
        <Navbar />
        <main>
          <Hero
            onSelectPractice={setSelectedPractice}
            onReplayIntro={handleReplayIntro}
          />
          <PracticeSection
            selectedPractice={selectedPractice}
            onSelectPractice={setSelectedPractice}
            onConsultWithPractice={handleConsultWithPractice}
            onOpenArticle={setReadingArticle}
            onCreateArticle={handleOpenCreateArticle}
          />
          <ArticlesSection
            onOpenArticle={setReadingArticle}
            onCreateArticle={handleOpenCreateArticle}
            onSelectPracticeInDirectory={handleSelectPracticeInDirectory}
          />
          <AboutApproach />
          <SocialHubSection />
          <FaqSection />
          <ConsultationForm selectedPractice={selectedPractice} />
        </main>
        <Footer onReplayIntro={handleReplayIntro} />
      </div>

      <ArticleReaderModal
        article={readingArticle}
        onClose={() => setReadingArticle(null)}
        onEdit={handleEditArticle}
        onConsult={handleConsultWithPractice}
      />

      <ArticleComposerModal
        open={composerOpen}
        initialPracticeId={composerPracticeId}
        editingArticle={editingArticle}
        onClose={() => {
          setComposerOpen(false);
          setEditingArticle(null);
        }}
        onPublished={(published) => {
          setComposerOpen(false);
          setEditingArticle(null);
          setSelectedPractice(published.practiceId);
          setReadingArticle(published);
        }}
      />
    </ArticlesProvider>
  );
}

export default App;
