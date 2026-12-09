import { useEffect, useRef, useState } from 'react';
import { LAWYER_CONFIG } from '@/data/lawyerConfig';

interface GavelIntroProps {
  onFinish: () => void;
}

interface ConfettiSpec {
  id: number;
  x0: number;
  y0: number;
  vx: number;
  vy: number;
  gravity: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  spinSpeed: number;
  flipSpeed: number;
  width: number;
  height: number;
  color: string;
  kind: 'ribbon' | 'diamond' | 'arc';
}

// 24 элемента конфетти + осколков цепи с детерминированной физикой полёта
const CONFETTI_PIECES: ConfettiSpec[] = [
  // Металлические обломки звеньев цепи
  { id: 0, x0: 130, y0: 189, vx: -78, vy: -190, gravity: 320, swayAmp: 5, swayFreq: 6, phase: 0.2, spinSpeed: -420, flipSpeed: 6, width: 10, height: 4, color: '#E2E9EE', kind: 'arc' },
  { id: 1, x0: 146, y0: 189, vx: 82, vy: -195, gravity: 320, swayAmp: 5, swayFreq: 6.5, phase: 1.1, spinSpeed: 440, flipSpeed: 6.5, width: 10, height: 4, color: '#C5D0D8', kind: 'arc' },
  { id: 2, x0: 135, y0: 188, vx: -42, vy: -225, gravity: 310, swayAmp: 7, swayFreq: 5.5, phase: 2.0, spinSpeed: -380, flipSpeed: 7, width: 8, height: 3.5, color: '#9FB0BE', kind: 'arc' },
  { id: 3, x0: 141, y0: 188, vx: 45, vy: -230, gravity: 310, swayAmp: 7, swayFreq: 5.8, phase: 0.7, spinSpeed: 390, flipSpeed: 7.2, width: 8, height: 3.5, color: '#DCE4EA', kind: 'arc' },

  // Ленты и ромбы конфетти (золото, малахит, светлая сталь)
  { id: 4, x0: 138, y0: 188, vx: -115, vy: -245, gravity: 245, swayAmp: 12, swayFreq: 7.2, phase: 0.3, spinSpeed: -520, flipSpeed: 9, width: 7, height: 3.4, color: '#DFC07C', kind: 'ribbon' },
  { id: 5, x0: 138, y0: 188, vx: 118, vy: -240, gravity: 245, swayAmp: 12, swayFreq: 7.5, phase: 1.4, spinSpeed: 510, flipSpeed: 8.8, width: 7, height: 3.4, color: '#8EC2AF', kind: 'ribbon' },
  { id: 6, x0: 136, y0: 187, vx: -88, vy: -270, gravity: 235, swayAmp: 14, swayFreq: 6.8, phase: 2.3, spinSpeed: -460, flipSpeed: 10, width: 6, height: 3.2, color: '#FCD34D', kind: 'diamond' },
  { id: 7, x0: 140, y0: 187, vx: 90, vy: -265, gravity: 235, swayAmp: 14, swayFreq: 6.4, phase: 0.9, spinSpeed: 470, flipSpeed: 9.6, width: 6, height: 3.2, color: '#4FA88B', kind: 'diamond' },
  { id: 8, x0: 134, y0: 189, vx: -58, vy: -285, gravity: 225, swayAmp: 16, swayFreq: 8.0, phase: 1.8, spinSpeed: -560, flipSpeed: 11, width: 7.5, height: 3, color: '#FBFBF9', kind: 'ribbon' },
  { id: 9, x0: 142, y0: 189, vx: 60, vy: -280, gravity: 225, swayAmp: 16, swayFreq: 7.9, phase: 2.9, spinSpeed: 540, flipSpeed: 10.5, width: 7.5, height: 3, color: '#DFC07C', kind: 'ribbon' },
  { id: 10, x0: 138, y0: 187, vx: -18, vy: -295, gravity: 220, swayAmp: 15, swayFreq: 8.5, phase: 0.5, spinSpeed: -610, flipSpeed: 12, width: 6.5, height: 3.2, color: '#8EC2AF', kind: 'ribbon' },
  { id: 11, x0: 138, y0: 187, vx: 22, vy: -290, gravity: 220, swayAmp: 15, swayFreq: 8.2, phase: 2.1, spinSpeed: 590, flipSpeed: 11.4, width: 6.5, height: 3.2, color: '#FCD34D', kind: 'diamond' },

  { id: 12, x0: 132, y0: 189, vx: -135, vy: -205, gravity: 240, swayAmp: 13, swayFreq: 7.0, phase: 1.2, spinSpeed: -490, flipSpeed: 9.2, width: 6, height: 3, color: '#8EC2AF', kind: 'ribbon' },
  { id: 13, x0: 144, y0: 189, vx: 138, vy: -200, gravity: 240, swayAmp: 13, swayFreq: 7.3, phase: 2.6, spinSpeed: 480, flipSpeed: 8.6, width: 6, height: 3, color: '#DFC07C', kind: 'ribbon' },
  { id: 14, x0: 135, y0: 188, vx: -72, vy: -240, gravity: 230, swayAmp: 14, swayFreq: 6.6, phase: 0.4, spinSpeed: -430, flipSpeed: 9.8, width: 5.5, height: 3.2, color: '#E2E9EE', kind: 'diamond' },
  { id: 15, x0: 141, y0: 188, vx: 74, vy: -242, gravity: 230, swayAmp: 14, swayFreq: 6.9, phase: 1.9, spinSpeed: 440, flipSpeed: 9.4, width: 5.5, height: 3.2, color: '#FBFBF9', kind: 'diamond' },
  { id: 16, x0: 138, y0: 188, vx: -32, vy: -255, gravity: 215, swayAmp: 18, swayFreq: 7.7, phase: 3.0, spinSpeed: -550, flipSpeed: 10.2, width: 7, height: 3.2, color: '#4FA88B', kind: 'ribbon' },
  { id: 17, x0: 138, y0: 188, vx: 34, vy: -258, gravity: 215, swayAmp: 18, swayFreq: 7.4, phase: 0.8, spinSpeed: 560, flipSpeed: 10.8, width: 7, height: 3.2, color: '#FCD34D', kind: 'ribbon' },

  { id: 18, x0: 129, y0: 190, vx: -98, vy: -175, gravity: 235, swayAmp: 11, swayFreq: 6.2, phase: 1.5, spinSpeed: -410, flipSpeed: 8.4, width: 5.5, height: 3, color: '#DFC07C', kind: 'diamond' },
  { id: 19, x0: 147, y0: 190, vx: 102, vy: -178, gravity: 235, swayAmp: 11, swayFreq: 6.5, phase: 2.7, spinSpeed: 420, flipSpeed: 8.9, width: 5.5, height: 3, color: '#8EC2AF', kind: 'diamond' },
  { id: 20, x0: 136, y0: 189, vx: -50, vy: -215, gravity: 210, swayAmp: 15, swayFreq: 8.1, phase: 0.1, spinSpeed: -510, flipSpeed: 9.7, width: 6.5, height: 3, color: '#E2E9EE', kind: 'ribbon' },
  { id: 21, x0: 140, y0: 189, vx: 52, vy: -218, gravity: 210, swayAmp: 15, swayFreq: 8.3, phase: 2.2, spinSpeed: 500, flipSpeed: 10.1, width: 6.5, height: 3, color: '#FCD34D', kind: 'ribbon' },
  { id: 22, x0: 138, y0: 188, vx: -10, vy: -235, gravity: 205, swayAmp: 17, swayFreq: 7.1, phase: 1.0, spinSpeed: -470, flipSpeed: 11.2, width: 6, height: 3, color: '#4FA88B', kind: 'diamond' },
  { id: 23, x0: 138, y0: 188, vx: 12, vy: -240, gravity: 205, swayAmp: 17, swayFreq: 7.6, phase: 2.4, spinSpeed: 490, flipSpeed: 11.6, width: 6, height: 3, color: '#FBFBF9', kind: 'ribbon' },
];

