"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";

interface DaPayViewMoreButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

/** Pill action button with a unified SVG neon outline, top specular cyan flares, and curved-corner 3-slash amber accents. */
export default function DaPayViewMoreButton({
  label,
  onClick,
  className = "",
}: DaPayViewMoreButtonProps) {
  const uid = useId().replace(/:/g, "");
  const btnRef = useRef<HTMLButtonElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = btnRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      setDims((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const topRimGradId = `dapay-vm-top-rim-${uid}`;
  const botRimGradId = `dapay-vm-bot-rim-${uid}`;
  const cyanGlowId = `dapay-vm-cyan-glow-${uid}`;
  const amberGradId = `dapay-vm-amber-${uid}`;
  const amberGlowId = `dapay-vm-amber-glow-${uid}`;
  const clipLeftId = `dapay-vm-clip-l-${uid}`;
  const clipRightId = `dapay-vm-clip-r-${uid}`;

  // Exact pixel geometry so the outline breaks cleanly around the 3 corner bars
  const { w, h } = dims;
  const hasSize = w > 80 && h >= 28;

  const r = h / 2;
  const strokeInset = 0.85;
  const rStroke = Math.max(1, r - strokeInset);

  const barBotY = h - 0.15;
  const barTopY = h - 4.15;
  const rClip = Math.max(1, r - 0.15);

  const dyTop = Math.max(0, barTopY - r);
  const tipX = r - Math.sqrt(Math.max(0, rClip * rClip - dyTop * dyTop));

  const dyJoin = Math.max(0, barTopY + 0.65 - r);
  const xStrokeJoin = r - Math.sqrt(Math.max(0, rStroke * rStroke - dyJoin * dyJoin));

  const slant = 5.4;
  const gap = 2.8;
  const wBar = 7.8;

  const b1TopRight = Math.max(tipX + 6.5, r - 4.2);
  const b2TopLeft = b1TopRight + gap;
  const b2TopRight = b2TopLeft + wBar;
  const b3TopLeft = b2TopRight + gap;
  const b3TopRight = b3TopLeft + wBar;
  const bar3TipX = b3TopRight + slant;

  const upperRimPath = hasSize
    ? `M ${xStrokeJoin.toFixed(2)} ${(barTopY + 0.65).toFixed(2)} A ${rStroke.toFixed(2)} ${rStroke.toFixed(2)} 0 0 1 ${r.toFixed(2)} ${strokeInset.toFixed(2)} L ${(w - r).toFixed(2)} ${strokeInset.toFixed(2)} A ${rStroke.toFixed(2)} ${rStroke.toFixed(2)} 0 0 1 ${(w - xStrokeJoin).toFixed(2)} ${(barTopY + 0.65).toFixed(2)}`
    : "";

  const bottomStart = Math.max(bar3TipX - 1.2, r);
  const bottomEnd = w - bottomStart;
  const bottomRimPath = hasSize && bottomEnd > bottomStart
    ? `M ${bottomStart.toFixed(2)} ${(h - strokeInset).toFixed(2)} L ${bottomEnd.toFixed(2)} ${(h - strokeInset).toFixed(2)}`
    : "";

  const leftClipPath = hasSize
    ? `M ${tipX.toFixed(2)} ${barTopY.toFixed(2)} A ${rClip.toFixed(2)} ${rClip.toFixed(2)} 0 0 0 ${r.toFixed(2)} ${barBotY.toFixed(2)} L ${(bar3TipX + 2).toFixed(2)} ${barBotY.toFixed(2)} L ${(bar3TipX + 2).toFixed(2)} ${barTopY.toFixed(2)} Z`
    : "";

  const barPolygons = hasSize ? (
    <>
      <polygon
        points={`${(tipX - 1.5).toFixed(2)},${barTopY.toFixed(2)} ${b1TopRight.toFixed(2)},${barTopY.toFixed(2)} ${(b1TopRight + slant).toFixed(2)},${barBotY.toFixed(2)} ${(tipX - 1.5).toFixed(2)},${barBotY.toFixed(2)}`}
        fill={`url(#${amberGradId})`}
      />
      <polygon
        points={`${b2TopLeft.toFixed(2)},${barTopY.toFixed(2)} ${b2TopRight.toFixed(2)},${barTopY.toFixed(2)} ${(b2TopRight + slant).toFixed(2)},${barBotY.toFixed(2)} ${(b2TopLeft + slant).toFixed(2)},${barBotY.toFixed(2)}`}
        fill={`url(#${amberGradId})`}
      />
      <polygon
        points={`${b3TopLeft.toFixed(2)},${barTopY.toFixed(2)} ${b3TopRight.toFixed(2)},${barTopY.toFixed(2)} ${bar3TipX.toFixed(2)},${barBotY.toFixed(2)} ${(b3TopLeft + slant).toFixed(2)},${barBotY.toFixed(2)}`}
        fill={`url(#${amberGradId})`}
      />
    </>
  ) : null;

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={onClick}
      className={`@container relative group w-full min-h-10 sm:min-h-11 flex items-center justify-center rounded-full cursor-pointer overflow-visible transition-all duration-300 bg-[linear-gradient(180deg,#04162c_0%,#031022_55%,#041429_100%)] hover:bg-[linear-gradient(180deg,#072140_0%,#051731_55%,#061d3a_100%)] shadow-[0_0_18px_rgba(2,132,199,0.18),inset_0_1px_10px_rgba(56,189,248,0.14),inset_0_-1px_10px_rgba(14,165,233,0.12)] hover:shadow-[0_0_24px_rgba(34,211,238,0.32),inset_0_1px_12px_rgba(103,232,249,0.22)] ${
        hasSize ? "border-0" : "border border-sky-400/45"
      } ${className}`}
    >
      {hasSize && (
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          <defs>
            <linearGradient id={topRimGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.65" />
              <stop offset="12%" stopColor="#0ea5e9" stopOpacity="0.88" />
              <stop offset="30%" stopColor="#7dd3fc" />
              <stop offset="36%" stopColor="#e0f2fe" />
              <stop offset="44%" stopColor="#22d3ee" />
              <stop offset="56%" stopColor="#22d3ee" />
              <stop offset="64%" stopColor="#e0f2fe" />
              <stop offset="70%" stopColor="#7dd3fc" />
              <stop offset="88%" stopColor="#0ea5e9" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.65" />
            </linearGradient>

            <linearGradient
              id={botRimGradId}
              gradientUnits="userSpaceOnUse"
              x1={bottomStart}
              y1="0"
              x2={bottomEnd}
              y2="0"
            >
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.85" />
              <stop offset="1.2%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#67e8f9" />
              <stop offset="98.8%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.85" />
            </linearGradient>

            <linearGradient id={amberGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="55%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            <filter
              id={cyanGlowId}
              filterUnits="userSpaceOnUse"
              x={-20}
              y={-20}
              width={w + 40}
              height={h + 40}
            >
              <feGaussianBlur stdDeviation="2.4" />
            </filter>

            <filter id={amberGlowId} x="-30%" y="-90%" width="160%" height="280%">
              <feGaussianBlur stdDeviation="1.3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <clipPath id={clipLeftId}>
              <path d={leftClipPath} />
            </clipPath>
            <clipPath id={clipRightId}>
              <path d={leftClipPath} />
            </clipPath>
          </defs>

          {/* Soft ambient cyan glow on top & bottom rim */}
          <path
            d={`M ${(w * 0.14).toFixed(1)} ${strokeInset.toFixed(2)} L ${(w * 0.86).toFixed(1)} ${strokeInset.toFixed(2)}`}
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.55"
            strokeWidth="3.2"
            strokeLinecap="round"
            filter={`url(#${cyanGlowId})`}
          />
          {bottomRimPath && (
            <path
              d={bottomRimPath}
              fill="none"
              stroke="#0ea5e9"
              strokeOpacity="0.4"
              strokeWidth="2.8"
              filter={`url(#${cyanGlowId})`}
            />
          )}

          {/* Main unified cyan outline breaking smoothly at the amber corners */}
          <path
            d={upperRimPath}
            fill="none"
            stroke={`url(#${topRimGradId})`}
            strokeWidth="1.5"
            strokeLinecap="round"
            className="transition-opacity duration-200 group-hover:opacity-100 opacity-95"
          />
          {bottomRimPath && (
            <path
              d={bottomRimPath}
              fill="none"
              stroke={`url(#${botRimGradId})`}
              strokeWidth="1.5"
              strokeLinecap="butt"
            />
          )}

          {/* Left 3-slash curved corner accent */}
          <g filter={`url(#${amberGlowId})`}>
            <g clipPath={`url(#${clipLeftId})`}>{barPolygons}</g>
          </g>

          {/* Right 3-slash curved corner accent (mirrored cleanly) */}
          <g transform={`translate(${w} 0) scale(-1 1)`}>
            <g filter={`url(#${amberGlowId})`}>
              <g clipPath={`url(#${clipRightId})`}>{barPolygons}</g>
            </g>
          </g>
        </svg>
      )}

      {/* Centered text + cyan chevron */}
      <div className="relative z-10 w-full flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-8 py-2">
        <span className="font-bold text-[clamp(10px,4.2cqw,13px)] leading-tight text-center tracking-tight text-slate-100 group-hover:text-white transition-colors">
          {label}
        </span>
        <ChevronRight
          size={15}
          strokeWidth={2.5}
          className="text-cyan-400 group-hover:text-cyan-300 group-hover:translate-x-1 transition-all duration-200 shrink-0"
        />
      </div>
    </button>
  );
}
