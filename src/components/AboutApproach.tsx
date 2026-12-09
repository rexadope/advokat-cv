import { SectionHeading } from './ui/SectionHeading';

const WORKFLOW_SEQUENCE = [
  {
    step: 1,
    title: 'Первичный разбор и адвокатская тайна',
    description:
      'Изучаем обстоятельства и фиксируем процессуальные сроки. Конфиденциальность действует с первого обращения на основании ст. 8 ФЗ № 63.',
  },
  {
    step: 2,
    title: 'Правовой аудит документов',
    description:
      'Проверяем материалы следствия, договоры, заключения ВВК, судебные акты или реестры требований на предмет нарушений и точек защиты.',
  },
  {
    step: 3,
    title: 'Выработка позиции и досудебные меры',
    description:
      'Готовим адвокатские запросы, ходатайства, претензии, обеспечительные меры и согласованную линию поведения на следствии или переговорах.',
  },
  {
    step: 4,
    title: 'Представительство и обжалование',
    description:
      'Защищаем доверителя в судах общей юрисдикции, военных и арбитражных судах Омска и других регионов, обжалуем решения и контролируем исполнение.',
  },
];

export function AboutApproach() {
  return (
    <section
      id="approach"
      className="border-b border-white/12 bg-[#11171D]/74 py-20 text-[#FBFBF9] backdrop-blur-sm sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            topic="Порядок ведения дела"
            title="Последовательная защита без шаблонных обещаний"
            description="Объём поручения, стратегия и условия вознаграждения закрепляются в соглашении об оказании юридической помощи до начала работы по делу."
          />
        </div>

        {/* True chronological sequence */}
        <ol className="mt-14 grid gap-10 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_SEQUENCE.map((item) => (
            <li key={item.step} className="relative">
              <div className="font-display text-3xl font-semibold tabular-nums text-[#8EC2AF]">
                {item.step}.
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#FBFBF9]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#CBD5DF]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
