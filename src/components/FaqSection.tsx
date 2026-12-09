import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/faqData';
import { cn } from '@/lib/utils';
import { SectionHeading } from './ui/SectionHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? 'urgency');

  return (
    <section
      id="faq"
      className="border-b border-[#DCE1DF]/90 bg-[#F2F4F3]/[0.86] py-20 backdrop-blur-[3px] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          topic="Вопросы и гарантии"
          title="Ответы до начала работы"
          description="Основные организационные и процессуальные условия перед первой консультацией."
        />

        <div className="mt-10 divide-y divide-[#DCE1DF] border-t border-b border-[#DCE1DF]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-[#174E3E]"
                >
                  <div>
                    <div className="text-xs font-medium text-[#174E3E]">
                      {item.category}
                    </div>
                    <div className="mt-1 font-display text-xl font-semibold text-[#131B23] sm:text-2xl">
                      {item.question}
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      'mt-2 h-5 w-5 shrink-0 text-[#52606D] transition-transform duration-200',
                      isOpen && 'rotate-180 text-[#174E3E]'
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[65ch] pb-6 text-sm leading-[1.7] text-[#52606D] sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
