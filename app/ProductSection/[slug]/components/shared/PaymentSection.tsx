"use client";

import { useEffect } from "react";
import DaPayCyberFrame from "@/components/dapay/DaPayCyberFrame";
import DaPayViewMoreButton from "@/components/dapay/DaPayViewMoreButton";
import { isPaymentAllowed } from "@/utils/LogicPembayaran";
import { useI18n } from "@/lib/i18n/context";

interface PaymentSectionProps {
  step3Ref: React.RefObject<HTMLDivElement | null>;
  step4Ref: React.RefObject<HTMLDivElement | null>;
  currentUser: any;
  useCoins: boolean;
  setUseCoins: (val: boolean) => void;
  usedCoinsAmount: number;
  userCoins: number;
  isMounted: boolean;
  formatRupiah: (num: number) => string;
  dbPayments: any[];
  showAllPayment: boolean;
  setShowAllPayment: (val: boolean) => void;
  selectedPayment: string | null;
  setSelectedPayment: (method: string | null) => void;
  totalPrice: number;
  productName: string;
  scrollToNext: (ref: React.RefObject<HTMLDivElement | null>) => void;
}

/** Stacked gold coins vector icon matching the Step 3 DaPay Coins mockup. */
function DaPayCoinStackIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 drop-shadow-[0_2px_6px_rgba(245,158,11,0.35)]"
    >
      {/* Bottom coin */}
      <ellipse cx="18" cy="25.5" rx="11.5" ry="4.5" fill="#b45309" />
      <rect x="6.5" y="21" width="23" height="4.5" fill="#d97706" />
      <ellipse cx="18" cy="21" rx="11.5" ry="4.5" fill="#fbbf24" stroke="#92400e" strokeWidth="0.8" />
      {/* Middle coin */}
      <rect x="6.5" y="16" width="23" height="4.2" fill="#d97706" />
      <ellipse cx="18" cy="16" rx="11.5" ry="4.5" fill="#fcd34d" stroke="#b45309" strokeWidth="0.8" />
      {/* Top coin */}
      <rect x="6.5" y="10.8" width="23" height="4.2" fill="#f59e0b" />
      <ellipse cx="18" cy="10.8" rx="11.5" ry="4.5" fill="#fde047" stroke="#d97706" strokeWidth="0.9" />
      <ellipse cx="18" cy="10.8" rx="7.8" ry="2.7" fill="none" stroke="#d97706" strokeOpacity="0.45" strokeWidth="0.9" />
      <path d="M18 9.1v3.4M16.3 10.8h3.4" stroke="#b45309" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

interface PaymentMethodCardProps {
  name: string;
  displayName?: string;
  logoUrl?: string;
  subtitle: string;
  isMaintenance: boolean;
  isAllowed: boolean;
  isSelected: boolean;
  formattedPrice: string;
  bestBadgeLabel?: string;
  onSelect: () => void;
}

