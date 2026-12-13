"use client";

import { useId, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";

export type DaPayCyberFrameVariant = "guide" | "step";

export type DaPayCyberFrameProps = {
  children: ReactNode;
  variant?: DaPayCyberFrameVariant;
  sectionRef?: RefObject<HTMLDivElement | null>;
  className?: string;
  contentClassName?: string;
  /** Optional header bar rendered for step cards (Steps 1–5). */
  stepNumber?: number | string;
  stepTitle?: string;
  stepSubtitle?: string;
  stepHeaderRight?: ReactNode;
  stepHeaderCompact?: boolean;
  /** Whether to render the top-right 3 gold slant bars & notched drop step (enabled on Step 1, disabled on Steps 2–5). */
  stepShowGoldStep?: boolean;
  /** Whether to render 3 curved-corner gold slant bars integrated into the bottom-left outline. */
  stepShowBottomLeftGoldBars?: boolean;
};

/**
 * Cyber-themed Navy + Electric Cyan frame matching the DaPay mockup:
 * - `variant="guide"`: Left info card with stepped cyber SVG outline & amber corner accents.
 * - `variant="step"`: Step container with 1:1 responsive SVG neon rim, center hotspot, and optional 3 slanted gold bars.
 */
export default function DaPayCyberFrame({
  children,
  variant = "guide",
  sectionRef,
  className = "",
  contentClassName = "",
  stepNumber,
  stepTitle,
  stepSubtitle,
  stepHeaderRight,
  stepHeaderCompact = false,
  stepShowGoldStep = true,
  stepShowBottomLeftGoldBars = false,
}: DaPayCyberFrameProps) {
  const uid = useId().replace(/:/g, "");
  const internalStepRef = useRef<HTMLDivElement | null>(null);
  const stepHostRef = sectionRef ?? internalStepRef;
  const [stepWidth, setStepWidth] = useState(800);

  useLayoutEffect(() => {
    if (variant !== "step") return;
    const el = stepHostRef.current;
    if (!el) return;

    const update = () => {
      const measured = Number(el.getBoundingClientRect().width.toFixed(1));
      if (measured > 120) {
        setStepWidth((prev) => (Math.abs(prev - measured) < 0.2 ? prev : measured));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [variant, stepHostRef]);

  if (variant === "step") {
    const W = stepWidth;
    const rightLedge = Math.max(46, Math.min(175, Math.round(W * 0.218)));
    const stepStart = Math.max(48, W - rightLedge - 41);
    const bar0 = stepStart - 8;
    const xRightStart = stepStart + 41;
    const xRightArcStart = W - 20.75;
    const xRightWall = W - 0.75;

    const stepBars = [
      `${bar0},0.1 ${bar0 + 11},0.1 ${bar0 + 21},8.4 ${bar0 + 10},8.4`,
      `${bar0 + 17},0.1 ${bar0 + 28},0.1 ${bar0 + 38},8.4 ${bar0 + 27},8.4`,
      `${bar0 + 34},0.1 ${bar0 + 45},0.1 ${bar0 + 55},8.4 ${bar0 + 44},8.4`,
    ];

    const hotCenter = Math.min(0.55, Math.max(0.28, (stepStart * 0.62) / W));
    const goldPre = Math.min(0.86, Math.max(hotCenter + 0.08, (bar0 - 14) / W));
    const goldMidA = Math.min(0.89, goldPre + 0.03);
    const goldMidB = Math.min(0.915, Math.max(goldMidA + 0.02, (bar0 + 54) / W));
    const goldPost = Math.min(0.935, goldMidB + 0.025);

    const topBgId = `dapay-sb-topbg-${uid}`;
    const topBarGradId = `dapay-sb-topgrad-${uid}`;
    const topGlowGradId = `dapay-sb-glowgrad-${uid}`;
    const topFadeVId = `dapay-sb-fadev-${uid}`;
    const topMaskId = `dapay-sb-mask-${uid}`;
    const leftRailFadeId = `dapay-sb-lrail-${uid}`;
    const rightRailFadeId = `dapay-sb-rrail-${uid}`;
    const blurWideId = `dapay-sb-bwide-${uid}`;
    const blurMidId = `dapay-sb-bmid-${uid}`;
    const blurTightId = `dapay-sb-btight-${uid}`;

    const rightRailStartY = stepShowGoldStep ? 27.75 : 18.75;

    // Top 0..28px cap fill + 0..72px neon rim (independent of card height H -> zero resize glitch!)
    const topCapFill = stepShowGoldStep
      ? `M 0.75 28 V 18.75 C 0.75 8.8 8.8 0.75 18.75 0.75 H ${stepStart} L ${stepStart + 10} 7.75 H ${xRightArcStart} C ${(W - 9.7).toFixed(2)} 7.75 ${xRightWall.toFixed(2)} 16.7 ${xRightWall.toFixed(2)} 27.75 V 28 Z`
      : `M 0.75 28 V 18.75 C 0.75 8.8 8.8 0.75 18.75 0.75 H ${(W - 18.75).toFixed(2)} C ${(W - 8.8).toFixed(2)} 0.75 ${xRightWall.toFixed(2)} 8.8 ${xRightWall.toFixed(2)} 18.75 V 28 Z`;

    const leftStrokePath = stepShowGoldStep
      ? `M 0.75 72 V 18.75 C 0.75 8.8 8.8 0.75 18.75 0.75 H ${stepStart + 1}`
      : `M 0.75 72 V 18.75 C 0.75 8.8 8.8 0.75 18.75 0.75 H ${(W - 18.75).toFixed(2)} C ${(W - 8.8).toFixed(2)} 0.75 ${xRightWall.toFixed(2)} 8.8 ${xRightWall.toFixed(2)} 18.75 V 72`;
    const rightStrokePath = `M ${xRightStart} 7.75 H ${xRightArcStart} C ${(W - 9.7).toFixed(2)} 7.75 ${xRightWall.toFixed(2)} 16.7 ${xRightWall.toFixed(2)} 27.75 V 72`;
    const topLeftArcPath = stepShowGoldStep
      ? `M 0.75 18.75 C 0.75 8.8 8.8 0.75 18.75 0.75 H ${stepStart + 1}`
      : `M 0.75 18.75 C 0.75 8.8 8.8 0.75 18.75 0.75 H ${(W - 18.75).toFixed(2)} C ${(W - 8.8).toFixed(2)} 0.75 ${xRightWall.toFixed(2)} 8.8 ${xRightWall.toFixed(2)} 18.75`;
    const topRightArcPath = `M ${xRightStart} 7.75 H ${xRightArcStart} C ${(W - 9.7).toFixed(2)} 7.75 ${xRightWall.toFixed(2)} 16.7 ${xRightWall.toFixed(2)} 27.75`;

    // Bottom 24px geometry (independent of card height H!)
    const botBgGradId = `dapay-sb-botbg-${uid}`;
    const botLeftGradId = `dapay-sb-blgrad-${uid}`;
    const botRightGradId = `dapay-sb-brgrad-${uid}`;
    const botBarGradId = `dapay-sb-bbargrad-${uid}`;
    const botBarGlowId = `dapay-sb-bbarglow-${uid}`;

    const botLeftLedge = Math.max(44, Math.min(108, Math.round(W * 0.19)));
    const botYRecessed = 17.25;
    const botYOuter = 23.25;
    const botBar0 = botLeftLedge - 4;
    const botBarW = 7.5;
    const botBarGap = 4.2;
    const botSlant = 7.2;
    const botStep = botBarW + botBarGap;
    const botStepBars = [0, 1, 2].map((i) => {
      const x = botBar0 + i * botStep;
      return `${x.toFixed(2)},16.6 ${(x + botBarW).toFixed(2)},16.6 ${(x + botBarW + botSlant).toFixed(2)},23.9 ${(x + botSlant).toFixed(2)},23.9`;
    });
    const botBar3End = botBar0 + 2 * botStep + botBarW + botSlant;

    const botCapFill = stepShowBottomLeftGoldBars
      ? `M 0.75 0 V 1.25 C 0.75 10.1 7.9 ${botYRecessed} 16.75 ${botYRecessed} H ${botLeftLedge} L ${(botLeftLedge + 8).toFixed(2)} ${botYOuter} H ${(W - 18.75).toFixed(2)} C ${(W - 8.8).toFixed(2)} ${botYOuter} ${xRightWall.toFixed(2)} 15.2 ${xRightWall.toFixed(2)} 5.25 V 0 Z`
      : `M 0.75 0 V 5.25 C 0.75 15.2 8.8 ${botYOuter} 18.75 ${botYOuter} H ${(W - 18.75).toFixed(2)} C ${(W - 8.8).toFixed(2)} ${botYOuter} ${xRightWall.toFixed(2)} 15.2 ${xRightWall.toFixed(2)} 5.25 V 0 Z`;

    const botPlainRimPath = `M 0.75 5.25 C 0.75 15.2 8.8 ${botYOuter} 18.75 ${botYOuter} H ${(W - 18.75).toFixed(2)} C ${(W - 8.8).toFixed(2)} ${botYOuter} ${xRightWall.toFixed(2)} 15.2 ${xRightWall.toFixed(2)} 5.25`;
    const botLeftRimPath = `M 0.75 1.25 C 0.75 10.1 7.9 ${botYRecessed} 16.75 ${botYRecessed} H ${(botBar0 + 3).toFixed(2)}`;
    const botRightRimPath = `M ${(botBar3End - 3).toFixed(2)} ${botYOuter} H ${(W - 18.75).toFixed(2)} C ${(W - 8.8).toFixed(2)} ${botYOuter} ${xRightWall.toFixed(2)} 15.2 ${xRightWall.toFixed(2)} 5.25`;

    return (
      <section
        ref={stepHostRef}
        className={`relative w-full pt-[0.5px] pl-[0.5px] pr-[0.75px] pb-[0.75px] ${className}`.trim()}
      >
        {/* 1. Background fill: fixed 28px top + native CSS middle + fixed 24px bottom (0ms height reflow) */}
        <svg
          viewBox={`0 0 ${W} 28`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-7 w-full"
        >
          <defs>
            <linearGradient id={topBgId} x1="0" y1="0" x2="0" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#08172f" stopOpacity="0.96" />
              <stop offset="1" stopColor="#071429" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path d={topCapFill} fill={`url(#${topBgId})`} />
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[0.75px] top-7 bottom-6 z-0"
          style={{
            background: "linear-gradient(180deg, rgba(7,20,41,0.95) 0%, rgba(5,14,30,0.96) 55%, rgba(4,12,26,0.965) 100%)",
          }}
        />

        <svg
          viewBox={`0 0 ${W} 24`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-6 w-full"
        >
          <defs>
            <linearGradient id={botBgGradId} x1="0" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#040c1a" stopOpacity="0.965" />
              <stop offset="1" stopColor="#040c1a" stopOpacity="0.97" />
            </linearGradient>
          </defs>
          <path d={botCapFill} fill={`url(#${botBgGradId})`} />
        </svg>

        {/* 2. Pure SVG vertical side rails (0ms CSS stretch matching exact 0.75px & 1.4px SVG stroke) */}
        <svg
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-[18.75px] w-0.5 z-20 ${
            stepShowBottomLeftGoldBars ? "h-[calc(100%-41.5px)]" : "h-[calc(100%-37.5px)]"
          }`}
        >
          <line x1="0.75" y1="0" x2="0.75" y2="100%" stroke="#38bdf8" strokeOpacity="0.38" strokeWidth="1.4" />
        </svg>
        <svg
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 w-0.5 z-20 ${
            stepShowGoldStep ? "top-[27.75px] h-[calc(100%-46.5px)]" : "top-[18.75px] h-[calc(100%-37.5px)]"
          }`}
        >
          <line x1="1.25" y1="0" x2="1.25" y2="100%" stroke="#38bdf8" strokeOpacity="0.38" strokeWidth="1.4" />
        </svg>

        {/* 3. Top fixed 72px neon rim + 3-layer bloom + optional 3 gold bars */}
        <svg
          viewBox={`0 0 ${W} 72`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-18 w-full overflow-visible"
        >
          <defs>
            {stepShowGoldStep ? (
              <>
                <linearGradient id={topBarGradId} x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#38bdf8" stopOpacity="0.5" />
                  <stop offset="0.12" stopColor="#38bdf8" stopOpacity="0.85" />
                  <stop offset={Math.max(0.16, hotCenter - 0.14)} stopColor="#7dd3fc" stopOpacity="0.95" />
                  <stop offset={Math.max(0.2, hotCenter - 0.04)} stopColor="#e0f2fe" stopOpacity="1" />
                  <stop offset={hotCenter} stopColor="#ffffff" stopOpacity="1" />
                  <stop offset={Math.min(0.65, hotCenter + 0.06)} stopColor="#bae6fd" stopOpacity="1" />
                  <stop offset={goldPre} stopColor="#7dd3fc" stopOpacity="0.95" />
                  <stop offset={goldMidA} stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset={(goldMidA + goldMidB) / 2} stopColor="#ffd426" stopOpacity="1" />
                  <stop offset={goldMidB} stopColor="#ffd426" stopOpacity="1" />
                  <stop offset={goldPost} stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset="0.94" stopColor="#38bdf8" stopOpacity="1" />
                  <stop offset="0.985" stopColor="#bae6fd" stopOpacity="1" />
                  <stop offset="1" stopColor="#38bdf8" stopOpacity="0.9" />
                </linearGradient>

                <linearGradient id={topGlowGradId} x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#0ea5e9" stopOpacity="0.25" />
                  <stop offset={Math.max(0.14, hotCenter - 0.18)} stopColor="#38bdf8" stopOpacity="0.5" />
                  <stop offset={hotCenter} stopColor="#7dd3fc" stopOpacity="1" />
                  <stop offset={goldPre} stopColor="#38bdf8" stopOpacity="0.45" />
                  <stop offset={goldMidA} stopColor="#f59e0b" stopOpacity="0.9" />
                  <stop offset={goldMidB} stopColor="#f59e0b" stopOpacity="0.9" />
                  <stop offset={goldPost} stopColor="#38bdf8" stopOpacity="0.55" />
                  <stop offset="0.97" stopColor="#38bdf8" stopOpacity="1" />
                  <stop offset="1" stopColor="#0ea5e9" stopOpacity="0.7" />
                </linearGradient>
              </>
            ) : (
              <>
                <linearGradient id={topBarGradId} x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#38bdf8" stopOpacity="0.55" />
                  <stop offset="0.16" stopColor="#38bdf8" stopOpacity="0.88" />
                  <stop offset="0.38" stopColor="#7dd3fc" stopOpacity="0.96" />
                  <stop offset="0.47" stopColor="#e0f2fe" stopOpacity="1" />
                  <stop offset="0.51" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="0.56" stopColor="#bae6fd" stopOpacity="1" />
                  <stop offset="0.76" stopColor="#38bdf8" stopOpacity="0.92" />
                  <stop offset="0.94" stopColor="#38bdf8" stopOpacity="0.82" />
                  <stop offset="1" stopColor="#0ea5e9" stopOpacity="0.55" />
                </linearGradient>

                <linearGradient id={topGlowGradId} x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#0ea5e9" stopOpacity="0.25" />
                  <stop offset="0.3" stopColor="#38bdf8" stopOpacity="0.55" />
                  <stop offset="0.5" stopColor="#7dd3fc" stopOpacity="1" />
                  <stop offset="0.75" stopColor="#38bdf8" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#0ea5e9" stopOpacity="0.25" />
                </linearGradient>
              </>
            )}

            <linearGradient id={topFadeVId} x1="0" y1="0" x2="0" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.82" />
              <stop offset="0.82" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <mask id={topMaskId}>
              <rect x="-80" y="-40" width={W + 160} height="120" fill={`url(#${topFadeVId})`} />
            </mask>

            <linearGradient id={leftRailFadeId} x1="0" y1="18.75" x2="0" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#38bdf8" stopOpacity="0.5" />
              <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>

            <linearGradient id={rightRailFadeId} x1="0" y1={rightRailStartY} x2="0" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor={stepShowGoldStep ? "#7dd3fc" : "#38bdf8"} stopOpacity={stepShowGoldStep ? "0.95" : "0.5"} />
              <stop offset="0.55" stopColor="#38bdf8" stopOpacity="0.3" />
              <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>

            <filter id={blurWideId} filterUnits="userSpaceOnUse" x="-80" y="-60" width={W + 160} height="190">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
            <filter id={blurMidId} filterUnits="userSpaceOnUse" x="-80" y="-60" width={W + 160} height="190">
              <feGaussianBlur stdDeviation="2" />
            </filter>
            <filter id={blurTightId} filterUnits="userSpaceOnUse" x="-80" y="-60" width={W + 160} height="190">
              <feGaussianBlur stdDeviation="0.8" />
            </filter>
          </defs>

          <ellipse
            cx={stepShowGoldStep ? stepStart * hotCenter : W * 0.5}
            cy="2"
            rx={Math.min(150, (stepShowGoldStep ? stepStart : W) * 0.35)}
            ry="18"
            fill="#0ea5e9"
            opacity="0.07"
            filter={`url(#${blurWideId})`}
          />

          <g mask={`url(#${topMaskId})`} fill="none">
            <path d={leftStrokePath} stroke={`url(#${topGlowGradId})`} strokeWidth="6.5" opacity="0.18" filter={`url(#${blurWideId})`} />
            {stepShowGoldStep && (
              <path d={rightStrokePath} stroke={`url(#${topGlowGradId})`} strokeWidth="6.5" opacity="0.18" filter={`url(#${blurWideId})`} />
            )}

            <path d={leftStrokePath} stroke={`url(#${topGlowGradId})`} strokeWidth="3.2" opacity="0.38" filter={`url(#${blurMidId})`} />
            {stepShowGoldStep && (
              <path d={rightStrokePath} stroke={`url(#${topGlowGradId})`} strokeWidth="3.2" opacity="0.38" filter={`url(#${blurMidId})`} />
            )}

            <path d={leftStrokePath} stroke={`url(#${topBarGradId})`} strokeWidth="1.8" opacity="0.55" filter={`url(#${blurTightId})`} />
            {stepShowGoldStep && (
              <path d={rightStrokePath} stroke={`url(#${topBarGradId})`} strokeWidth="1.8" opacity="0.55" filter={`url(#${blurTightId})`} />
            )}

            {stepShowGoldStep && (
              <>
                <g fill="#f59e0b" opacity="0.28" filter={`url(#${blurMidId})`}>
                  {stepBars.map((pts, i) => (
                    <polygon key={i} points={pts} />
                  ))}
                </g>
                <g fill="#ffd426" opacity="0.45" filter={`url(#${blurTightId})`}>
                  {stepBars.map((pts, i) => (
                    <polygon key={i} points={pts} />
                  ))}
                </g>
              </>
            )}
          </g>

          <path d={topLeftArcPath} fill="none" stroke={`url(#${topBarGradId})`} strokeWidth="1.4" />
          {stepShowGoldStep && (
            <path d={topRightArcPath} fill="none" stroke={`url(#${topBarGradId})`} strokeWidth="1.4" />
          )}
          <line x1="0.75" y1="18.75" x2="0.75" y2="72" stroke={`url(#${leftRailFadeId})`} strokeWidth="1.4" />
          <line x1={xRightWall} y1={rightRailStartY} x2={xRightWall} y2="72" stroke={`url(#${rightRailFadeId})`} strokeWidth="1.4" />

          {stepShowGoldStep && (
            <g fill="#ffd426">
              {stepBars.map((pts, i) => (
                <polygon key={i} points={pts} />
              ))}
            </g>
          )}
        </svg>

        {/* 4. Bottom fixed 24px rim + optional bottom-left gold step */}
        <svg
          viewBox={`0 0 ${W} 24`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 w-full overflow-visible"
        >
          {stepShowBottomLeftGoldBars ? (
            <>
              <defs>
                <linearGradient id={botLeftGradId} x1="0" y1="1.25" x2={botBar0 + 3} y2={botYRecessed} gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#38bdf8" stopOpacity="0.38" />
                  <stop offset="0.38" stopColor="#7dd3fc" stopOpacity="0.78" />
                  <stop offset="0.75" stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset="1" stopColor="#ffd426" stopOpacity="1" />
                </linearGradient>
                <linearGradient id={botRightGradId} x1={botBar3End - 3} y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#ffd426" stopOpacity="1" />
                  <stop offset="0.04" stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset="0.14" stopColor="#7dd3fc" stopOpacity="0.72" />
                  <stop offset="0.38" stopColor="#38bdf8" stopOpacity="0.4" />
                  <stop offset="1" stopColor="#38bdf8" stopOpacity="0.38" />
                </linearGradient>
                <linearGradient id={botBarGradId} x1="0" y1="16.6" x2="0" y2="23.9" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#fde047" />
                  <stop offset="55%" stopColor="#ffd426" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
                <filter id={botBarGlowId} filterUnits="userSpaceOnUse" x={-20} y={-8} width={Math.max(200, W + 40)} height={44}>
                  <feGaussianBlur stdDeviation="1.4" />
                </filter>
              </defs>

              <g opacity="0.5" filter={`url(#${botBarGlowId})`}>
                <path d={botLeftRimPath} fill="none" stroke={`url(#${botLeftGradId})`} strokeWidth="2.4" />
                <path d={botRightRimPath} fill="none" stroke={`url(#${botRightGradId})`} strokeWidth="2.4" />
                {botStepBars.map((pts, i) => (
                  <polygon key={i} points={pts} fill="#f59e0b" />
                ))}
              </g>
              <path d={botLeftRimPath} fill="none" stroke={`url(#${botLeftGradId})`} strokeWidth="1.4" />
              <path d={botRightRimPath} fill="none" stroke={`url(#${botRightGradId})`} strokeWidth="1.4" />
              <g fill={`url(#${botBarGradId})`}>
                {botStepBars.map((pts, i) => (
                  <polygon key={i} points={pts} />
                ))}
              </g>
            </>
          ) : (
            <path d={botPlainRimPath} fill="none" stroke="#38bdf8" strokeOpacity="0.38" strokeWidth="1.4" />
          )}
        </svg>

        <div className="relative z-10 overflow-hidden rounded-tl-[18px] rounded-tr-[18px] rounded-b-[18px]">
          {stepNumber !== undefined && stepTitle && (
            <div className="flex items-stretch justify-between border-b border-sky-400/20">
              <div className="flex items-stretch min-w-0">
                <div
                  className={`flex items-center justify-center shrink-0 bg-linear-to-br from-sky-400 via-blue-500 to-blue-700 border-r border-sky-300/35 rounded-br-[20px] sm:rounded-br-3xl shadow-[2px_0_14px_rgba(14,165,233,0.3)] text-white font-black leading-none ${
                    stepHeaderCompact ? "w-9 sm:w-10 text-xs sm:text-sm" : "w-10 sm:w-12 text-sm sm:text-base"
                  }`}
                >
                  {stepNumber}
                </div>
                <div
                  className={`${
                    stepHeaderCompact ? "py-1.5 px-3 sm:py-2 sm:px-3.5" : "py-2 px-3 sm:py-2.5 sm:px-4"
                  } flex flex-col justify-center min-w-0`}
                >
                  <h2
                    className={`${
                      stepHeaderCompact ? "text-xs sm:text-sm" : "text-sm sm:text-[15px]"
                    } font-extrabold tracking-tight text-white leading-none`}
                  >
                    {stepTitle}
                  </h2>
                  {stepSubtitle && (
                    <p
                      className={`${
                        stepHeaderCompact ? "text-[8px] sm:text-[9px] mt-0.5" : "text-[9px] sm:text-[10px] mt-1"
                      } font-medium text-slate-400 tracking-wide lowercase first-letter:uppercase`}
                    >
                      {stepSubtitle}
                    </p>
                  )}
                </div>
              </div>
              {stepHeaderRight && (
                <div className="flex items-center pr-3 sm:pr-5 shrink-0">
                  {stepHeaderRight}
                </div>
              )}
            </div>
          )}

          <div className={contentClassName}>{children}</div>
        </div>
      </section>
    );
  }

  const bgGradId = `dapay-cf-bg-${uid}`;
  const topGlowId = `dapay-cf-tglow-${uid}`;
  const rimGradId = `dapay-cf-rim-${uid}`;
  const amberCornerId = `dapay-cf-amber-${uid}`;
  const cyanHotId = `dapay-cf-cyanhot-${uid}`;
  const amberBottomId = `dapay-cf-amberbot-${uid}`;
  const amberLeadGradId = `dapay-cf-lead-${uid}`;
  const amberBarGradId = `dapay-cf-bargrad-${uid}`;
  const glowFilterId = `dapay-cf-glow-${uid}`;
  const barGlowFilterId = `dapay-cf-barglow-${uid}`;

  const framePath = [
    "M 24 2",
    "H 112",
    "L 126 14",
    "H 376",
    "Q 398 14 398 36",
    "V 536",
    "Q 398 558 376 558",
    "H 294",
    "L 282 548",
    "H 92",
    "L 80 558",
    "H 24",
    "Q 2 558 2 536",
    "V 24",
    "Q 2 2 24 2",
    "Z",
  ].join(" ");

  const rimOpenPath = [
    "M 331 558",
    "H 376",
    "Q 398 558 398 536",
    "V 36",
    "Q 398 14 376 14",
    "H 126",
    "L 112 2",
    "H 24",
    "Q 2 2 2 24",
    "V 536",
    "Q 2 558 24 558",
    "H 80",
    "L 92 548",
    "H 276",
  ].join(" ");

  const guideBars = [
    "271.5,547.0 281.5,547.0 291.5,559.0 281.5,559.0",
    "286.5,547.0 296.5,547.0 306.5,559.0 296.5,559.0",
    "301.5,547.0 311.5,547.0 321.5,559.0 311.5,559.0",
    "316.5,547.0 326.5,547.0 336.5,559.0 326.5,559.0",
  ] as const;

  return (
    <div className={`relative w-full ${className}`.trim()}>
      <svg
        viewBox="0 0 400 560"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#091833" stopOpacity="0.95" />
            <stop offset="0.55" stopColor="#061126" stopOpacity="0.96" />
            <stop offset="1" stopColor="#040b1a" stopOpacity="0.98" />
          </linearGradient>

          <radialGradient id={topGlowId} cx="0.52" cy="0.06" r="0.58">
            <stop offset="0" stopColor="#0ea5e9" stopOpacity="0.16" />
            <stop offset="0.6" stopColor="#0284c7" stopOpacity="0.05" />
            <stop offset="1" stopColor="#020a1a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={rimGradId} x1="0" y1="0" x2="400" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fbbf24" />
            <stop offset="0.18" stopColor="#38bdf8" />
            <stop offset="0.48" stopColor="#0ea5e9" stopOpacity="0.48" />
            <stop offset="0.78" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="1" stopColor="#f59e0b" />
          </linearGradient>

          <linearGradient id={amberCornerId} x1="2" y1="110" x2="128" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f59e0b" stopOpacity="0" />
            <stop offset="0.35" stopColor="#fbbf24" stopOpacity="0.9" />
            <stop offset="0.65" stopColor="#fef08a" stopOpacity="1" />
            <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={cyanHotId} x1="130" y1="14" x2="365" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="0.35" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="0.52" stopColor="#e0f2fe" stopOpacity="1" />
            <stop offset="0.72" stopColor="#38bdf8" stopOpacity="0.7" />
            <stop offset="1" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={amberBottomId} x1="331" y1="558" x2="398" y2="465" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffd426" stopOpacity="1" />
            <stop offset="0.38" stopColor="#fef08a" stopOpacity="1" />
            <stop offset="0.78" stopColor="#fbbf24" stopOpacity="0.88" />
            <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={amberLeadGradId} x1="215" y1="548" x2="278" y2="548" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="0.35" stopColor="#7dd3fc" stopOpacity="0.7" />
            <stop offset="0.72" stopColor="#fde68a" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffd426" stopOpacity="1" />
          </linearGradient>

          <linearGradient id={amberBarGradId} x1="0" y1="547" x2="0" y2="559" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fde047" />
            <stop offset="55%" stopColor="#ffd426" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>

          <filter id={glowFilterId} filterUnits="userSpaceOnUse" x="-24" y="-24" width="448" height="608">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
          <filter id={barGlowFilterId} filterUnits="userSpaceOnUse" x="195" y="528" width="170" height="55">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>

        <path d={framePath} fill={`url(#${bgGradId})`} />
        <path d={framePath} fill={`url(#${topGlowId})`} />

        <path
          d="M 130 22 H 370 Q 390 22 390 42"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.22"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 94 541 H 279"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.22"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d={rimOpenPath}
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="4.5"
          opacity="0.45"
          filter={`url(#${glowFilterId})`}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={rimOpenPath}
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M 2 110 V 24 Q 2 2 24 2 H 112 L 125 13"
          fill="none"
          stroke={`url(#${amberCornerId})`}
          strokeWidth="4.5"
          opacity="0.7"
          filter={`url(#${glowFilterId})`}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 2 110 V 24 Q 2 2 24 2 H 112 L 125 13"
          fill="none"
          stroke={`url(#${amberCornerId})`}
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
        />

        <line
          x1="130"
          y1="14"
          x2="365"
          y2="14"
          stroke={`url(#${cyanHotId})`}
          strokeWidth="5"
          opacity="0.75"
          filter={`url(#${glowFilterId})`}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="130"
          y1="14"
          x2="365"
          y2="14"
          stroke={`url(#${cyanHotId})`}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />

        <line
          x1="215"
          y1="548"
          x2="277"
          y2="548"
          stroke={`url(#${amberLeadGradId})`}
          strokeWidth="3.8"
          opacity="0.65"
          filter={`url(#${barGlowFilterId})`}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="215"
          y1="548"
          x2="277"
          y2="548"
          stroke={`url(#${amberLeadGradId})`}
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />

        <path
          d="M 331 558 H 376 Q 398 558 398 536 V 465"
          fill="none"
          stroke={`url(#${amberBottomId})`}
          strokeWidth="4.2"
          opacity="0.7"
          filter={`url(#${glowFilterId})`}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 331 558 H 376 Q 398 558 398 536 V 465"
          fill="none"
          stroke={`url(#${amberBottomId})`}
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />

        {/* 4 flush gold slant bars integrated seamlessly into the bottom-right step notch */}
        <g fill="#f59e0b" opacity="0.55" filter={`url(#${barGlowFilterId})`}>
          {guideBars.map((pts, i) => (
            <polygon key={i} points={pts} />
          ))}
        </g>
        <g fill={`url(#${amberBarGradId})`}>
          {guideBars.map((pts, i) => (
            <polygon key={i} points={pts} />
          ))}
        </g>
      </svg>

      <div className={`relative z-10 ${contentClassName}`.trim()}>
        {children}
      </div>
    </div>
  );
}
