"use client";

import { useId } from "react";

const REGION_CODES: Record<string, string> = {
  Indonesia: "ID",
  Singapura: "SG",
  Malaysia: "MY",
  Filipina: "PH",
  Thailand: "TH",
  Brazil: "BR",
  Russia: "RU",
  Turkey: "TR",
  Vietnam: "VN",
};

/** Returns the 2-letter ISO code prefix for named countries, or null for Global/unknown regions. */
export function getRegionCode(region: string): string | null {
  return REGION_CODES[region] ?? null;
}

interface DaPayRegionFlagProps {
  region: string;
  className?: string;
}

/** Inline vector country flag badge (or stylized cyber globe for Global) that renders consistently across all OSes. */
export default function DaPayRegionFlag({ region, className = "" }: DaPayRegionFlagProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `dapay-flag-clip-${uid}`;

  if (region === "Global" || !(region in REGION_CODES)) {
    const globeGradId = `dapay-globe-grad-${uid}`;
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`w-4 h-4 sm:w-4.25 sm:h-4.25 shrink-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] ${className}`}
      >
        <defs>
          <radialGradient id={globeGradId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="55%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0f3d7a" />
          </radialGradient>
        </defs>
        <circle cx="12" cy="12" r="10" fill={`url(#${globeGradId})`} />
        <ellipse cx="12" cy="12" rx="4.4" ry="10" fill="none" stroke="#bae6fd" strokeOpacity="0.55" strokeWidth="1.15" />
        <line x1="2.3" y1="9" x2="21.7" y2="9" stroke="#bae6fd" strokeOpacity="0.5" strokeWidth="1.05" />
        <line x1="2.3" y1="15" x2="21.7" y2="15" stroke="#bae6fd" strokeOpacity="0.5" strokeWidth="1.05" />
        <line x1="12" y1="2" x2="12" y2="22" stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="12" cy="12" r="9.6" fill="none" stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="0.9" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={`w-4.5 h-3 sm:w-5.5 sm:h-3.75 shrink-0 rounded-[3px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] ${className}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0.25" y="0.25" width="23.5" height="15.5" rx="2.6" ry="2.6" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {region === "Indonesia" && (
          <>
            <rect x="0" y="0" width="24" height="8" fill="#E11D2E" />
            <rect x="0" y="8" width="24" height="8" fill="#FFFFFF" />
          </>
        )}

        {region === "Singapura" && (
          <>
            <rect x="0" y="0" width="24" height="8.2" fill="#EF3340" />
            <rect x="0" y="8.2" width="24" height="7.8" fill="#FFFFFF" />
            <circle cx="5.7" cy="4.2" r="2.55" fill="#FFFFFF" />
            <circle cx="6.55" cy="4.2" r="2.15" fill="#EF3340" />
            <circle cx="7.4" cy="2.65" r="0.42" fill="#FFFFFF" />
            <circle cx="8.7" cy="3.6" r="0.42" fill="#FFFFFF" />
            <circle cx="8.25" cy="5.1" r="0.42" fill="#FFFFFF" />
            <circle cx="6.6" cy="5.1" r="0.42" fill="#FFFFFF" />
            <circle cx="6.15" cy="3.6" r="0.42" fill="#FFFFFF" />
          </>
        )}

        {region === "Malaysia" && (
          <>
            <rect x="0" y="0" width="24" height="16" fill="#FFFFFF" />
            <rect x="0" y="0" width="24" height="2" fill="#CC0001" />
            <rect x="0" y="3.5" width="24" height="1.8" fill="#CC0001" />
            <rect x="0" y="7" width="24" height="1.8" fill="#CC0001" />
            <rect x="0" y="10.5" width="24" height="1.8" fill="#CC0001" />
            <rect x="0" y="14" width="24" height="2" fill="#CC0001" />
            <rect x="0" y="0" width="12" height="8.8" fill="#010066" />
            <circle cx="4.9" cy="4.4" r="2.5" fill="#FFCC00" />
            <circle cx="5.7" cy="4.4" r="2.05" fill="#010066" />
            <polygon
              points="7.9,2.7 8.35,3.75 9.5,3.85 8.6,4.6 8.9,5.7 7.9,5.1 6.9,5.7 7.2,4.6 6.3,3.85 7.45,3.75"
              fill="#FFCC00"
            />
          </>
        )}

        {region === "Filipina" && (
          <>
            <rect x="0" y="0" width="24" height="8" fill="#0038A8" />
            <rect x="0" y="8" width="24" height="8" fill="#CE1126" />
            <polygon points="0,0 11,8 0,16" fill="#FFFFFF" />
            <circle cx="4.2" cy="8" r="1.75" fill="#FCD116" />
            <circle cx="1.6" cy="2.9" r="0.55" fill="#FCD116" />
            <circle cx="1.6" cy="13.1" r="0.55" fill="#FCD116" />
            <circle cx="8.3" cy="8" r="0.55" fill="#FCD116" />
          </>
        )}

        {region === "Thailand" && (
          <>
            <rect x="0" y="0" width="24" height="2.6" fill="#A51931" />
            <rect x="0" y="2.6" width="24" height="2.6" fill="#F4F5F8" />
            <rect x="0" y="5.2" width="24" height="5.6" fill="#2D2A4A" />
            <rect x="0" y="10.8" width="24" height="2.6" fill="#F4F5F8" />
            <rect x="0" y="13.4" width="24" height="2.6" fill="#A51931" />
          </>
        )}

        {region === "Brazil" && (
          <>
            <rect x="0" y="0" width="24" height="16" fill="#009C3B" />
            <polygon points="12,2.1 21.4,8 12,13.9 2.6,8" fill="#FFDF00" />
            <circle cx="12" cy="8" r="3.45" fill="#002776" />
            <path d="M8.8,7.3 Q12,6.4 15.2,8.5" fill="none" stroke="#FFFFFF" strokeWidth="0.7" />
          </>
        )}

        {region === "Russia" && (
          <>
            <rect x="0" y="0" width="24" height="5.35" fill="#FFFFFF" />
            <rect x="0" y="5.35" width="24" height="5.3" fill="#0039A6" />
            <rect x="0" y="10.65" width="24" height="5.35" fill="#D52B1E" />
          </>
        )}

        {region === "Turkey" && (
          <>
            <rect x="0" y="0" width="24" height="16" fill="#E30A17" />
            <circle cx="9.6" cy="8" r="3.9" fill="#FFFFFF" />
            <circle cx="10.75" cy="8" r="3.1" fill="#E30A17" />
            <polygon
              points="15.2,5.85 15.75,7.35 17.35,7.4 16.1,8.35 16.55,9.9 15.2,8.98 13.85,9.9 14.3,8.35 13.05,7.4 14.65,7.35"
              fill="#FFFFFF"
            />
          </>
        )}

        {region === "Vietnam" && (
          <>
            <rect x="0" y="0" width="24" height="16" fill="#DA251D" />
            <polygon
              points="12,3.4 13.25,6.85 16.9,6.95 14,9.15 15.05,12.65 12,10.55 8.95,12.65 10,9.15 7.1,6.95 10.75,6.85"
              fill="#FFFF00"
            />
          </>
        )}
      </g>

      <rect
        x="0.35"
        y="0.35"
        width="23.3"
        height="15.3"
        rx="2.5"
        ry="2.5"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="0.65"
      />
    </svg>
  );
}