function PaymentMethodCard({
  name,
  displayName,
  logoUrl,
  subtitle,
  isMaintenance,
  isAllowed,
  isSelected,
  formattedPrice,
  bestBadgeLabel,
  onSelect,
}: PaymentMethodCardProps) {
  const disabled = !isAllowed || isMaintenance;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onSelect}
      className={`group flex items-center p-3 sm:p-4 rounded-2xl border transition-all min-h-20 sm:min-h-22 animate-in fade-in duration-300 relative overflow-hidden w-full ${
        disabled
          ? "opacity-45 cursor-not-allowed bg-[#030b18] border-slate-800 grayscale"
          : isSelected
          ? "border-cyan-300 bg-sky-500/15 ring-1 ring-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.22)] cursor-pointer"
          : "border-sky-400/25 bg-[#041022]/90 hover:border-cyan-400/65 hover:bg-[#071a36] cursor-pointer"
      }`}
    >
      {bestBadgeLabel && (
        <div className="absolute top-0 right-0 bg-linear-to-r from-amber-300 via-amber-400 to-amber-500 text-[#041022] text-[8px] font-black px-2.5 py-0.5 rounded-bl-xl shadow-sm uppercase tracking-wider z-10 pointer-events-none">
          {bestBadgeLabel}
        </div>
      )}

      <div className="w-20 h-12 sm:w-24 sm:h-14 rounded-xl bg-white border border-sky-400/20 flex items-center justify-center p-2 overflow-hidden shrink-0 shadow-sm">
        <img
          src={logoUrl || "/default-logo.png"}
          alt={name}
          className="max-w-full max-h-full object-contain transition-transform group-hover:scale-105"
        />
      </div>
      <div className="ml-4 sm:ml-5 text-left flex-1 min-w-0">
        <p
          className={`text-sm font-black tracking-tight truncate ${
            disabled ? "text-slate-500" : isSelected ? "text-cyan-300" : "text-slate-100"
          }`}
        >
          {displayName || name}
        </p>
        <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mt-1">
          {isMaintenance ? <span className="text-rose-400 font-black">{subtitle}</span> : subtitle}
        </p>
      </div>
      <div className="text-right shrink-0 ml-2">
        <p
          className={`text-[11px] sm:text-sm font-black ${
            disabled ? "text-slate-600" : isSelected ? "text-cyan-200" : "text-white"
          }`}
        >
          {formattedPrice}
        </p>
      </div>
    </button>
  );
}

function SectionHeading({ label }: { label: string }) {
  return (
    <p className="text-[11px] font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2 ml-1">
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
      <span>{label}</span>
    </p>
  );
}

