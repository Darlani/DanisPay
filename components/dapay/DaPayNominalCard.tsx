"use client";

import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n/context";
import DaPayDiamond from "./DaPayDiamond";
import DaPayProsesInstan from "./DaPayProsesInstan";

export type DaPayNominalCardProps = {
  /** Product name shown in the top header divider (e.g. "Free Fire"). */
  productName: string;
  /** Nominal item label shown in the body (e.g. "50 Diamond"). */
  label: string;
  /** Final formatted price string after discount. */
  formattedPrice: string;
  /** Original formatted price string before discount (shown crossed out when discount > 0). */
  formattedOriginalPrice?: string;
  /** Optional discount percentage (renders % OFF badge when > 0). */
  discountPercent?: number;
  /** Optional promo tag inside the card body (e.g. "HOT"). */
  promoLabel?: string | null;
  /** Cashback coin count; formatted as +X when mounted. */
  cashback?: number;
  /** Hydration guard for locale-formatted cashback text. */
  isMounted?: boolean;
  /** Selected state (highlights card border with neon glow and renders check badge). */
  selected?: boolean;
  /** Disabled / out-of-stock state. */
  disabled?: boolean;
  /** Click handler when the card is pressed. */
  onClick?: () => void;
  /** Optional custom icon slot; defaults to <DaPayDiamond />. Pass null to hide. */
  icon?: ReactNode;
  /** Optional custom price label override (defaults to i18n products.common.price). */
  priceLabel?: string;
  /** Optional extra className on the root button. */
  className?: string;
};

const GOLD_STREAK_BG =
  "linear-gradient(90deg, transparent, rgba(217,119,6,.7) 28%, #fbbf24 62%, rgba(245,158,11,.5) 85%, transparent)";
const CYAN_STREAK_BG =
  "linear-gradient(90deg, transparent, rgba(14,165,233,.65) 30%, #38bdf8 62%, rgba(37,99,235,.45) 85%, transparent)";

const NEON_STREAKS = [
  {
    left: "89cqw",
    top: "25cqw",
    width: "52cqw",
    height: "4.6cqw",
    opacity: 1,
    background: GOLD_STREAK_BG,
    glow: "0 0 3cqw rgba(245,158,11,.45)",
  },
  {
    left: "93cqw",
    top: "36cqw",
    width: "42cqw",
    height: "1.8cqw",
    opacity: 0.85,
    background: CYAN_STREAK_BG,
    glow: "0 0 2.5cqw rgba(56,189,248,.4)",
  },
  {
    left: "87cqw",
    top: "13cqw",
    width: "34cqw",
    height: "0.7cqw",
    opacity: 0.65,
    background: GOLD_STREAK_BG,
    glow: "0 0 2cqw rgba(251,191,36,.3)",
  },
] as const;

const BODY_BACKGROUND = [
  "radial-gradient(60% 55% at 50% 28%, rgba(14,165,233,.24), transparent 75%)",
  "radial-gradient(45% 55% at 100% 48%, rgba(245,158,11,.18), transparent 75%)",
  "radial-gradient(55% 35% at 0% 100%, rgba(37,99,235,.22), transparent 75%)",
  "linear-gradient(180deg, #0a172b, #060f1e)",
].join(", ");

const BODY_BACKGROUND_SELECTED = [
  "radial-gradient(65% 60% at 50% 30%, rgba(34,211,238,.34), transparent 75%)",
  "radial-gradient(45% 55% at 100% 48%, rgba(245,158,11,.22), transparent 75%)",
  "radial-gradient(55% 35% at 0% 100%, rgba(14,165,233,.25), transparent 75%)",
  "linear-gradient(180deg, #0d213d, #071326)",
].join(", ");

/**
 * Reusable container-query-driven nominal grid card for DaPay product pages.
 */
