// @/app/ProductSection/[slug]/components/shared/StickyBottomBar.tsx
"use client";

import { Zap, Loader2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

interface StickyProps {
  selectedItemId: string | null;
  selectedItem: any;
  totalPrice: number;
  formatRupiah: (num: number) => string;
  isReadyToCheckout: boolean;
  setIsModalOpen: (val: boolean) => void;
  nominalHemat: number;
  usedCoinsAmount: number;
  estimasiCashback: number;
  currentUser: any;
  memberType: string | null;
  isMounted: boolean;
  onCheckInquiry?: () => Promise<boolean>;
  isChecking?: boolean;
  isLoading?: boolean;
  onPreCheckout?: () => Promise<void>;
  onIncompleteClick?: () => void;
}

export default function StickyBottomBar(props: StickyProps) {
  const { t } = useI18n();
  const {
    selectedItemId, selectedItem, totalPrice, formatRupiah, isReadyToCheckout,
    setIsModalOpen, nominalHemat, usedCoinsAmount, estimasiCashback,
    currentUser, memberType, isMounted, onCheckInquiry, isChecking, isLoading, onPreCheckout,
    onIncompleteClick,
  } = props;

  const handleBuyClick = async () => {
    if (onCheckInquiry) {
      const isValid = await onCheckInquiry();
      if (!isValid) return;
    }

    if (onPreCheckout) {
      await onPreCheckout();
    } else {
      setIsModalOpen(true);
    }
  };

  if (!selectedItemId || !selectedItem) return null;

  const DaPayWordmark = () => (
    <span className="font-black italic ml-1">
      <span className="text-amber-400">Da</span>
      <span className="text-cyan-300">Pay</span>
    </span>
  );

  const CashbackBox = ({ text, amount }: { text: string; amount: number }) => (
    <div className="flex items-center bg-[#061c3d]/90 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-full border border-sky-400/35 shadow-[0_0_10px_rgba(14,165,233,0.16)] animate-in zoom-in max-w-full min-w-0">
      <div className="bg-amber-400 rounded-full p-0.5 mr-1.5 sm:mr-2 shadow-[0_0_6px_rgba(251,191,36,0.5)] shrink-0">
        <Zap size={8} className="text-[#041022] fill-current sm:w-2.5 sm:h-2.5" />
      </div>
      <span className="text-cyan-100 font-bold text-[clamp(8px,2.4cqw,11px)] leading-tight flex flex-wrap items-center gap-x-1 min-w-0" suppressHydrationWarning>
        <span>{text}</span>
        <span>{formatRupiah(amount)}</span>
        <DaPayWordmark />
      </span>
    </div>
  );

  const DiskonKoinDisplay = () => (
    <>
      {usedCoinsAmount > 0 && (
        <div className="flex flex-col items-center border-r border-sky-400/20 pr-2 sm:pr-3 mr-1 sm:mr-2 shrink min-w-0 animate-in zoom-in">
          <span className="text-amber-400 font-black text-[clamp(7.5px,2cqw,9.5px)] uppercase mb-0.5 leading-none flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
            <Zap size={8} className="fill-current sm:w-2.5 sm:h-2.5 shrink-0" /> {t("products.common.useCoins")}
          </span>
          <span className="text-amber-300 font-black text-[clamp(9px,2.5cqw,13px)] leading-none whitespace-nowrap" suppressHydrationWarning>
            -{formatRupiah(usedCoinsAmount)}
          </span>
        </div>
      )}
      {nominalHemat > 0 && (
        <div className="flex flex-col items-center border-r border-sky-400/20 pr-2 sm:pr-3 mr-1 sm:mr-2 shrink min-w-0 animate-in zoom-in">
          <span className="text-cyan-400 font-black text-[clamp(7.5px,2cqw,9.5px)] uppercase mb-0.5 leading-none whitespace-nowrap">
            {t("products.common.youSave")}
          </span>
          <span className="text-cyan-200 font-black text-[clamp(9px,2.5cqw,13px)] leading-none whitespace-nowrap" suppressHydrationWarning>
            {formatRupiah(nominalHemat)}
          </span>
        </div>
      )}
    </>
  );

  const renderContent = () => {
    if (!isMounted) return null;

    if (!currentUser) {
      return (
        <div className="flex flex-wrap items-center justify-end md:justify-center gap-y-1 animate-in fade-in w-full min-w-0">
          <DiskonKoinDisplay />
          <div className="flex flex-col items-end md:items-center gap-1 min-w-0 max-w-full">
            <button
              type="button"
              onClick={() => { window.location.href = "/login"; }}
              className="text-cyan-300 font-bold text-[clamp(8px,2.3cqw,11px)] uppercase tracking-wider hover:text-cyan-200 hover:underline leading-none cursor-pointer whitespace-nowrap"
            >
              {t("products.common.loginNow")}
            </button>
            <CashbackBox text={t("products.financial.getCashback")} amount={estimasiCashback} />
          </div>
        </div>
      );
    }

    if (memberType !== "Special") {
      return (
        <div className="flex flex-wrap items-center justify-end md:justify-center gap-y-1 animate-in fade-in w-full min-w-0">
          <DiskonKoinDisplay />
          <div className="hidden lg:flex flex-col items-start min-w-fit shrink-0 mr-3">
            <span className="text-cyan-300 font-black text-[10px] uppercase leading-none">
              {t("products.common.affiliateMember")}
            </span>
            <span className="text-slate-400 font-medium text-[9px] italic leading-tight mt-0.5">
              {t("products.common.checkCommission")}
            </span>
          </div>
          <button
            type="button"
            onClick={() => { window.location.href = "/dashboard/user"; }}
            className="flex flex-col items-end md:items-center gap-1 active:scale-95 transition-transform min-w-0 max-w-full cursor-pointer"
          >
            <span className="text-amber-300 font-black text-[clamp(7.5px,2.2cqw,10px)] uppercase leading-none whitespace-nowrap">
              {t("products.common.upgradeMember")}
            </span>
            <CashbackBox text={t("products.financial.cashback")} amount={estimasiCashback} />
          </button>
        </div>
      );
    }

    return (
      <div className="flex flex-wrap items-center justify-end md:justify-center gap-y-1 animate-in zoom-in w-full min-w-0">
        <DiskonKoinDisplay />
        <div className="flex flex-col items-end md:items-center leading-none min-w-0 max-w-full">
          <span className="text-cyan-300 font-black text-[clamp(8px,2.3cqw,11px)] uppercase italic tracking-widest mb-1 whitespace-nowrap">
            {t("products.common.congrats")}
          </span>
          <CashbackBox text={t("products.financial.getCashback")} amount={estimasiCashback} />
        </div>
      </div>
    );
  };

  const canSubmit = isReadyToCheckout && !isChecking && !isLoading;
  const canGuideIncomplete = !isReadyToCheckout && !isChecking && !isLoading && Boolean(onIncompleteClick);

  return (
    <div className="sticky bottom-20 sm:bottom-4 z-40 w-full flex justify-center pointer-events-none mt-10 mb-4 animate-in slide-in-from-bottom-10 duration-500">
      <div className="@container pointer-events-auto w-[96%] max-w-5xl bg-[linear-gradient(180deg,rgba(8,23,47,0.96)_0%,rgba(4,12,28,0.97)_100%)] backdrop-blur-xl border border-sky-400/45 shadow-[0_14px_45px_rgba(2,10,24,0.85),0_0_24px_rgba(14,165,233,0.2)] rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 md:pl-4 md:pr-3 flex flex-col md:flex-row items-center justify-between gap-2.5 md:gap-3 relative overflow-hidden">
        {/* Specular top cyan hairline glow matching DaPay cyber panels */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px left-10 right-10 h-px bg-linear-to-r from-transparent via-cyan-300/90 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px left-8 w-24 h-px bg-linear-to-r from-amber-400/80 via-amber-300/60 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-cyan-400/8 to-transparent" />

        {/* BAGIAN ATAS (Mobile/Zoom) / KIRI & TENGAH (Desktop) */}
        <div className="flex w-full md:w-auto flex-1 items-center justify-between gap-2 sm:gap-3 relative z-10 min-w-0">
          {/* HARGA & INFO */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
            <div className="w-10 h-10 lg:w-11 lg:h-11 relative hidden md:flex items-center justify-center shrink-0 rounded-full bg-[linear-gradient(145deg,#081d3e_0%,#030d1e_100%)] border-2 border-amber-400/80 shadow-[0_0_16px_rgba(251,191,36,0.3),inset_0_1px_4px_rgba(56,189,248,0.25)]">
              <div className="flex flex-col items-center justify-center leading-none">
                <Zap size={13} className="text-amber-400 fill-amber-400 mb-0.5" />
                <span className="font-black text-[8px] italic tracking-tight">
                  <span className="text-amber-300">Da</span>
                  <span className="text-cyan-300">Pay</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col min-w-0">
              <span className="text-slate-300/90 font-bold text-[clamp(8px,2.2cqw,10px)] uppercase tracking-wider mb-0.5 whitespace-nowrap">
                {t("products.financial.totalPayment")}
              </span>
              <span
                className="text-cyan-300 font-black text-[clamp(13px,4cqw,22px)] leading-none whitespace-nowrap drop-shadow-[0_0_10px_rgba(34,211,238,0.25)]"
                suppressHydrationWarning
              >
                {isMounted ? formatRupiah(totalPrice) : "..."}
              </span>
              <span className="text-slate-400 font-medium text-[clamp(8.5px,2.3cqw,10.5px)] mt-0.5 truncate max-w-[38cqw] md:max-w-48">
                {selectedItem.label}
              </span>
            </div>
          </div>

          {/* KONTEN TENGAH (Cashback/Koin/Affiliasi) */}
          <div className="flex justify-end md:justify-center items-center min-w-0 shrink">
            {renderContent()}
          </div>
        </div>

        {/* TOMBOL AKSI CTA */}
        <button
          type="button"
          disabled={!canSubmit && !canGuideIncomplete}
          onClick={() => {
            if (canSubmit) {
              void handleBuyClick();
            } else if (canGuideIncomplete && onIncompleteClick) {
              onIncompleteClick();
            }
          }}
          className={`relative z-10 w-full md:w-auto px-5 md:px-7 lg:px-9 py-2.5 md:py-3.5 rounded-full border flex items-center justify-center gap-2 shrink-0 transition-all duration-200 ${
            canSubmit
              ? "bg-[linear-gradient(180deg,#027bff_0%,#0052ef_55%,#0042c7_100%)] hover:brightness-110 border-[#00e5ff] text-white shadow-[0_0_20px_rgba(0,229,255,0.48),inset_0_1px_1px_rgba(186,230,253,0.45)] active:scale-95 cursor-pointer"
              : canGuideIncomplete
              ? "bg-[#05142b]/95 border-sky-400/35 text-slate-200 hover:border-cyan-400/75 hover:bg-[#081d3d] hover:text-white active:scale-95 cursor-pointer"
              : "bg-[#05142b]/90 border-sky-400/20 text-slate-400 cursor-not-allowed"
          }`}
        >
          <span className="font-black text-[clamp(11px,2.8cqw,14px)] uppercase tracking-wide whitespace-nowrap">
            {isChecking
              ? t("products.order.checkingId")
              : isLoading
              ? t("products.order.processing")
              : isReadyToCheckout
              ? t("products.order.buyNow")
              : t("products.order.completeData")}
          </span>
          {canSubmit && <Zap size={14} className="fill-white shrink-0" />}
          {(isChecking || isLoading) && <Loader2 size={14} className="animate-spin sm:w-4 sm:h-4 shrink-0" />}
        </button>
      </div>
    </div>
  );
}
