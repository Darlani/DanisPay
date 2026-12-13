"use client";

import { useId } from "react";
import { useI18n } from "@/lib/i18n/context";

export type DaPayProsesInstanProps = {
  className?: string;
  processLabel?: string;
  instantLabel?: string;
};

/**
 * Self-contained neon pill SVG badge indicating instant transaction processing.
 */
export default function DaPayProsesInstan({
  className = "",
  processLabel,
  instantLabel,
}: DaPayProsesInstanProps) {
  const { t } = useI18n();
  const uid = useId().replace(/:/g, "");

  const rimId = `dapay-instan-rim-${uid}`;
  const ringId = `dapay-instan-ring-${uid}`;
  const bodyId = `dapay-instan-body-${uid}`;
  const boltId = `dapay-instan-bolt-${uid}`;
  const lineId = `dapay-instan-line-${uid}`;

  const topText = (processLabel ?? t("products.common.process")).toUpperCase();
  const bottomText = (instantLabel ?? t("products.common.instant")).toUpperCase();

  return (
    <svg
      viewBox="20 32 485 166"
      role="img"
      aria-label={`${topText} ${bottomText}`}
      className={className}
    >
      <defs>
        <linearGradient id={rimId} gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="460" y2="0">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset=".38" stopColor="#2563eb" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id={ringId} gradientUnits="userSpaceOnUse" x1="50" y1="180" x2="165" y2="55">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset=".5" stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1b3a" />
          <stop offset=".5" stopColor="#060d21" />
          <stop offset="1" stopColor="#0a1733" />
        </linearGradient>
        <linearGradient id={boltId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#c4ecff" />
          <stop offset="1" stopColor="#55b8ff" />
        </linearGradient>
        <linearGradient id={lineId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1c8cff" stopOpacity="0" />
          <stop offset=".45" stopColor="#5fe6ff" />
          <stop offset="1" stopColor="#1c8cff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Badan pil */}
      <rect
        x="62"
        y="46"
        width="398"
        height="140"
        rx="70"
        fill="none"
        stroke={`url(#${rimId})`}
        strokeWidth="14"
        opacity=".3"
      />
      <rect
        x="62"
        y="46"
        width="398"
        height="140"
        rx="70"
        fill={`url(#${bodyId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="5"
      />
      <path d="M170 46 H390" stroke={`url(#${lineId})`} strokeWidth="6" />
      <path d="M150 186 H390" stroke={`url(#${lineId})`} strokeWidth="6" />

      {/* Lingkaran petir */}
      <circle
        cx="104"
        cy="116"
        r="72"
        fill="none"
        stroke={`url(#${ringId})`}
        strokeWidth="18"
        opacity=".35"
      />
      <circle
        cx="104"
        cy="116"
        r="72"
        fill="#071128"
        stroke={`url(#${ringId})`}
        strokeWidth="9"
      />
      <circle
        cx="104"
        cy="116"
        r="60"
        fill="none"
        stroke={`url(#${ringId})`}
        strokeWidth="2"
        opacity=".5"
      />
      <path
        d="M118 63 L70 124 H99 L86 171 L140 103 H109 Z"
        fill={`url(#${boltId})`}
        stroke="#8fd8ff"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Tulisan */}
      <g fill="#fff" fontStyle="italic" fontFamily="Inter, 'Segoe UI', Roboto, Arial, sans-serif">
        <text
          x="196"
          y="103"
          fontSize="37"
          fontWeight="700"
          textLength="132"
          lengthAdjust="spacingAndGlyphs"
        >
          {topText}
        </text>
        <text
          x="191"
          y="155"
          fontSize="56"
          fontWeight="900"
          textLength="192"
          lengthAdjust="spacingAndGlyphs"
        >
          {bottomText}
        </text>
      </g>

      {/* Garis kecepatan */}
      <rect x="382" y="98" width="100" height="6" rx="3" fill={`url(#${lineId})`} />
      <rect x="392" y="127" width="112" height="7" rx="3.5" fill={`url(#${lineId})`} />
      <rect x="376" y="147" width="78" height="4" rx="2" fill={`url(#${lineId})`} />
    </svg>
  );
}
