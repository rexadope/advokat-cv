import { type FormEvent, useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { LAWYER_CONFIG } from '@/data/lawyerConfig';
import { PRACTICE_AREAS, type PracticeId } from '@/data/practiceAreas';
import { SectionHeading } from './ui/SectionHeading';
import { SocialPlatformIcon } from './ui/SocialIcons';

interface ConsultationFormProps {
  selectedPractice: PracticeId;
}

interface SavedDraft {
  id: string;
  createdAt: string;
  name: string;
  contact: string;
  practiceTitle: string;
  urgency: string;
  preferredChannel: string;
  message: string;
}

const STORAGE_KEY = 'naumov_advokat_consultation_drafts';

export function ConsultationForm({ selectedPractice }: ConsultationFormProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [practiceId, setPracticeId] = useState<PracticeId>(selectedPractice);
  const [urgency, setUrgency] = useState<'standard' | 'urgent'>('standard');
  const [preferredChannel, setPreferredChannel] = useState<'telegram' | 'whatsapp' | 'phone' | 'email'>('telegram');
  const [details, setDetails] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submittedDraft, setSubmittedDraft] = useState<SavedDraft | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    setPracticeId(selectedPractice);
  }, [selectedPractice]);

  const practiceTitle =
    PRACTICE_AREAS.find((p) => p.id === practiceId)?.title ?? PRACTICE_AREAS[0].title;

  const formatInquiryText = (draft: SavedDraft) =>
    [
      'Обращение к адвокату Наумову М. М.',
      `Направление: ${draft.practiceTitle}`,
      `Срочность: ${draft.urgency}`,
      `Имя: ${draft.name}`,
      `Контакт: ${draft.contact}`,
      `Канал ответа: ${draft.preferredChannel}`,
      draft.message ? `Суть вопроса: ${draft.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !contact.trim()) {
      setError('Укажите ваше имя и номер телефона или никнейм в мессенджере.');
      return;
    }
    if (!agreed) {
      setError('Отметьте согласие на обработку сведений для обратной связи.');
      return;
    }

    const draft: SavedDraft = {
      id: `${Date.now()}`,
      createdAt: new Date().toLocaleString('ru-RU'),
      name: name.trim(),
      contact: contact.trim(),
      practiceTitle,
      urgency:
        urgency === 'urgent'
          ? 'Срочная ситуация (задержание, обыск, ВВК, арест)'
          : 'Плановая консультация',
      preferredChannel:
        preferredChannel === 'telegram'
          ? 'Telegram'
          : preferredChannel === 'whatsapp'
            ? 'WhatsApp'
            : preferredChannel === 'phone'
              ? 'Телефонный звонок'
              : 'Email',
      message: details.trim(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: SavedDraft[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([draft, ...existing].slice(0, 10)));
    } catch {
      // Игнорируем ошибку квоты хранилища
    }

    setSubmittedDraft(draft);
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(formatInquiryText(submittedDraft));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Буфер обмена недоступен
    }
  };

  const encodedMessage = submittedDraft
    ? encodeURIComponent(formatInquiryText(submittedDraft))
    : '';

  const whatsappDirectSend = `https://wa.me/${LAWYER_CONFIG.whatsappPhoneRaw}?text=${encodedMessage}`;

  return (
    <section id="consultation" className="border-b border-white/12 bg-[#FBFBF9]/[0.88] py-20 backdrop-blur-[3px] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Omsk chamber coordinates */}
          <div className="lg:col-span-5">
            <SectionHeading
              topic="Запись на приём"
              title="Оценить риски и выработать позицию"
              description="Свяжитесь по телефону, напишите на почту или заполните форму — с первого обращения действует режим адвокатской тайны."
            />

            <dl className="mt-8 divide-y divide-[#DCE1DF] border-t border-b border-[#DCE1DF]">
              <div className="flex items-start gap-3.5 py-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#174E3E]" />
                <div>
                  <dt className="text-xs font-medium text-[#52606D]">Телефон и экстренный выезд</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:+${LAWYER_CONFIG.phoneRaw}`}
                      className="text-lg font-semibold tabular-nums text-[#131B23] hover:text-[#174E3E]"
                    >
                      {LAWYER_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#52606D]">{LAWYER_CONFIG.schedule}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#174E3E]" />
                <div>
                  <dt className="text-xs font-medium text-[#52606D]">Электронная почта</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${LAWYER_CONFIG.email}`}
                      className="text-base font-medium text-[#131B23] hover:text-[#174E3E]"
                    >
                      {LAWYER_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#174E3E]" />
                <div>
                  <dt className="text-xs font-medium text-[#52606D]">Кабинет и география</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#131B23]">
                    {LAWYER_CONFIG.officeAddress}
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#52606D]">{LAWYER_CONFIG.regionCoverage}</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right intake form */}
          <div className="min-w-0 lg:col-span-7">
            <div className="min-w-0 rounded-lg border border-[#DCE1DF] bg-white p-4 sm:p-8">
              {submittedDraft ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3 rounded-md border border-[#174E3E]/30 bg-[#174E3E]/5 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#174E3E]" />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#131B23]">
                        Обращение сформировано
                      </h3>
                      <p className="mt-1 text-sm text-[#52606D]">
                        Черновик сохранён локально в этом браузере. Отправьте готовый текст
                        адвокату удобным способом:
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-md border border-[#DCE1DF] bg-[#FBFBF9] p-4 font-sans text-xs leading-relaxed text-[#131B23] sm:text-sm">
                    {formatInquiryText(submittedDraft)}
                  </pre>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <a
                      href={`https://t.me/${LAWYER_CONFIG.telegramUsername}?text=${encodedMessage}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#174E3E] px-4 py-3 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#103A2E]"
                    >
                      <SocialPlatformIcon platform="telegram" className="h-4 w-4" />
                      <span>Отправить в Telegram (@{LAWYER_CONFIG.telegramUsername})</span>
                    </a>
                    <a
                      href={whatsappDirectSend}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#174E3E] bg-white px-4 py-3 text-sm font-medium text-[#174E3E] transition-colors hover:bg-[#F2F4F3]"
                    >
                      <SocialPlatformIcon platform="whatsapp" className="h-4 w-4" />
                      <span>Отправить в WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${LAWYER_CONFIG.email}?subject=${encodeURIComponent(
                        `Консультация: ${submittedDraft.practiceTitle}`
                      )}&body=${encodedMessage}`}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] px-4 py-3 text-sm font-medium text-[#131B23] hover:border-[#174E3E]"
                    >
                      <Mail className="h-4 w-4 text-[#174E3E]" />
                      <span>Отправить по почте</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#DCE1DF] bg-[#FBFBF9] px-4 py-3 text-sm font-medium text-[#131B23] hover:border-[#174E3E]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4 text-[#174E3E]" />
                          <span>Текст скопирован</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Скопировать текст</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedDraft(null)}
                    className="text-xs font-medium text-[#174E3E] underline-offset-4 hover:underline"
                  >
                    Заполнить новое обращение
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-name" className="block text-sm font-medium text-[#131B23]">
                        Ваше имя
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Например, Алексей"
                        className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-[#FBFBF9] px-3.5 py-2.5 text-sm text-[#131B23] placeholder:text-[#8A96A3] focus:border-[#174E3E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="client-contact" className="block text-sm font-medium text-[#131B23]">
                        Телефон или @username
                      </label>
                      <input
                        id="client-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+7 (___) ___-__-__ или @nik"
                        className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-[#FBFBF9] px-3.5 py-2.5 text-sm text-[#131B23] placeholder:text-[#8A96A3] focus:border-[#174E3E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="practice-select" className="block text-sm font-medium text-[#131B23]">
                        Направление права
                      </label>
                      <select
                        id="practice-select"
                        value={practiceId}
                        onChange={(e) => setPracticeId(e.target.value as PracticeId)}
                        className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-[#FBFBF9] px-3.5 py-2.5 text-sm text-[#131B23] focus:border-[#174E3E] focus:outline-none"
                      >
                        {PRACTICE_AREAS.map((area) => (
                          <option key={area.id} value={area.id}>
                            {area.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="urgency-select" className="block text-sm font-medium text-[#131B23]">
                        Срочность вопроса
                      </label>
                      <select
                        id="urgency-select"
                        value={urgency}
                        onChange={(e) => setUrgency(e.target.value as 'standard' | 'urgent')}
                        className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-[#FBFBF9] px-3.5 py-2.5 text-sm text-[#131B23] focus:border-[#174E3E] focus:outline-none"
                      >
                        <option value="standard">Плановая консультация</option>
                        <option value="urgent">Срочно (обыск, задержание, ВВК, арест)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#131B23]">
                      Удобный способ ответа
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {(
                        [
                          { id: 'telegram', label: 'Telegram' },
                          { id: 'whatsapp', label: 'WhatsApp' },
                          { id: 'phone', label: 'Звонок' },
                          { id: 'email', label: 'Email' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPreferredChannel(opt.id)}
                          className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                            preferredChannel === opt.id
                              ? 'border-[#174E3E] bg-[#174E3E] text-[#FBFBF9]'
                              : 'border-[#DCE1DF] bg-[#FBFBF9] text-[#52606D] hover:text-[#131B23]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="case-details" className="block text-sm font-medium text-[#131B23]">
                      Краткое описание ситуации
                    </label>
                    <textarea
                      id="case-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Опишите суть вопроса, стадию дела или процессуальный срок..."
                      className="mt-1.5 w-full rounded-md border border-[#DCE1DF] bg-[#FBFBF9] px-3.5 py-2.5 text-sm text-[#131B23] placeholder:text-[#8A96A3] focus:border-[#174E3E] focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#52606D]">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#DCE1DF] accent-[#174E3E]"
                    />
                    <span>
                      Согласен на обработку указанных сведений для организации консультации по ФЗ №
                      152. Информация охраняется адвокатской тайной по ФЗ № 63.
                    </span>
                  </label>

                  {error && (
                    <div className="rounded-md border border-[#9A3412]/35 bg-[#FDF5F2] px-4 py-3 text-xs font-medium text-[#9A3412]">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#174E3E] px-6 py-3.5 text-sm font-medium text-[#FBFBF9] transition-colors hover:bg-[#103A2E]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Сформировать обращение</span>
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-[#52606D]">
                    <ShieldCheck className="h-4 w-4 text-[#174E3E]" />
                    <span>Без спама и передачи сведений третьим лицам</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