export default function DaPayNominalCard({
  productName,
  label,
  formattedPrice,
  formattedOriginalPrice,
  discountPercent = 0,
  promoLabel,
  cashback = 0,
  isMounted = true,
  selected = false,
  disabled = false,
  onClick,
  icon,
  priceLabel,
  className = "",
}: DaPayNominalCardProps) {
  const { t } = useI18n();
  const hasDiscount = discountPercent > 0;
  const resolvedPriceLabel = priceLabel ?? t("products.common.price");

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className={`@container group relative flex w-full text-left cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none ${className}`.trim()}
    >
      {hasDiscount && (
        <span
          aria-hidden="true"
          className="absolute -top-[4cqw] -left-[2cqw] z-20 flex flex-col items-center px-[3.5cqw] pt-[1.5cqw] pb-[2cqw] leading-none rounded-[3.5cqw] border-b-[1.5cqw] border-[#ff8f00] bg-[#ffc107] text-[#d32f2f] font-black pointer-events-none select-none"
        >
          <b className="text-[7.5cqw]">{discountPercent}%</b>
          <span className="text-[4cqw] uppercase">Off</span>
        </span>
      )}

      {selected && (
        <span
          aria-hidden="true"
          className="absolute -top-[3cqw] -right-[3cqw] z-20 w-[14cqw] h-[14cqw] rounded-full grid place-items-center pointer-events-none border border-[#bae6fd]/60 shadow-[0_0_10px_rgba(56,189,248,0.75)]"
          style={{ background: "linear-gradient(135deg, #38bdf8, #0284c7)" }}
        >
          <svg viewBox="0 0 24 24" className="w-[9cqw] h-[9cqw]">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              fill="none"
              stroke="#fff"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}

      <span
        className={`flex-1 min-w-0 flex flex-col overflow-hidden border-[1.5px] rounded-[8cqw] bg-[#091426] transition-[border-color,box-shadow,transform] duration-200 motion-reduce:transition-none group-focus-visible:outline-2 group-focus-visible:outline-white group-focus-visible:outline-offset-[3px] ${
          disabled
            ? "opacity-45 grayscale border-[#1c3554]"
            : selected
              ? "border-[#38bdf8] shadow-[0_0_8px_rgba(34,211,238,0.85),0_0_22px_rgba(14,165,233,0.45)]"
              : "border-[#1c3554] group-hover:border-[#38bdf8]/70"
        }`}
      >
        {/* 1. Judul + sekat */}
        <span
          className={`h-[25cqw] flex-none flex items-center justify-center bg-[#0f213a] border-b border-[rgba(56,189,248,0.18)] ${
            hasDiscount ? "px-[19cqw]" : "px-[6cqw]"
          }`}
        >
          <span className="line-clamp-2 text-center leading-[1.2] wrap-break-word min-w-0 text-[6.6cqw] font-extrabold tracking-[0.06em] uppercase text-[#cbd5e1]">
            {productName}
          </span>
        </span>

        {/* 2. Body: neon streaks, promo pill, icon, nominal, Proses Instan */}
        <span
          className="relative overflow-hidden flex-1 flex flex-col items-center pt-[3cqw] px-[5cqw] pb-[2.5cqw]"
          style={{ background: selected ? BODY_BACKGROUND_SELECTED : BODY_BACKGROUND }}
        >
          <span className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {NEON_STREAKS.map((streak, idx) => (
              <i
                key={idx}
                className="absolute block rounded-full -translate-x-1/2 -translate-y-1/2 -rotate-43"
                style={{
                  left: streak.left,
                  top: streak.top,
                  width: streak.width,
                  height: streak.height,
                  opacity: streak.opacity,
                  background: streak.background,
                  boxShadow: streak.glow,
                }}
              />
            ))}
          </span>

          {!disabled && promoLabel && (
            <span className="absolute left-[4cqw] top-[3cqw] z-20 max-w-[27cqw] truncate px-[3cqw] py-[1cqw] rounded-full bg-[#ffc107] text-[#020617] text-[5cqw] font-black uppercase">
              {promoLabel}
            </span>
          )}

          {icon !== undefined ? (
            icon
          ) : (
            <DaPayDiamond className="relative z-10 w-[36cqw] h-auto pointer-events-none select-none" />
          )}

          <span
            title={label}
            className="relative z-10 line-clamp-2 text-center leading-[1.2] wrap-break-word min-w-0 text-[10cqw] font-black text-white mt-[1cqw] mb-[3cqw]"
          >
            {label}
          </span>

          <DaPayProsesInstan className="relative z-10 self-end w-[40cqw] h-[13.7cqw] mt-auto -mr-[9.8cqw] mb-0 ml-0 overflow-visible" />
        </span>

        {/* 3. Container bawah */}
        <span
          className="flex flex-col pt-[2cqw] px-[7.5cqw] pb-[6cqw] border-t border-[rgba(56,189,248,0.18)]"
          style={{
            background: selected
              ? "linear-gradient(180deg, #102544, #0a182e)"
              : "linear-gradient(180deg, #0d1d36, #081325)",
          }}
        >
          <span className="text-[5.8cqw] font-bold text-[#8da7c7] leading-[1.3]">
            {resolvedPriceLabel}
          </span>

          <span className="flex items-baseline flex-wrap gap-x-[3cqw]">
            <span className="text-[9cqw] font-black leading-[1.3] whitespace-nowrap text-white">
              {formattedPrice}
            </span>
            {hasDiscount && formattedOriginalPrice && (
              <span className="text-[5.8cqw] font-bold text-[#fb7185] line-through">
                {formattedOriginalPrice}
              </span>
            )}
          </span>

          <span
            className={`flex items-center justify-center gap-[3cqw] h-[18cqw] mt-[4cqw] rounded-[6cqw] border ${
              selected ? "border-[rgba(56,189,248,0.5)]" : "border-[rgba(56,189,248,0.28)]"
            }`}
            style={{ background: "linear-gradient(90deg, #0d2240, #112d52)" }}
          >
            <span
              className="w-[10.5cqw] h-[10.5cqw] flex-none grid place-items-center rounded-full bg-[#ffc40d] text-[#091526]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="w-[6.5cqw] h-[6.5cqw]">
                <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" fill="currentColor" />
              </svg>
            </span>

            <span
              className="text-[6.6cqw] font-extrabold whitespace-nowrap text-white"
              suppressHydrationWarning
            >
              {isMounted ? `+${cashback.toLocaleString("id-ID")}` : ""}
            </span>

            <span className="text-[6.8cqw] font-black italic pr-[0.5cqw]">
              <span className="text-[#ff9a1f]">Da</span>
              <span className="text-[#38bdf8]">Pay</span>
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
