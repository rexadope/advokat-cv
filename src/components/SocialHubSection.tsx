import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { LAWYER_CONFIG, type SocialPlatformId } from '@/data/lawyerConfig';
import { PRACTICE_AREAS, type PracticeId } from '@/data/practiceAreas';
import { GLOBAL_LAWYER_TAGS, SOCIAL_PLATFORM_PLAYBOOKS } from '@/data/socialKit';
import { cn } from '@/lib/utils';
import { SectionHeading } from './ui/SectionHeading';
import { SocialPlatformIcon } from './ui/SocialIcons';

export function SocialHubSection() {
  const [activeTab, setActiveTab] = useState<'playbooks' | 'tags'>('playbooks');
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatformId>('vk');
  const [selectedTagScope, setSelectedTagScope] = useState<PracticeId | 'all'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const channels = LAWYER_CONFIG.socialChannels;

  const activePlaybook =
    SOCIAL_PLATFORM_PLAYBOOKS.find((p) => p.id === selectedPlatform) ??
    SOCIAL_PLATFORM_PLAYBOOKS[0];

  const activeChannel =
    channels.find((c) => c.id === selectedPlatform) ?? channels[0];

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Буфер обмена недоступен
    }
  };

  const combinedTagsList =
    selectedTagScope === 'all'
      ? Array.from(
          new Set([
            ...GLOBAL_LAWYER_TAGS,
            ...PRACTICE_AREAS.flatMap((area) => area.tags.slice(0, 4)),
          ])
        )
      : Array.from(
          new Set([
            ...GLOBAL_LAWYER_TAGS.slice(0, 3),
            ...(PRACTICE_AREAS.find((a) => a.id === selectedTagScope)?.tags ?? []),
          ])
        );

  return (
    <section id="channels" className="border-b border-[#DCE1DF]/90 bg-[#FBFBF9]/[0.88] py-20 backdrop-blur-[3px] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            topic="Каналы на 6 площадках"
            title="Площадки адвоката, описания и теги"
            description="Все 6 каналов связи и публикаций (ВКонтакте, Telegram, WhatsApp, Instagram, MAX и Facebook) с готовыми описаниями, приветственными постами и тематическими тегами по 6 отраслям права."
          />

          <div
            role="tablist"
            aria-label="Разделы каналов и тегов"
            className="inline-flex flex-wrap gap-1 rounded-md border border-[#DCE1DF] bg-[#F2F4F3] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'playbooks'}
              onClick={() => setActiveTab('playbooks')}
              className={cn(
                'rounded px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm',
                activeTab === 'playbooks'
                  ? 'bg-[#174E3E] text-[#FBFBF9]'
                  : 'text-[#52606D] hover:text-[#131B23]'
              )}
            >
              Описания и посты
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tags'}
              onClick={() => setActiveTab('tags')}
              className={cn(
                'rounded px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm',
                activeTab === 'tags'
                  ? 'bg-[#174E3E] text-[#FBFBF9]'
                  : 'text-[#52606D] hover:text-[#131B23]'
              )}
            >
              Теги по практикам
            </button>
          </div>
        </div>

        {/* TAB 1: Platform Playbooks */}
        {activeTab === 'playbooks' && (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
              {SOCIAL_PLATFORM_PLAYBOOKS.map((playbook) => {
                const channel = channels.find((c) => c.id === playbook.id);
                const isSelected = playbook.id === activePlaybook.id;
                return (
                  <button
                    key={playbook.id}
                    type="button"
                    onClick={() => setSelectedPlatform(playbook.id)}
                    className={cn(
                      'flex items-center gap-3 rounded-md border p-3.5 text-left transition-colors',
                      isSelected
                        ? 'border-[#174E3E] bg-[#174E3E] text-[#FBFBF9]'
                        : 'border-[#DCE1DF] bg-white text-[#131B23] hover:bg-[#F2F4F3]'
                    )}
                  >
                    <SocialPlatformIcon
                      platform={playbook.id}
                      className={cn(
                        'h-4 w-4 shrink-0',
                        isSelected ? 'text-[#FBFBF9]' : 'text-[#174E3E]'
                      )}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold">{playbook.name}</div>
                      <div
                        className={cn(
                          'truncate text-xs',
                          isSelected ? 'text-[#D6E6E0]' : 'text-[#52606D]'
                        )}
                      >
                        {channel?.handle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="min-w-0 rounded-lg border border-[#DCE1DF] bg-white p-4 sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE1DF] pb-5">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold text-[#131B23] sm:text-3xl">
                    {activePlaybook.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#174E3E]">
                    {activePlaybook.channelType}
                  </p>
                  <p className="mt-1 text-xs text-[#52606D]">{activePlaybook.characterLimits}</p>
                </div>
                <a
                  href={activeChannel.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] px-3.5 py-2 text-xs font-medium text-[#131B23] transition-colors hover:border-[#174E3E] hover:text-[#174E3E]"
                >
                  <span className="truncate">Открыть {activePlaybook.name}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="min-w-0 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#52606D]">
                      Название канала
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('name', activePlaybook.recommendedName)}
                      className="text-xs font-medium text-[#174E3E] hover:underline"
                    >
                      {copiedKey === 'name' ? 'Скопировано' : 'Копировать'}
                    </button>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#131B23]">
                    {activePlaybook.recommendedName}
                  </p>
                </div>

                <div className="min-w-0 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] p-4">
                  <span className="text-xs font-medium text-[#52606D]">
                    Адрес канала
                  </span>
                  <p className="mt-1.5 truncate text-sm font-semibold text-[#174E3E]">
                    <a href={activeChannel.url} target="_blank" rel="noreferrer" className="hover:underline">
                      {activeChannel.url}
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#52606D]">
                    Готовое описание профиля
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('bio', activePlaybook.bioTemplate)}
                    className="inline-flex items-center gap-1 rounded border border-[#DCE1DF] bg-white px-2.5 py-1 text-xs font-medium text-[#131B23] hover:border-[#174E3E]"
                  >
                    {copiedKey === 'bio' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#174E3E]" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Копировать описание</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#2C3744]">
                  {activePlaybook.bioTemplate}
                </p>
              </div>

              <div className="mt-4 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#52606D]">
                    Теги для {activePlaybook.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('coreTags', activePlaybook.coreTags.join(' '))}
                    className="inline-flex items-center gap-1 rounded border border-[#DCE1DF] bg-white px-2.5 py-1 text-xs font-medium text-[#131B23] hover:border-[#174E3E]"
                  >
                    {copiedKey === 'coreTags' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#174E3E]" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Копировать теги</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activePlaybook.coreTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[#F2F4F3] px-2.5 py-1 text-xs font-medium text-[#2C3744]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#52606D]">
                    Закреплённый стартовый пост
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('post', activePlaybook.pinnedPostTemplate)}
                    className="inline-flex items-center gap-1 rounded border border-[#DCE1DF] bg-white px-2.5 py-1 text-xs font-medium text-[#131B23] hover:border-[#174E3E]"
                  >
                    {copiedKey === 'post' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#174E3E]" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Копировать пост</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#2C3744] sm:text-sm">
                  {activePlaybook.pinnedPostTemplate}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Tag Matrix */}
        {activeTab === 'tags' && (
          <div className="mt-10 rounded-lg border border-[#DCE1DF] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE1DF] pb-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#131B23]">
                  Подбор тегов по правовой направленности
                </h3>
                <p className="mt-1 text-sm text-[#52606D]">
                  Отфильтруйте теги под конкретную тему публикации или соберите общий набор.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText('matrix', combinedTagsList.join(' '))}
                className="inline-flex items-center gap-2 rounded-md bg-[#174E3E] px-4 py-2.5 text-xs font-medium text-[#FBFBF9] transition-colors hover:bg-[#103A2E] sm:text-sm"
              >
                {copiedKey === 'matrix' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Набор скопирован</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Скопировать подборку ({combinedTagsList.length})</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedTagScope('all')}
                className={cn(
                  'rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                  selectedTagScope === 'all'
                    ? 'border-[#174E3E] bg-[#174E3E] text-[#FBFBF9]'
                    : 'border-[#DCE1DF] bg-[#FBFBF9] text-[#52606D] hover:text-[#131B23]'
                )}
              >
                Все 6 направлений
              </button>
              {PRACTICE_AREAS.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedTagScope(area.id)}
                  className={cn(
                    'rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                    selectedTagScope === area.id
                      ? 'border-[#174E3E] bg-[#174E3E] text-[#FBFBF9]'
                      : 'border-[#DCE1DF] bg-[#FBFBF9] text-[#52606D] hover:text-[#131B23]'
                  )}
                >
                  {area.shortTitle}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] p-5">
              <div className="flex flex-wrap gap-2">
                {combinedTagsList.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => copyText(tag, tag)}
                    title="Нажмите, чтобы скопировать тег"
                    className="rounded border border-[#DCE1DF] bg-white px-3 py-1.5 text-xs font-medium text-[#131B23] transition-colors hover:border-[#174E3E] hover:text-[#174E3E] sm:text-sm"
                  >
                    {copiedKey === tag ? `${tag} ✓` : tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