export default function PaymentSection(props: PaymentSectionProps) {
  const { t, locale } = useI18n();
  const {
    step3Ref, step4Ref, currentUser, useCoins, setUseCoins, usedCoinsAmount,
    userCoins, isMounted, formatRupiah, dbPayments, showAllPayment,
    setShowAllPayment, selectedPayment, setSelectedPayment, totalPrice,
    productName, scrollToNext,
  } = props;

  const sortActivePayments = (list: any[]) => {
    if (!list) return [];
    return [...list].sort((a, b) => {
      const isAAllowed = isPaymentAllowed(a.name, productName, totalPrice, a);
      const isBAllowed = isPaymentAllowed(b.name, productName, totalPrice, b);
      return isAAllowed === isBAllowed ? 0 : isAAllowed ? -1 : 1;
    });
  };

  // Auto-select Koin DaPay hanya jika lunas penuh pakai koin
  useEffect(() => {
    if (totalPrice === 0 && usedCoinsAmount > 0 && selectedPayment !== "Koin DaPay") {
      setSelectedPayment("Koin DaPay");
    } else if ((totalPrice > 0 || usedCoinsAmount === 0) && selectedPayment === "Koin DaPay") {
      setSelectedPayment(null);
    }
  }, [totalPrice, usedCoinsAmount, selectedPayment, setSelectedPayment]);

  const coinsActive = Boolean(useCoins && currentUser?.id);
  const coinsTitleSuffix = t("products.payment.coinsTitle").replace(/^DaPay\s+/i, "");

  return (
    <DaPayCyberFrame
      variant="step"
      sectionRef={step3Ref}
      stepNumber={3}
      stepTitle={t("products.payment.title")}
      stepSubtitle={t("products.payment.subtitle")}
      stepShowGoldStep={false}
      contentClassName="p-4 sm:p-6 space-y-6"
    >
      {/* Kontainer DaPay Coins */}
      <div
        className={`rounded-2xl px-3.5 py-3.5 sm:px-5 sm:py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-2.5 relative overflow-visible border transition-all animate-in fade-in ${
          coinsActive
            ? "bg-[#071b38]/95 border-cyan-300/80 shadow-[0_0_18px_rgba(34,211,238,0.22)]"
            : "bg-[#041022]/90 border-sky-400/30 shadow-[inset_0_1px_0_rgba(56,189,248,0.08)]"
        }`}
      >
        {/* Ribbon PILIHAN TERBAIK di pojok kanan atas */}
        <div className="pointer-events-none absolute -top-2.5 right-3 sm:right-4 z-10 rounded-full bg-linear-to-r from-amber-300 via-amber-400 to-amber-500 px-3 py-0.5 text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-[#041022] shadow-[0_0_12px_rgba(251,191,36,0.45)]">
          {t("products.payment.bestPayment")}
        </div>

        {/* Sisi Kiri: Ikon tumpukan koin + Judul & Saldo */}
        <div className="flex items-center gap-3 sm:gap-3.5 flex-1 min-w-0">
          <DaPayCoinStackIcon />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[14px] sm:text-[15px] leading-tight tracking-tight">
                <span className="italic font-black text-amber-400">DaPay</span>{" "}
                <span className="font-bold text-white">{coinsTitleSuffix}</span>
              </span>
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <p className="text-slate-300/90 text-[11px] sm:text-xs font-medium leading-tight truncate" suppressHydrationWarning>
                {isMounted
                  ? t("products.payment.remainingCoins", {
                      coins: (currentUser?.id ? userCoins : 0).toLocaleString(locale === "en" ? "en-US" : "id-ID"),
                      rupiah: formatRupiah(currentUser?.id ? userCoins : 0),
                    })
                  : "0"}
              </p>
              {currentUser?.id && useCoins && usedCoinsAmount > 0 && (
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-400/40 px-2 py-0.5 rounded-full font-bold animate-in fade-in shadow-sm shrink-0">
                  -{formatRupiah(usedCoinsAmount)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Sisi Kanan: Pill Wajib Login + Switch */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {!currentUser?.id && (
            <span className="rounded-full bg-[#06224e]/95 border border-sky-400/50 px-3 sm:px-3.5 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-sky-200 shadow-[0_0_10px_rgba(14,165,233,0.2)] whitespace-nowrap">
              {t("products.payment.mustLogin")}
            </span>
          )}

          <button
            type="button"
            aria-label={t("products.payment.coinsTitle")}
            onClick={() => currentUser?.id && setUseCoins(!useCoins)}
            disabled={!currentUser?.id || userCoins <= 0}
            className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-all duration-300 shrink-0 ${
              coinsActive
                ? "bg-linear-to-r from-blue-600 to-cyan-500 border-cyan-300/80 shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                : "bg-[#1a2942] border-sky-400/20"
            } ${!currentUser?.id || userCoins <= 0 ? "opacity-75 cursor-not-allowed" : "cursor-pointer"}`}
          >
            <span
              className={`inline-block h-4.5 w-4.5 transform rounded-full bg-slate-200 shadow-sm transition duration-300 ${
                coinsActive ? "translate-x-5.5 bg-white" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Daftar Metode Bayar (hanya jika masih ada sisa nominal > 0) */}
      {totalPrice > 0 && (
        <>
          {dbPayments
            ?.filter((p) => p.name.toUpperCase().includes("QRIS"))
            .map((pay) => {
              const isMaintenance = pay.is_maintenance === true;
              const isAllowed = isPaymentAllowed(pay.name, productName, totalPrice, pay);
              return (
                <div key={pay.id} className="space-y-3">
                  <SectionHeading label={t("products.payment.recommendedMethod")} />
                  <PaymentMethodCard
                    name={pay.name}
                    logoUrl={pay.logo_url}
                    subtitle={isMaintenance ? t("products.payment.maintenance") : t("products.payment.instantProcess")}
                    isMaintenance={isMaintenance}
                    isAllowed={isAllowed}
                    isSelected={selectedPayment === pay.name}
                    formattedPrice={formatRupiah(totalPrice)}
                    bestBadgeLabel={t("products.payment.bestPayment")}
                    onSelect={() => {
                      setSelectedPayment(pay.name);
                      scrollToNext(step4Ref);
                    }}
                  />
                </div>
              );
            })}

          <div className="space-y-3">
            <SectionHeading label={t("products.payment.ewallet")} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {sortActivePayments(
                dbPayments?.filter((p) => {
                  const n = p.name.toUpperCase();
                  const isVA = n.includes("VA") || n.includes("VIRTUAL ACCOUNT");
                  const isRetail = ["ALFAMART", "INDOMARET", "LAWSON", "ALFAMIDI"].some((r) => n.includes(r));
                  const isTransfer = n.includes("TRANSFER") || n.includes("ATM BERSAMA") || n.includes("MANUAL");
                  const isQRIS = n.includes("QRIS");
                  return !isVA && !isRetail && !isTransfer && !isQRIS;
                })
              ).map((pay, index) => {
                if (index >= 4 && !showAllPayment) return null;
                const isMaintenance = pay.is_maintenance === true;
                const isAllowed = isPaymentAllowed(pay.name, productName, totalPrice, pay);
                const internalMethods = ["DANA", "OVO", "GOPAY", "SHOPEEPAY", "LINKAJA", "ISAKU", "I.SAKU", "SAKUKU"];
                const finalMethodName = internalMethods.includes(pay.name.toUpperCase()) ? `${pay.name} Sesama` : pay.name;

                return (
                  <PaymentMethodCard
                    key={pay.id}
                    name={pay.name}
                    logoUrl={pay.logo_url}
                    subtitle={
                      isMaintenance
                        ? t("products.payment.maintenance")
                        : !isAllowed
                        ? t("products.payment.limitReached")
                        : t("products.payment.instantProcessLabel")
                    }
                    isMaintenance={isMaintenance}
                    isAllowed={isAllowed}
                    isSelected={selectedPayment === finalMethodName}
                    formattedPrice={formatRupiah(totalPrice)}
                    bestBadgeLabel={pay.name.toUpperCase().includes("QRIS") ? t("products.payment.bestPayment") : undefined}
                    onSelect={() => {
                      setSelectedPayment(finalMethodName);
                      scrollToNext(step4Ref);
                    }}
                  />
                );
              })}
            </div>
          </div>
        </>
      )}

      {!showAllPayment && totalPrice > 0 && (
        <DaPayViewMoreButton
          label={t("products.payment.viewAllMethods")}
          onClick={() => setShowAllPayment(true)}
        />
      )}

      {showAllPayment && totalPrice > 0 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
          {[
            {
              title: t("products.payment.virtualAccount"),
              subtitleOk: t("products.payment.autoCheck"),
              filter: (n: string) => n.includes("VA") || n.includes("VIRTUAL ACCOUNT"),
            },
            {
              title: t("products.payment.retailOutlet"),
              subtitleOk: t("products.payment.cashierPayment"),
              filter: (n: string) => ["ALFAMART", "INDOMARET", "LAWSON", "ALFAMIDI"].some((r) => n.includes(r)),
            },
            {
              title: t("products.payment.manualTransfer"),
              subtitleOk: t("products.payment.manualConfirm"),
              filter: (n: string) => n.includes("TRANSFER") || n.includes("ATM BERSAMA") || n.includes("MANUAL"),
            },
          ].map((group) => (
            <div key={group.title} className="space-y-3">
              <SectionHeading label={group.title} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {sortActivePayments(dbPayments?.filter((p) => group.filter(p.name.toUpperCase()))).map((pay) => {
                  const isMaintenance = pay.is_maintenance === true;
                  const isAllowed = isPaymentAllowed(pay.name, productName, totalPrice, pay);
                  return (
                    <PaymentMethodCard
                      key={pay.id}
                      name={pay.name}
                      logoUrl={pay.logo_url}
                      subtitle={
                        isMaintenance
                          ? t("products.payment.maintenance")
                          : !isAllowed
                          ? t("products.payment.limitReached")
                          : group.subtitleOk
                      }
                      isMaintenance={isMaintenance}
                      isAllowed={isAllowed}
                      isSelected={selectedPayment === pay.name}
                      formattedPrice={formatRupiah(totalPrice)}
                      onSelect={() => {
                        setSelectedPayment(pay.name);
                        scrollToNext(step4Ref);
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </DaPayCyberFrame>
  );
}
