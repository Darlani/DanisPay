"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { HelpCircle, ShieldCheck, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

type GameGuideKey =
  | "crossfire"
  | "mlbb"
  | "arenaBreakout"
  | "aov"
  | "au2"
  | "beTheKing"
  | "hok"
  | "wildrift"
  | "freefire"
  | "pubg"
  | "codm"
  | "fortnite"
  | "valorant"
  | "pointblank"
  | "genshin"
  | "honkaiImpact3"
  | "honkai"
  | "growtopia"
  | "harryPotter"
  | "heroesEvolved"
  | "identityV"
  | "kingsChoice"
  | "laplaceM"
  | "lifeAfter"
  | "lol"
  | "lordsMobile"
  | "metalSlug"
  | "fcMobile"
  | "fgo"
  | "footballMaster2"
  | "monopoly"
  | "muOrigin3"
  | "onePunchMan"
  | "ragnarokM"
  | "ragnarokOrigin"
  | "ragnarokTwilight"
  | "revelation"
  | "coinmaster"
  | "candycrush"
  | "royalmatch"
  | "sausageMan"
  | "sealMSea"
  | "segaFootball"
  | "whiteout"
  | "pokemongo"
  | "brawlstars"
  | "minecraft"
  | "default";

const GAME_GUIDE_RULES: ReadonlyArray<{ keywords: readonly string[]; key: GameGuideKey }> = [
  { keywords: ["crossfire"], key: "crossfire" },
  { keywords: ["wild rift"], key: "wildrift" },
  { keywords: ["league of legends"], key: "lol" },
  { keywords: ["mobile legends", "mlbb", "legends"], key: "mlbb" },
  { keywords: ["arena breakout"], key: "arenaBreakout" },
  { keywords: ["arena of valor", "aov"], key: "aov" },
  { keywords: ["au2 mobile", "au2"], key: "au2" },
  { keywords: ["be the king"], key: "beTheKing" },
  { keywords: ["honor of kings", "hok"], key: "hok" },
  { keywords: ["free fire"], key: "freefire" },
  { keywords: ["pubg"], key: "pubg" },
  { keywords: ["call of duty", "codm"], key: "codm" },
  { keywords: ["fortnite"], key: "fortnite" },
  { keywords: ["valorant"], key: "valorant" },
  { keywords: ["point blank"], key: "pointblank" },
  { keywords: ["genshin"], key: "genshin" },
  { keywords: ["growtopia"], key: "growtopia" },
  { keywords: ["harry potter", "magic awakened"], key: "harryPotter" },
  { keywords: ["heroes evolved"], key: "heroesEvolved" },
  { keywords: ["honkai impact"], key: "honkaiImpact3" },
  { keywords: ["honkai"], key: "honkai" },
  { keywords: ["identity v"], key: "identityV" },
  { keywords: ["kings choice", "king's choice"], key: "kingsChoice" },
  { keywords: ["laplace m"], key: "laplaceM" },
  { keywords: ["lifeafter", "life after"], key: "lifeAfter" },
  { keywords: ["lords mobile"], key: "lordsMobile" },
  { keywords: ["metal slug"], key: "metalSlug" },
  { keywords: ["fc mobile", "ea sports fc"], key: "fcMobile" },
  { keywords: ["fate/grand order", "fate grand order", "fgo"], key: "fgo" },
  { keywords: ["football master 2", "football master"], key: "footballMaster2" },
  { keywords: ["monopoly"], key: "monopoly" },
  { keywords: ["mu origin 3", "mu origin"], key: "muOrigin3" },
  { keywords: ["one punch man"], key: "onePunchMan" },
  { keywords: ["ragnarok m", "eternal love"], key: "ragnarokM" },
  { keywords: ["ragnarok origin"], key: "ragnarokOrigin" },
  { keywords: ["ragnarok twilight"], key: "ragnarokTwilight" },
  { keywords: ["revelation"], key: "revelation" },
  { keywords: ["coin master"], key: "coinmaster" },
  { keywords: ["candy crush"], key: "candycrush" },
  { keywords: ["royal match"], key: "royalmatch" },
  { keywords: ["sausage man"], key: "sausageMan" },
  { keywords: ["seal m"], key: "sealMSea" },
  { keywords: ["football club champions", "sega football"], key: "segaFootball" },
  { keywords: ["whiteout survival"], key: "whiteout" },
  { keywords: ["pokemon go", "pokémon go"], key: "pokemongo" },
  { keywords: ["brawl stars"], key: "brawlstars" },
  { keywords: ["minecraft"], key: "minecraft" },
];

