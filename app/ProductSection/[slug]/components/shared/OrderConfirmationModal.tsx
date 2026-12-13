// @/app/ProductSection/[slug]/components/shared/OrderConfirmationModal.tsx
"use client";

import { createPortal } from "react-dom";
import { Loader2, CheckCircle2, CircleDollarSign, Zap, ShieldCheck, RefreshCw } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: any;
  selectedItem: any;
  accId: string;
  selectedPayment: string | null;
  totalPrice: number;
  nominalHemat: number;
  usedCoinsAmount: number;
  estimasiCashback: number;
  memberType: string | null;
  formatRupiah: (num: number) => string;
  isProcessing: boolean;
  handleCheckout: () => void;
  dynamicLabel: string;
  isMounted: boolean;
  uniqueCode: number;
  isLoading: boolean;
  hasError?: boolean;
  onRefresh?: () => void;
}

export default function OrderConfirmationModal(props: ModalProps) {
  const { t } = useI18n();
  const {
    isOpen, onClose, product, selectedItem, accId, selectedPayment,
    totalPrice, nominalHemat, usedCoinsAmount, estimasiCashback,
    memberType, formatRupiah, isProcessing, handleCheckout, dynamicLabel, isMounted,
    uniqueCode, isLoading, hasError, onRefresh
  } = props;

  if (!isOpen || typeof document === "undefined") return null;

  const basePrice = totalPrice; 
  // Gunakan ternary agar Total Bayar tidak muncul sebelum kode unik siap
  // Tampilkan jika: ada kode unik ATAU member ATAU bayar lunas pakai koin/voucher
const finalTotalAmount = (uniqueCode > 0 || (!isLoading && memberType) || (!isLoading && selectedPayment === 'Koin DaPay')) 
  ? (totalPrice + uniqueCode) 
  : null;

  return createPortal(
    <div className="fixed inset-0 z-999 flex items-center justify-center p-2.5 sm:p-3">
      <div className="fixed inset-0 bg-[#02060f]/85 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md max-h-[calc(100dvh-1.25rem)] sm:max-h-[calc(100dvh-1.5rem)] p-[1.5px] rounded-3xl bg-sky-400/20 flex flex-col shadow-[0_24px_60px_rgba(2,10,24,0.9),0_0_28px_rgba(14,165,233,0.18)] overflow-hidden animate-in zoom-in slide-in-from-bottom-8 duration-300 pointer-events-auto">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[100%] animate-[spin_5s_linear_infinite] will-change-transform bg-[conic-gradient(from_0deg,transparent_0deg,rgba(56,189,248,0.22)_60deg,#00e5ff_110deg,#38bdf8_145deg,transparent_190deg,rgba(251,191,36,0.18)_255deg,#fbbf24_295deg,rgba(56,189,248,0.25)_330deg,transparent_360deg)]"
        />

        <div className="relative z-10 w-full flex-1 min-h-0 flex flex-col rounded-[calc(1.5rem-1.5px)] bg-[linear-gradient(180deg,#08172f_0%,#040c1c_100%)] overflow-hidden">
          <div className="shrink-0 px-4 py-3 sm:px-5 sm:py-3.5 border-b border-sky-400/20 bg-[#061329]/95 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight leading-tight">{t("products.order.confirmOrder")}</h3>
            <p className="text-[11px] sm:text-xs font-medium text-slate-400 mt-0.5">{t("products.order.checkDetails")}</p>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 sm:px-5 sm:py-3.5 space-y-2.5 sm:space-y-3">
          <div className="space-y-1.5">
            {[
              { label: t("products.order.product"), val: product?.name },
              { label: t("products.order.item"), val: selectedItem?.label },
              { label: dynamicLabel, val: accId, blue: true },
              { label: t("products.order.paymentMethod"), val: selectedPayment }
            ].map((row, idx) => (
              <div key={idx} className={`flex justify-between items-center py-2 px-3 sm:py-2 sm:px-3.5 rounded-xl border ${row.blue ? 'bg-[#061c3d]/90 border-sky-400/35' : 'bg-[#040b18]/90 border-sky-400/15'}`}>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-400">{row.label}</span>
                <div className="flex items-center gap-2 justify-end ml-3 overflow-hidden">
                  <span className={`text-xs sm:text-[13px] font-bold truncate ${row.blue ? 'text-cyan-300' : 'text-slate-100'}`}>
                    {row.val}
                  </span>
                  {/* Tombol Refresh muncul saat data sukses (👤), proses (⏳), atau gagal (❌) */}
                  {row.label === dynamicLabel && onRefresh && (String(row.val).includes('👤') || String(row.val).includes('⏳') || String(row.val).includes('❌')) && (
                    <button
                      onClick={onRefresh}
                      disabled={isProcessing}
                      className="p-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-cyan-300 transition-all shrink-0 active:scale-95 disabled:opacity-50 cursor-pointer"
                      title={t("products.order.syncData")}
                    >
                      <RefreshCw size={14} className={isProcessing ? "animate-spin" : ""} />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {nominalHemat > 0 && (
              <div className="flex justify-between items-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border bg-orange-500/10 border-orange-500/30 animate-in slide-in-from-top-2">
                <div className="flex flex-col">
                  <span className="text-[11px] sm:text-xs font-semibold text-orange-400 leading-tight">{t("products.financial.totalSavings")}</span>
                  <span className="text-[10px] font-medium text-orange-300/80">{t("products.financial.discountsAndPromo")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="bg-orange-500 text-white p-1 rounded-md"><CircleDollarSign size={13} /></div>
                  <span className="text-xs sm:text-sm font-bold text-orange-300" suppressHydrationWarning>
                    {isMounted ? formatRupiah(nominalHemat) : "..."}
                  </span>
                </div>
              </div>
            )}

            {usedCoinsAmount > 0 && (
              <div className="flex justify-between items-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border bg-[#061c3d]/80 border-amber-400/30 animate-in slide-in-from-top-2">
                <div className="flex flex-col">
                  <span className="text-[11px] sm:text-xs font-semibold leading-none mb-0.5">
                    <span className="text-amber-400">Da</span><span className="text-cyan-300">Pay</span>
                  </span>
                  <span className="text-[10px] font-medium text-sky-200/80">{t("products.financial.coinsUsedForPayment")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="bg-linear-to-br from-[#FFC107] to-[#FF9800] text-white p-1 rounded-md">
                    <Zap size={13} className="fill-current" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-amber-300" suppressHydrationWarning>
                    {isMounted ? `-${formatRupiah(usedCoinsAmount)}` : "..."}
                  </span>
                </div>
              </div>
            )}

            <div className={`flex justify-between items-center px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border transition-all ${memberType === "Special" ? 'bg-sky-500/10 border-sky-400/35' : 'bg-[#040b18]/90 border-sky-400/15 opacity-90'}`}>
              <div className="flex flex-col">
                <span className={`text-[11px] sm:text-xs font-semibold leading-tight ${memberType === "Special" ? 'text-cyan-300' : 'text-slate-400'}`}>
                  {memberType === "Special" ? t("products.financial.yourCashback") : t("products.financial.potentialCashback")}
                </span>
                {memberType !== "Special" && (
                  <span className="text-[10px] font-medium text-sky-400 underline cursor-pointer mt-0.5" onClick={() => window.location.href='/membership'}>
                    {t("products.order.upgradeToSpecial")}
                  </span>
                )}
              </div>
              <div className="flex items-center">
                <span className={`text-xs sm:text-sm font-bold ${memberType === "Special" ? 'text-cyan-300' : 'text-slate-300'}`} suppressHydrationWarning>
                  {isMounted ? `+${formatRupiah(estimasiCashback)}` : ""}
                </span>
                <span className={`font-bold text-[10px] ml-1.5 ${memberType === "Special" ? 'opacity-100' : 'opacity-60'}`}>
                  <span className="text-amber-400">Da</span><span className="text-cyan-300">Pay</span>
                </span>
                {memberType !== "Special" && <ShieldCheck size={13} className="ml-1.5 text-slate-400" />}
              </div>
            </div>
          </div>

          {totalPrice > 0 ? (
            <div className="pt-1 space-y-1.5">
              {/* Rincian Transparansi Harga */}
              <div className="space-y-1 px-1 border-b border-dashed border-sky-400/20 pb-2">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400 font-medium">{t("products.financial.productPrice")}</span>
                  <span className="text-slate-200 font-bold">{isMounted ? formatRupiah(totalPrice + usedCoinsAmount) : "..."}</span>
                </div>

                {usedCoinsAmount > 0 && (
                  <div className="flex justify-between items-center text-[11px] animate-in slide-in-from-top-1">
                    <span className="text-slate-400 font-medium">{t("products.financial.remainingBill")}</span>
                    <span className="text-slate-200 font-bold">{isMounted ? formatRupiah(totalPrice) : "..."}</span>
                  </div>
                )}

              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-400 font-medium">{t("products.financial.serviceFee")}</span>
                {uniqueCode > 0 ? (
                  <span className="text-cyan-300 font-black italic animate-in zoom-in duration-300">
                    +{formatRupiah(uniqueCode)}
                  </span>
                ) : (
                !isProcessing && !isLoading && selectedPayment === 'Koin DaPay' ? (
                  <span className="text-emerald-400 font-black italic animate-in fade-in">
                    {t("products.financial.freeBalanceDeduction")}
                  </span>
                ) : (
                    <div className="flex items-center gap-1">
                      <Loader2 size={10} className="animate-spin text-cyan-400" />
                      <span className="text-cyan-400 italic text-[9px] animate-pulse">{t("products.financial.calculating")}</span>
                    </div>
                  )
                )}
              </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-1 pt-0.5">
                <p className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wide leading-none">{t("products.financial.totalPayment")}</p>
                <h4 className={`text-xl sm:text-2xl font-bold text-cyan-300 tracking-tight leading-none drop-shadow-[0_0_10px_rgba(34,211,238,0.22)] ${finalTotalAmount ? 'animate-in fade-in duration-500' : ''}`} suppressHydrationWarning>
                  {isMounted ? (
                    finalTotalAmount ? formatRupiah(finalTotalAmount) : "..."
                  ) : "..."}
                </h4>
              </div>
            </div>
          ) : (
            <div className="pt-1 animate-in zoom-in duration-500">
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 flex flex-col items-center">
                <p className="text-[10px] font-semibold text-emerald-400 mb-1 text-center w-full">{t("products.order.paymentMethod")}</p>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <p className="text-base sm:text-lg font-bold text-emerald-300 leading-none">
                    {t("products.payment.paidWithCoins")}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="shrink-0 px-4 py-3 sm:px-5 sm:py-3.5 grid grid-cols-2 gap-2.5 sm:gap-3 border-t border-sky-400/15 bg-[#040c1c]/95">
          <button type="button" onClick={onClose} className="py-2.5 sm:py-3 bg-[#05142b]/95 hover:bg-[#081d3d] text-slate-200 rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer border border-sky-400/25 hover:border-cyan-400/50">{t("products.order.cancel")}</button>
          <button
            type="button"
            disabled={isProcessing || isLoading || hasError || (!memberType && uniqueCode === 0 && selectedPayment !== 'Koin DaPay')}
            onClick={handleCheckout}
            className={`py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${(isProcessing || isLoading || hasError || (!memberType && uniqueCode === 0 && selectedPayment !== 'Koin DaPay')) ? 'bg-[#05142b]/80 text-slate-500 cursor-not-allowed border border-sky-400/15' : 'bg-[linear-gradient(180deg,#027bff_0%,#0052ef_55%,#0042c7_100%)] hover:brightness-110 border border-[#00e5ff] text-white shadow-[0_0_20px_rgba(0,229,255,0.42),inset_0_1px_1px_rgba(186,230,253,0.45)] active:scale-95 cursor-pointer'}`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="animate-spin" size={16} /> 
                {t("products.order.processingOrder")}
              </>
            ) : isLoading || (!memberType && uniqueCode === 0 && selectedPayment !== 'Koin DaPay') ? (
              // 💡 UI Cerdas: Jika sedang menunggu kode unik atau cek nama, berikan info tunggu yang ramah
              <>
                <Loader2 className="animate-spin" size={16} /> 
                {t("products.order.pleaseWait")}
              </>
            ) : hasError ? (
              t("products.order.checkYourId")
            ) : t("products.order.confirmOrder")}
          </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