/**
 * Кривая упругого подпрыгивания (основной высокий прыжок + вторичный отскок о стол).
 */
function computeBounce(dtMs: number, peakPx: number, durationMs: number): number {
  if (dtMs < 0 || dtMs > durationMs) return 0;
  const u = dtMs / durationMs;
  if (u < 0.68) {
    return Math.sin((u / 0.68) * Math.PI) * peakPx;
  }
  return Math.sin(((u - 0.68) / 0.32) * Math.PI) * (peakPx * 0.3);
}

/**
 * Вступительная 60fps-анимация (requestAnimationFrame):
 * точёный судебный молоток 3 раза бьёт по лежащей цепи между стальными наручниками.
 * На каждом ударе наручники и цепь подпрыгивают с отскоком о стол,
 * а на 3-м ударе цепь распадается на обломки и 24 элемента конфетти.
 */
export function GavelIntro({ onFinish }: GavelIntroProps) {
  const [fadingOut, setFadingOut] = useState(false);

  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const gavelGroupRef = useRef<SVGGElement | null>(null);
  const leftCuffRef = useRef<SVGGElement | null>(null);
  const rightCuffRef = useRef<SVGGElement | null>(null);
  const leftShadowRef = useRef<SVGEllipseElement | null>(null);
  const rightShadowRef = useRef<SVGEllipseElement | null>(null);
  const intactChainSpanRef = useRef<SVGGElement | null>(null);
  const crackRef = useRef<SVGGElement | null>(null);
  const brokenLeftTipRef = useRef<SVGGElement | null>(null);
  const brokenRightTipRef = useRef<SVGGElement | null>(null);
  const confettiRefs = useRef<(SVGGElement | null)[]>([]);
  const ring1Ref = useRef<SVGEllipseElement | null>(null);
  const ring2Ref = useRef<SVGEllipseElement | null>(null);
  const sparkRef = useRef<SVGGElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let rafId = 0;
    let finished = false;
    const startTime = performance.now();

    // Общая длительность ~3.75 с при 60 fps (~225 кадров), чтобы конфетти успело эффектно осыпаться
    const TOTAL_MS = 3750;
    const BREAK_MS = 2100;
    const STRIKES = [
      { liftStart: 40, peak: 330, hit: 500, reboundEnd: 780, maxLiftDeg: 40 },
      { liftStart: 800, peak: 1110, hit: 1280, reboundEnd: 1580, maxLiftDeg: 46 },
      { liftStart: 1600, peak: 1920, hit: 2100, reboundEnd: 2480, maxLiftDeg: 52 },
    ];

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInQuart = (t: number) => t * t * t * t;

    const updateFrame = (now: number) => {
      const elapsed = now - startTime;

      let angleDeg = 0;
      let activeImpactTime = -1;

      for (let i = 0; i < STRIKES.length; i++) {
        const s = STRIKES[i];
        if (elapsed >= s.hit) {
          activeImpactTime = elapsed - s.hit;
        }
        if (elapsed >= s.liftStart && elapsed < s.peak) {
          const p = (elapsed - s.liftStart) / (s.peak - s.liftStart);
          angleDeg = s.maxLiftDeg * easeOutCubic(p);
        } else if (elapsed >= s.peak && elapsed < s.hit) {
          const p = (elapsed - s.peak) / (s.hit - s.peak);
          angleDeg = s.maxLiftDeg * (1 - easeInQuart(p));
        } else if (elapsed >= s.hit && elapsed < s.reboundEnd) {
          const p = (elapsed - s.hit) / (s.reboundEnd - s.hit);
          angleDeg = 8.5 * Math.sin(p * Math.PI) * (1 - p);
        }
      }

      // 1. Положение молотка (ось вращения справа: 296, 186)
      if (gavelGroupRef.current) {
        gavelGroupRef.current.setAttribute(
          'transform',
          `rotate(${angleDeg.toFixed(2)} 296 186)`
        );
      }

      // 2. Выразительные подпрыгивания браслетов при 1-м, 2-м и 3-м ударах
      const isBroken = elapsed >= BREAK_MS;
      const breakElapsed = Math.max(0, elapsed - BREAK_MS);
      const sepProgress = isBroken ? easeOutCubic(Math.min(1, breakElapsed / 680)) : 0;

      const bounce1 = computeBounce(elapsed - STRIKES[0].hit, 12, 360);
      const bounce2 = computeBounce(elapsed - STRIKES[1].hit, 17, 380);
      const bounce3 = computeBounce(elapsed - STRIKES[2].hit, 28, 660);
      const totalJumpY = bounce1 + bounce2 + bounce3;

      const preStress =
        elapsed >= STRIKES[1].hit && !isBroken
          ? 2.2
          : elapsed >= STRIKES[0].hit && !isBroken
            ? 0.8
            : 0;

      // Во время подпрыгивания браслеты немного разводит и покачивает в воздухе
      const hopSpread = (bounce1 + bounce2) * 0.25;
      const leftShiftX = -(preStress + hopSpread + sepProgress * 38);
      const rightShiftX = preStress + hopSpread + sepProgress * 38;
      const jumpRock = (bounce1 * 0.45 + bounce2 * 0.55) + sepProgress * 11;

      if (leftCuffRef.current) {
        leftCuffRef.current.setAttribute(
          'transform',
          `translate(${leftShiftX.toFixed(2)} ${(-totalJumpY).toFixed(2)}) rotate(${(-jumpRock).toFixed(2)} 80 186)`
        );
      }
      if (rightCuffRef.current) {
        rightCuffRef.current.setAttribute(
          'transform',
          `translate(${rightShiftX.toFixed(2)} ${(-totalJumpY).toFixed(2)}) rotate(${jumpRock.toFixed(2)} 196 186)`
        );
      }

      // Тени на столе сжимаются и светлеют пропорционально высоте прыжка
      const shadowScaleX = Math.max(0.58, 1 - totalJumpY / 58);
      const shadowOpacity = Math.max(0.22, 0.62 - totalJumpY / 60);
      if (leftShadowRef.current && rightShadowRef.current) {
        const leftCx = 81 + leftShiftX;
        const rightCx = 195 + rightShiftX;
        leftShadowRef.current.setAttribute('cx', leftCx.toFixed(1));
        leftShadowRef.current.setAttribute('rx', (27 * shadowScaleX).toFixed(1));
        leftShadowRef.current.setAttribute('fill-opacity', shadowOpacity.toFixed(2));

        rightShadowRef.current.setAttribute('cx', rightCx.toFixed(1));
        rightShadowRef.current.setAttribute('rx', (27 * shadowScaleX).toFixed(1));
        rightShadowRef.current.setAttribute('fill-opacity', shadowOpacity.toFixed(2));
      }

      // Центральные звенья цепи тоже подпрыгивают при 1-м и 2-м ударах, а на 3-м — распадаются!
      if (
        intactChainSpanRef.current &&
        crackRef.current &&
        brokenLeftTipRef.current &&
        brokenRightTipRef.current
      ) {
        if (!isBroken) {
          const chainJump = bounce1 * 0.85 + bounce2 * 0.85;
          intactChainSpanRef.current.setAttribute('opacity', '1');
          intactChainSpanRef.current.setAttribute(
            'transform',
            `translate(0 ${(-chainJump).toFixed(2)})`
          );
          brokenLeftTipRef.current.setAttribute('opacity', '0');
          brokenRightTipRef.current.setAttribute('opacity', '0');

          if (elapsed >= STRIKES[1].hit) {
            crackRef.current.setAttribute('opacity', '1');
            crackRef.current.setAttribute(
              'transform',
              `translate(0 ${(-chainJump).toFixed(2)})`
            );
          } else if (elapsed >= STRIKES[0].hit) {
            crackRef.current.setAttribute('opacity', '0.62');
            crackRef.current.setAttribute(
              'transform',
              `translate(0 ${(-chainJump).toFixed(2)})`
            );
          } else {
            crackRef.current.setAttribute('opacity', '0');
          }
        } else {
          intactChainSpanRef.current.setAttribute('opacity', '0');
          crackRef.current.setAttribute('opacity', '0');
          brokenLeftTipRef.current.setAttribute('opacity', '1');
          brokenRightTipRef.current.setAttribute('opacity', '1');
        }
      }

      // 3. Физика конфетти и обломков цепи (всплеск -> планирование -> вращение -> мягкое затухание)
      for (let i = 0; i < CONFETTI_PIECES.length; i++) {
        const el = confettiRefs.current[i];
        if (!el) continue;

        if (!isBroken) {
          el.setAttribute('opacity', '0');
          continue;
        }

        const c = CONFETTI_PIECES[i];
        const t = breakElapsed / 1000; // время в секундах после разрыва (0..1.65с)
        // Постепенное торможение горизонтального разлёта + лёгкое покачивание как у конфетти
        const drag = 1 - Math.exp(-t * 2.4);
        const x =
          c.x0 +
          (c.vx / 2.4) * drag +
          Math.sin(t * c.swayFreq + c.phase) * c.swayAmp * Math.min(1, t * 2);
        const y = c.y0 + c.vy * t + 0.5 * c.gravity * t * t;
        const rot = c.spinSpeed * t;
        // Псевдо-3D переворот ленты конфетти вокруг продольной оси
        const flipY = 0.25 + 0.75 * Math.abs(Math.cos(t * c.flipSpeed + c.phase));

        let op = 1;
        if (y > 224) {
          op = Math.max(0, 1 - (y - 224) / 22);
        }
        if (breakElapsed > 1250) {
          op = Math.min(op, Math.max(0, 1 - (breakElapsed - 1250) / 380));
        }

        el.setAttribute('opacity', op.toFixed(3));
        el.setAttribute(
          'transform',
          `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(1 ${flipY.toFixed(2)})`
        );
      }

      // 4. Ударные волны и искры на поверхности стола
      if (ring1Ref.current && ring2Ref.current && sparkRef.current) {
        if (activeImpactTime >= 0 && activeImpactTime < 560) {
          const rp = activeImpactTime / 560;
          const easeR = easeOutCubic(rp);
          const mult = isBroken ? 1.38 : 1;
          ring1Ref.current.setAttribute('rx', ((36 + easeR * 92) * mult).toFixed(1));
          ring1Ref.current.setAttribute('ry', ((6 + easeR * 15) * mult).toFixed(1));
          ring1Ref.current.setAttribute('opacity', Math.max(0, (1 - rp) * 0.82).toFixed(3));

          const rp2 = Math.max(0, (activeImpactTime - 50) / 500);
          const easeR2 = easeOutCubic(Math.min(1, rp2));
          ring2Ref.current.setAttribute('rx', ((24 + easeR2 * 66) * mult).toFixed(1));
          ring2Ref.current.setAttribute('ry', ((4.5 + easeR2 * 12) * mult).toFixed(1));
          ring2Ref.current.setAttribute(
            'opacity',
            (activeImpactTime > 50 ? Math.max(0, (1 - rp2) * 0.56) : 0).toFixed(3)
          );

          const sparkWindow = isBroken ? 340 : 220;
          const sparkOp =
            activeImpactTime < sparkWindow ? Math.max(0, 1 - activeImpactTime / sparkWindow) : 0;
          const sparkScale =
            0.85 + easeOutCubic(Math.min(1, activeImpactTime / sparkWindow)) * (isBroken ? 1.1 : 0.65);
          sparkRef.current.setAttribute('opacity', sparkOp.toFixed(3));
          sparkRef.current.setAttribute(
            'transform',
            `translate(138 189) scale(${sparkScale.toFixed(2)}) translate(-138 -189)`
          );
        } else {
          ring1Ref.current.setAttribute('opacity', '0');
          ring2Ref.current.setAttribute('opacity', '0');
          sparkRef.current.setAttribute('opacity', '0');
        }
      }

      if (elapsed < TOTAL_MS) {
        rafId = window.requestAnimationFrame(updateFrame);
      } else if (!finished) {
        finished = true;
        setFadingOut(true);
        closeTimerRef.current = window.setTimeout(() => onFinishRef.current(), 320);
      }
    };

    rafId = window.requestAnimationFrame(updateFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleSkip = () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    setFadingOut(true);
    closeTimerRef.current = window.setTimeout(() => onFinishRef.current(), 180);
  };

  return (
    <div
      role="dialog"
      aria-label="Вступительная заставка адвокатской практики"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#131B23] px-6 text-[#FBFBF9] transition-opacity duration-300 ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 rounded-md border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#D8E0E6] transition-colors hover:border-[#8EC2AF] hover:text-[#FBFBF9]"
      >
        Пропустить
      </button>

      <div className="w-full max-w-md text-center">
        <svg
          viewBox="0 0 360 250"
          className="mx-auto w-full max-w-[390px] select-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="gavelHeadWood" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#432010" />
              <stop offset="28%" stopColor="#854B2B" />
              <stop offset="52%" stopColor="#9C5D38" />
              <stop offset="82%" stopColor="#5E3019" />
              <stop offset="100%" stopColor="#381A0C" />
            </linearGradient>

            <linearGradient id="gavelHandleWood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A56943" />
              <stop offset="40%" stopColor="#7C4729" />
              <stop offset="100%" stopColor="#422110" />
            </linearGradient>

            <linearGradient id="brassRing" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8A6B29" />
              <stop offset="35%" stopColor="#E6C97D" />
              <stop offset="65%" stopColor="#C6A253" />
              <stop offset="100%" stopColor="#755920" />
            </linearGradient>

            <linearGradient id="steelBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EEF3F7" />
              <stop offset="35%" stopColor="#AEBECC" />
              <stop offset="70%" stopColor="#748696" />
              <stop offset="100%" stopColor="#465461" />
            </linearGradient>

            <linearGradient id="chainSteel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E6EDF2" />
              <stop offset="50%" stopColor="#9FB0BE" />
              <stop offset="100%" stopColor="#516170" />
            </linearGradient>
          </defs>

          {/* Судебный стол */}
          <rect x="14" y="196" width="332" height="14" rx="2.5" fill="#1C2834" />
          <line
            x1="12"
            y1="196"
            x2="348"
            y2="196"
            stroke="#6CA693"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />

          {/* Динамические контактные тени под наручниками на столе */}
          <ellipse ref={leftShadowRef} cx="81" cy="197" rx="27" ry="4" fill="#090D12" fillOpacity="0.62" />
          <ellipse ref={rightShadowRef} cx="195" cy="197" rx="27" ry="4" fill="#090D12" fillOpacity="0.62" />

          {/* Ударные волны по поверхности стола */}
          <ellipse
            ref={ring1Ref}
            cx="138"
            cy="195"
            rx="36"
            ry="6"
            fill="none"
            stroke="#8EC2AF"
            strokeWidth="1.8"
            opacity="0"
          />
          <ellipse
            ref={ring2Ref}
            cx="138"
            cy="195"
            rx="24"
            ry="4.5"
            fill="none"
            stroke="#DFC07C"
            strokeWidth="1.3"
            opacity="0"
          />

          {/* ЛЕВЫЙ НАРУЧНИК + ПЕРВОЕ КОЛЬЦО У ВЕРТЛЮГА */}
          <g ref={leftCuffRef}>
            <path
              d="M57 183C57 170 67 162 80 162C90 162 98 167 101 174"
              fill="none"
              stroke="url(#steelBody)"
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <path
              d="M57 183C57 170 67 162 80 162C90 162 98 167 101 174"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <path
              d="M57 184C57 192 67 195.5 80 195.5C90 195.5 97 193 101 188"
              fill="none"
              stroke="url(#steelBody)"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path
              d="M84 194.5L86 191.5M88 194L90 191M92 193L94 190"
              stroke="#35414C"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <circle cx="57" cy="183.5" r="4.2" fill="url(#steelBody)" stroke="#38444F" strokeWidth="1" />
            <circle cx="57" cy="183.5" r="1.4" fill="#2A343E" />

            <rect
              x="95"
              y="173"
              width="17"
              height="17"
              rx="3"
              fill="url(#steelBody)"
              stroke="#465461"
              strokeWidth="1"
            />
            <circle cx="102.5" cy="180.5" r="2.2" fill="#1C2630" />
            <rect x="101.7" y="180.5" width="1.6" height="4.2" rx="0.6" fill="#1C2630" />
            <circle cx="108" cy="177" r="1.1" fill="#2B3742" />

            <rect x="111" y="182" width="4.5" height="6" rx="1.5" fill="#7D8F9E" />
            <circle cx="116" cy="185.5" r="3.4" fill="none" stroke="url(#chainSteel)" strokeWidth="2.3" />

            <rect
              x="116"
              y="184"
              width="12"
              height="7.5"
              rx="3.75"
              transform="rotate(24 118 186)"
              fill="none"
              stroke="url(#chainSteel)"
              strokeWidth="2.8"
            />

            {/* Короткий обрывок звена на вертлюге после распада цепи */}
            <g ref={brokenLeftTipRef} opacity="0">
              <path
                d="M126 190C129 190.5 131 192 131.5 193.8"
                stroke="#D4DEE6"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </g>

          {/* ПРАВЫЙ НАРУЧНИК + ПЕРВОЕ КОЛЬЦО У ВЕРТЛЮГА */}
          <g ref={rightCuffRef}>
            <path
              d="M219 183C219 170 209 162 196 162C186 162 178 167 175 174"
              fill="none"
              stroke="url(#steelBody)"
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <path
              d="M219 183C219 170 209 162 196 162C186 162 178 167 175 174"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <path
              d="M219 184C219 192 209 195.5 196 195.5C186 195.5 179 193 175 188"
              fill="none"
              stroke="url(#steelBody)"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path
              d="M192 194.5L190 191.5M188 194L186 191M184 193L182 190"
              stroke="#35414C"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <circle cx="219" cy="183.5" r="4.2" fill="url(#steelBody)" stroke="#38444F" strokeWidth="1" />
            <circle cx="219" cy="183.5" r="1.4" fill="#2A343E" />

            <rect
              x="164"
              y="173"
              width="17"
              height="17"
              rx="3"
              fill="url(#steelBody)"
              stroke="#465461"
              strokeWidth="1"
            />
            <circle cx="173.5" cy="180.5" r="2.2" fill="#1C2630" />
            <rect x="172.7" y="180.5" width="1.6" height="4.2" rx="0.6" fill="#1C2630" />
            <circle cx="168" cy="177" r="1.1" fill="#2B3742" />

            <rect x="160.5" y="182" width="4.5" height="6" rx="1.5" fill="#7D8F9E" />
            <circle cx="160" cy="185.5" r="3.4" fill="none" stroke="url(#chainSteel)" strokeWidth="2.3" />

            <rect
              x="148"
              y="184"
              width="12"
              height="7.5"
              rx="3.75"
              transform="rotate(-24 158 186)"
              fill="none"
              stroke="url(#chainSteel)"
              strokeWidth="2.8"
            />

            <g ref={brokenRightTipRef} opacity="0">
              <path
                d="M150 190C147 190.5 145 192 144.5 193.8"
                stroke="#D4DEE6"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </g>

          {/* ЦЕНТРАЛЬНЫЕ ЗВЕНЬЯ ЦЕПИ (подпрыгивают при 1-2 ударах и распадаются в конфетти на 3-м) */}
          <g ref={intactChainSpanRef}>
            <ellipse cx="138" cy="196" rx="19" ry="2.4" fill="#090D12" fillOpacity="0.52" />
            {/* Левое лежащее звено */}
            <ellipse
              cx="128"
              cy="192"
              rx="7.5"
              ry="3.6"
              fill="none"
              stroke="url(#chainSteel)"
              strokeWidth="2.9"
            />
            {/* Правое лежащее звено */}
            <ellipse
              cx="148"
              cy="192"
              rx="7.5"
              ry="3.6"
              fill="none"
              stroke="url(#chainSteel)"
              strokeWidth="2.9"
            />
            {/* Центральное звено под молотком */}
            <rect
              x="130"
              y="187.5"
              width="16"
              height="8"
              rx="4"
              fill="none"
              stroke="url(#chainSteel)"
              strokeWidth="3.1"
            />
          </g>

          {/* Трещина центрального звена */}
          <g ref={crackRef} opacity="0">
            <path
              d="M136 186L139 190.5L135.5 193L140 196.5"
              stroke="#FCD34D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Слой конфетти и разлетающихся обломков цепи */}
          <g>
            {CONFETTI_PIECES.map((piece, idx) => (
              <g
                key={piece.id}
                ref={(el) => {
                  confettiRefs.current[idx] = el;
                }}
                opacity="0"
              >
                {piece.kind === 'arc' && (
                  <path
                    d={`M${-piece.width / 2} 0 C${-piece.width / 4} ${-piece.height}, ${piece.width / 4} ${-piece.height}, ${piece.width / 2} 0`}
                    fill="none"
                    stroke={piece.color}
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                )}
                {piece.kind === 'ribbon' && (
                  <rect
                    x={-piece.width / 2}
                    y={-piece.height / 2}
                    width={piece.width}
                    height={piece.height}
                    rx="1"
                    fill={piece.color}
                  />
                )}
                {piece.kind === 'diamond' && (
                  <polygon
                    points={`0,${-piece.height} ${piece.width / 2},0 0,${piece.height} ${-piece.width / 2},0`}
                    fill={piece.color}
                  />
                )}
              </g>
            ))}
          </g>

          {/* Искры при контакте молотка со стальной цепью */}
          <g ref={sparkRef} opacity="0">
            <line x1="114" y1="184" x2="96" y2="170" stroke="#DFC07C" strokeWidth="2" strokeLinecap="round" />
            <line x1="162" y1="184" x2="180" y2="170" stroke="#DFC07C" strokeWidth="2" strokeLinecap="round" />
            <line x1="124" y1="175" x2="112" y2="158" stroke="#8EC2AF" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="152" y1="175" x2="164" y2="158" stroke="#8EC2AF" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="138" y1="171" x2="138" y2="154" stroke="#FCD34D" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* ТОЧЁНЫЙ СУДЕБНЫЙ МОЛОТОК */}
          <g ref={gavelGroupRef}>
            <g transform="translate(152 164) rotate(8.6)">
              <path
                d="M-4,-3.8 L64,-3.4 C82,-3.4 96,-5.8 118,-6.2 C129,-6.4 137,-4.6 139,-4.2 L139,4.2 C137,4.6 129,6.4 118,6.2 C96,5.8 82,3.4 64,3.4 L-4,3.8 Z"
                fill="url(#gavelHandleWood)"
                stroke="#3A1D0E"
                strokeWidth="0.9"
              />
              <rect x="60" y="-4.3" width="3.5" height="8.6" rx="1.2" fill="#5A2F19" stroke="#3A1D0E" strokeWidth="0.6" />
              <rect x="67" y="-4.5" width="3" height="9" rx="1" fill="#8C5332" />
              <rect x="135.5" y="-5.2" width="4.5" height="10.4" rx="1.3" fill="url(#brassRing)" />
              <path
                d="M140,-4.6 C145,-5.8 151.5,-4.4 153.5,0 C151.5,4.4 145,5.8 140,4.6 Z"
                fill="url(#gavelHandleWood)"
                stroke="#3A1D0E"
                strokeWidth="0.85"
              />
              <path
                d="M6,-2 L60,-1.8 M72,-2.2 C92,-2.4 106,-4.4 132,-4.1"
                stroke="#CFA17D"
                strokeOpacity="0.4"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </g>

            <g transform="translate(138 162) rotate(8.6)">
              <rect x="14" y="-7.5" width="5" height="15" rx="2" fill="#4B2613" stroke="#2D150A" strokeWidth="0.8" />
              <path
                d="M-16,-27 L16,-27 L19,-22 L19,22 L16,27 L-16,27 L-19,22 L-19,-22 Z"
                fill="url(#gavelHeadWood)"
                stroke="#381B0D"
                strokeWidth="1"
              />
              <line x1="-19" y1="-15" x2="19" y2="-15" stroke="#2D1408" strokeOpacity="0.7" strokeWidth="1.2" />
              <line x1="-19" y1="15" x2="19" y2="15" stroke="#2D1408" strokeOpacity="0.7" strokeWidth="1.2" />
              <rect x="-20" y="-22" width="40" height="4.8" rx="1.4" fill="url(#brassRing)" />
              <rect x="-20" y="17.2" width="40" height="4.8" rx="1.4" fill="url(#brassRing)" />
              <rect x="-5" y="-13" width="5" height="28" rx="2" fill="#DFB28F" fillOpacity="0.22" />
            </g>
          </g>
        </svg>

        <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#FBFBF9] sm:text-3xl">
          Адвокат {LAWYER_CONFIG.fullName}
        </h2>
        <p className="mt-1.5 text-sm text-[#A3B1BD]">
          {LAWYER_CONFIG.barChamber}
        </p>
      </div>
    </div>
  );
}