function resolveGameGuideKey(productName: string): GameGuideKey {
  const lower = productName.toLowerCase();
  const matched = GAME_GUIDE_RULES.find((rule) =>
    rule.keywords.some((kw) => lower.includes(kw))
  );
  return matched ? matched.key : "default";
}

const GAME_GUIDE_IMAGES: Partial<Record<GameGuideKey, string>> = {
  mlbb: "/Panduan/panduan_MLBB.webp",
  arenaBreakout: "/Panduan/panduan_ArenaBreakout.webp",
  aov: "/Panduan/panduan_ArenaOfValor.webp",
  au2: "/Panduan/panduan_AU2Mobile.webp",
  beTheKing: "/Panduan/panduan_BeTheKing.webp",
  brawlstars: "/Panduan/panduan_BrawlStars.webp",
  codm: "/Panduan/panduan_CallOfDutyMobile.webp",
  candycrush: "/Panduan/panduan_CandyCrushSaga.webp",
  coinmaster: "/Panduan/panduan_CoinMaster.webp",
  crossfire: "/Panduan/panduan_Crossfire.webp",
  fcMobile: "/Panduan/panduan_FCMobile.webp",
  fgo: "/Panduan/panduan_FateGrandOrder.webp",
  footballMaster2: "/Panduan/panduan_FootballMaster2.webp",
  fortnite: "/Panduan/panduan_Fortnite.webp",
  freefire: "/Panduan/panduan_FreeFire.webp",
  genshin: "/Panduan/panduan_GenshinImpact.webp",
  growtopia: "/Panduan/panduan_Growtopia.webp",
  harryPotter: "/Panduan/panduan_HarryPotterMagicAwakened.webp",
  heroesEvolved: "/Panduan/panduan_HeroesEvolved.webp",
  honkaiImpact3: "/Panduan/panduan_HonkaiImpact3.webp",
  honkai: "/Panduan/panduan_HonkaiStarRail.webp",
  hok: "/Panduan/panduan_HonorOfKings.webp",
  identityV: "/Panduan/panduan_IdentityV.webp",
  kingsChoice: "/Panduan/panduan_KingsChoice.webp",
  laplaceM: "/Panduan/panduan_LaplaceM.webp",
  lifeAfter: "/Panduan/panduan_LifeAfterCredits.webp",
  lol: "/Panduan/panduan_LeagueOfLegends.webp",
  lordsMobile: "/Panduan/panduan_LordsMobile.webp",
  metalSlug: "/Panduan/panduan_MetalSlugAwakening.webp",
  monopoly: "/Panduan/panduan_MonopolyGo.webp",
  muOrigin3: "/Panduan/panduan_MUOrigin3.webp",
  onePunchMan: "/Panduan/panduan_OnePunchMan.webp",
  pointblank: "/Panduan/panduan_PointBlank.webp",
  pubg: "/Panduan/panduan_PUBGMobile.webp",
  ragnarokM: "/Panduan/panduan_RagnarokMEternalLove.webp",
  ragnarokOrigin: "/Panduan/panduan_RagnarokOrigin.webp",
  ragnarokTwilight: "/Panduan/panduan_RagnarokTwilight.webp",
  revelation: "/Panduan/panduan_RevelationInfiniteJourney.webp",
  royalmatch: "/Panduan/panduan_RoyalMatch.webp",
  sausageMan: "/Panduan/panduan_SausageMan.webp",
  sealMSea: "/Panduan/panduan_SealMSea.webp",
  segaFootball: "/Panduan/panduan_SegaFootballClubChampions.webp",
  wildrift: "/Panduan/panduan_WildRift.webp",
};

interface GameIdGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  idLabel: string;
}

/**
 * Cyber Navy modal presenting game-specific instructions to locate the account ID.
 */
