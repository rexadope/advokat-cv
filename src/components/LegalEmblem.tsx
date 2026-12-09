export function LegalEmblem({
  className = 'h-16 w-16',
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const strokeMain = tone === 'dark' ? '#E4ECE8' : '#174E3E';
  const strokeSub = tone === 'dark' ? '#6CA693' : '#52606D';
  const fillShield = tone === 'dark' ? '#1A242F' : '#F2F4F3';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Печать адвокатского кабинета Наумова Михаила Михайловича"
    >
      <circle cx="60" cy="60" r="54" stroke={strokeMain} strokeWidth="1.25" strokeOpacity="0.45" />
      <circle
        cx="60"
        cy="60"
        r="47"
        stroke={strokeSub}
        strokeWidth="0.75"
        strokeDasharray="3 3"
        strokeOpacity="0.6"
      />
      <path
        d="M60 20L90 31V58C90 78 77 94 60 102C43 94 30 78 30 58V31L60 20Z"
        fill={fillShield}
        stroke={strokeMain}
        strokeWidth="1.35"
      />
      <path d="M60 33V76" stroke={strokeMain} strokeWidth="1.35" strokeLinecap="round" />
      <path d="M41 44H79" stroke={strokeMain} strokeWidth="1.35" strokeLinecap="round" />
      <path d="M51 76H69" stroke={strokeMain} strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M41 44L35 59C35 62.3 37.7 65 41 65C44.3 65 47 62.3 47 59L41 44Z"
        stroke={strokeSub}
        strokeWidth="1.15"
      />
      <path
        d="M79 44L73 59C73 62.3 75.7 65 79 65C82.3 65 85 62.3 85 59L79 44Z"
        stroke={strokeSub}
        strokeWidth="1.15"
      />
      <text
        x="60"
        y="91"
        textAnchor="middle"
        fill={strokeMain}
        fontSize="10"
        fontWeight="600"
        letterSpacing="2"
        fontFamily="Source Serif 4, Georgia, serif"
      >
        НММ
      </text>
    </svg>
  );
}
