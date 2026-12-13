// @/app/ProductSection/[slug]/components/shared/OrderConfirmationModal.tsx
"use client";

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

  if (!isOpen) return null;

  const basePrice = totalPrice; 
  // Gunakan ternary agar Total Bayar tidak muncul sebelum kode unik siap
  // Tampilkan jika: ada kode unik ATAU member ATAU bayar lunas pakai koin/voucher
const finalTotalAmount = (uniqueCode > 0 || (!isLoading && memberType) || (!isLoading && selectedPayment === 'Koin DaPay')) 
  ? (totalPrice + uniqueCode) 
  : null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose} />

      <div className="relative z-101 bg-[#0e101a] border border-violet-500/25 w-full max-w-md rounded-4xl shadow-2xl overflow-hidden animate-in zoom-in slide-in-from-bottom-8 duration-300 pointer-events-auto">
        <div className="p-5 sm:p-6 border-b border-[#23263b] bg-[#141726] text-center sm:text-left">
          <h3 className="text-xl font-bold text-slate-100 tracking-tight">{t("products.order.confirmOrder")}</h3>
          <p className="text-xs font-medium text-slate-400 mt-1">{t("products.order.checkDetails")}</p>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            {[
              { label: t("products.order.product"), val: product?.name },
              { label: t("products.order.item"), val: selectedItem?.label },
              { label: dynamicLabel, val: accId, blue: true },
              { label: t("products.order.paymentMethod"), val: selectedPayment }
            ].map((row, idx) => (
              <div key={idx} className={`flex justify-between items-center py-3 px-4 rounded-xl border ${row.blue ? 'bg-violet-500/10 border-violet-500/30' : 'bg-[#08090f] border-[#23263b]'}`}>
                <span className="text-xs font-semibold text-slate-400">{row.label}</span>
                <div className="flex items-center gap-2 justify-end ml-4 overflow-hidden">
                  <span className={`text-sm font-bold truncate ${row.blue ? 'text-violet-300' : 'text-slate-100'}`}>
                    {row.val}
                  </span>
                  {/* Tombol Refresh muncul saat data sukses (👤), proses (⏳), atau gagal (❌) */}
                  {row.label === dynamicLabel && onRefresh && (String(row.val).includes('👤') || String(row.val).includes('⏳') || String(row.val).includes('❌')) && (
                    <button
                      onClick={onRefresh}
                      disabled={isProcessing}
                      className="p-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 transition-all shrink-0 active:scale-95 disabled:opacity-50 cursor-pointer"
                      title={t("products.order.syncData")}
                    >
                      <RefreshCw size={14} className={isProcessing ? "animate-spin" : ""} />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {nominalHemat > 0 && (
              <div className="flex justify-between items-center p-4 rounded-xl border bg-orange-500/10 border-orange-500/30 animate-in slide-in-from-top-2">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-orange-400 mb-0.5">{t("products.financial.totalSavings")}</span>
                  <span className="text-[10px] font-medium text-orange-300/80">{t("products.financial.discountsAndPromo")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="bg-orange-500 text-white p-1 rounded-md"><CircleDollarSign size={14} /></div>
                  <span className="text-sm font-bold text-orange-300" suppressHydrationWarning>
                    {isMounted ? formatRupiah(nominalHemat) : "..."}
                  </span>
                </div>
              </div>
            )}

            {usedCoinsAmount > 0 && (
              <div className="flex justify-between items-center p-4 rounded-xl border bg-indigo-500/10 border-indigo-500/30 animate-in slide-in-from-top-2">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold leading-none mb-1">
                    <span className="text-[#FFC107]">Da</span><span className="text-[#3B82F6]">Pay</span>
                  </span>
                  <span className="text-[10px] font-medium text-indigo-300">{t("products.financial.coinsUsedForPayment")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="bg-linear-to-br from-[#FFC107] to-[#FF9800] text-white p-1 rounded-md">
                    <Zap size={14} className="fill-current" />
                  </div>
                  <span className="text-sm font-bold text-indigo-300" suppressHydrationWarning>
                    {isMounted ? `-${formatRupiah(usedCoinsAmount)}` : "..."}
                  </span>
                </div>
              </div>
            )}

            <div className={`flex justify-between items-center p-4 rounded-xl border transition-all ${memberType === "Special" ? 'bg-violet-500/10 border-violet-500/30' : 'bg-[#08090f] border-[#23263b] opacity-90'}`}>
              <div className="flex flex-col">
                <span className={`text-xs font-semibold ${memberType === "Special" ? 'text-violet-300' : 'text-slate-400'}`}>
                  {memberType === "Special" ? t("products.financial.yourCashback") : t("products.financial.potentialCashback")}
                </span>
                {memberType !== "Special" && (
                  <span className="text-[10px] font-medium text-blue-400 underline cursor-pointer mt-0.5" onClick={() => window.location.href='/membership'}>
                    {t("products.order.upgradeToSpecial")}
                  </span>
                )}
              </div>
              <div className="flex items-center">
                <span className={`text-sm font-bold ${memberType === "Special" ? 'text-violet-300' : 'text-slate-300'}`} suppressHydrationWarning>
                  {isMounted ? `+${formatRupiah(estimasiCashback)}` : ""}
                </span>
                <span className={`font-bold text-[10px] ml-1.5 ${memberType === "Special" ? 'opacity-100' : 'opacity-60'}`}>
                  <span className="text-[#FFC107]">Da</span><span className="text-[#3B82F6]">Pay</span>
                </span>
                {memberType !== "Special" && <ShieldCheck size={14} className="ml-2 text-slate-400" />}
              </div>
            </div>
          </div>

          {totalPrice > 0 ? (
            <div className="pt-2 space-y-2">
              {/* Rincian Transparansi Harga */}
              <div className="space-y-1 px-1 border-b border-dashed border-[#23263b] pb-2 mb-2">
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
                  <span className="text-blue-400 font-black italic animate-in zoom-in duration-300">
                    +{formatRupiah(uniqueCode)}
                  </span>
                ) : (
                !isProcessing && !isLoading && selectedPayment === 'Koin DaPay' ? (
                  <span className="text-emerald-400 font-black italic animate-in fade-in">
                    {t("products.financial.freeBalanceDeduction")}
                  </span>
                ) : (
                    <div className="flex items-center gap-1">
                      <Loader2 size={10} className="animate-spin text-blue-400" />
                      <span className="text-blue-400 italic text-[9px] animate-pulse">{t("products.financial.calculating")}</span>
                    </div>
                  )
                )}
              </div>
              </div>

          <div>
              <p className="text-xs font-semibold text-slate-400 mb-1 leading-none">{t("products.financial.totalPayment")}</p>
              <h4 className={`text-2xl font-bold text-blue-400 tracking-tight leading-none ${finalTotalAmount ? 'animate-in fade-in duration-500' : ''}`} suppressHydrationWarning>
                {isMounted ? (
                  finalTotalAmount ? formatRupiah(finalTotalAmount) : "..."
                ) : "..."}
              </h4>
            </div>
            </div>
          ) : (
            <div className="pt-2 animate-in zoom-in duration-500">
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 flex flex-col items-center">
                <p className="text-[10px] font-semibold text-emerald-400 mb-1 text-center w-full">{t("products.order.paymentMethod")}</p>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <p className="text-lg font-bold text-emerald-300 leading-none">
                    {t("products.payment.paidWithCoins")}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-5 sm:p-6 pt-0 grid grid-cols-2 gap-3">
          <button type="button" onClick={onClose} className="py-3.5 bg-[#161826] hover:bg-[#1e2136] text-slate-300 rounded-xl font-bold text-sm transition-all active:scale-95 cursor-pointer border border-[#2a2e48]">{t("products.order.cancel")}</button>
          <button
            type="button"
            disabled={isProcessing || isLoading || hasError || (!memberType && uniqueCode === 0 && selectedPayment !== 'Koin DaPay')}
            onClick={handleCheckout}
            className={`py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${(isProcessing || isLoading || hasError || (!memberType && uniqueCode === 0 && selectedPayment !== 'Koin DaPay')) ? 'bg-[#161826] text-slate-500 cursor-not-allowed border border-[#23263b]' : 'bg-linear-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-lg shadow-violet-950/50 active:scale-95 cursor-pointer'}`}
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
  );
}