export default function GameIdGuideModal({
  isOpen,
  onClose,
  productName,
  idLabel,
}: GameIdGuideModalProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const gameKey = resolveGameGuideKey(productName);
  const guideImage = GAME_GUIDE_IMAGES[gameKey];

  if (guideImage) {
    return createPortal(
      <div className="fixed inset-0 z-999 flex items-center justify-center p-3 sm:p-4">
        <div
          className="fixed inset-0 bg-[#02060f]/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={onClose}
        />

        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("products.gameGuide.modalTitle", { label: idLabel })}
          className="relative z-10 w-fit max-w-[min(92vw,420px)] sm:max-w-135 md:max-w-150 max-h-[calc(100dvh-1.5rem)] p-[1.5px] rounded-2xl sm:rounded-3xl bg-sky-400/35 flex flex-col shadow-[0_24px_60px_rgba(2,10,24,0.92),0_0_28px_rgba(14,165,233,0.2)] overflow-hidden animate-in zoom-in-95 duration-200 pointer-events-auto"
        >
          <div className="relative z-10 rounded-[calc(1rem-1.5px)] sm:rounded-[calc(1.5rem-1.5px)] bg-[#040c1c] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={guideImage}
              alt={t("products.gameGuide.modalSubtitle", {
                label: idLabel,
                product: productName,
              })}
              className="block w-full max-h-[74dvh] sm:max-h-[78dvh] h-auto object-contain"
            />

            <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-20">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-1.5 sm:px-7 sm:py-2 rounded-full bg-[linear-gradient(180deg,#027bff_0%,#0052ef_55%,#0042c7_100%)] hover:brightness-110 text-white font-bold text-[11px] sm:text-xs shadow-[0_4px_16px_rgba(2,10,24,0.65)] active:scale-95 transition-all whitespace-nowrap cursor-pointer"
              >
                {t("products.gameGuide.understood")}
              </button>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  }

  const exampleText = t(`products.gameGuide.games.${gameKey}.example`);
  const steps = [
    t(`products.gameGuide.games.${gameKey}.step1`, { product: productName }),
    t(`products.gameGuide.games.${gameKey}.step2`, { product: productName }),
    t(`products.gameGuide.games.${gameKey}.step3`, { product: productName }),
  ];

  return createPortal(
    <div className="fixed inset-0 z-999 flex items-center justify-center p-2.5 sm:p-3">
      <div
        className="fixed inset-0 bg-[#02060f]/85 backdrop-blur-md animate-in fade-in duration-200"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-id-guide-title"
        className="relative z-10 w-full max-w-md max-h-[calc(100dvh-1.25rem)] sm:max-h-[calc(100dvh-1.5rem)] p-[1.5px] rounded-3xl bg-sky-400/25 flex flex-col shadow-[0_24px_60px_rgba(2,10,24,0.9),0_0_28px_rgba(14,165,233,0.18)] overflow-hidden animate-in zoom-in-95 duration-200 pointer-events-auto"
      >
        <div className="relative z-10 w-full flex-1 min-h-0 flex flex-col rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(180deg,#08172f_0%,#040c1c_100%)] overflow-hidden">
          {/* Header */}
          <div className="shrink-0 px-4 py-3 sm:px-5 sm:py-3.5 border-b border-sky-400/20 bg-[#061329]/95 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-cyan-300 shrink-0">
                <HelpCircle size={17} />
              </div>
              <div className="min-w-0">
                <h3
                  id="game-id-guide-title"
                  className="text-sm sm:text-base font-bold text-slate-100 tracking-tight truncate"
                >
                  {t("products.gameGuide.modalTitle", { label: idLabel })}
                </h3>
                <p className="text-[11px] font-medium text-slate-400 truncate">
                  {t("products.gameGuide.modalSubtitle", {
                    label: idLabel,
                    product: productName,
                  })}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("products.gameGuide.closeAria")}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-sky-500/15 transition-colors cursor-pointer shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 sm:px-5 sm:py-4 space-y-3.5">
            {/* Example Format Box */}
            <div className="rounded-xl bg-[#061c3d]/85 border border-sky-400/35 px-3.5 py-2.5 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300/90 block">
                {t("products.gameGuide.exampleFormatLabel")}
              </span>
              <p className="text-xs sm:text-[13px] font-mono font-bold text-cyan-300 wrap-break-word">
                {exampleText}
              </p>
            </div>

            {/* Numbered Steps */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                {t("products.gameGuide.stepsTitle")}
              </h4>
              <ol className="space-y-2">
                {steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 bg-[#040b18]/90 border border-sky-400/15 rounded-xl px-3 py-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-sky-500/20 border border-sky-400/40 text-cyan-300 text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-xs text-slate-200 leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Security Note */}
            <div className="flex items-start gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 text-[11px] text-emerald-200/90 leading-relaxed">
              <ShieldCheck size={15} className="text-emerald-400 shrink-0 mt-0.5" />
              <span>{t("products.gameGuide.securityNote")}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="shrink-0 px-4 py-3 sm:px-5 sm:py-3.5 border-t border-sky-400/15 bg-[#040c1c]/95">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-[linear-gradient(180deg,#027bff_0%,#0052ef_55%,#0042c7_100%)] hover:brightness-110 border border-[#00e5ff] text-white font-bold text-xs sm:text-sm shadow-[0_0_16px_rgba(0,229,255,0.35)] active:scale-98 transition-all cursor-pointer"
            >
              {t("products.gameGuide.understood")}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
