"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Tag } from "lucide-react";
import DaPayCyberFrame from "@/components/dapay/DaPayCyberFrame";
import { safeFetch } from '@/utils/apiHelper';
import { useI18n } from "@/lib/i18n/context";

interface ContactAndPromoProps {
  step4Ref: React.RefObject<HTMLDivElement | null>;
  email: string; // Ganti waNumber jadi email
  setEmail: (val: string) => void; // Ganti setWaNumber jadi setEmail
  promoCode: string;
  setPromoCode: (val: string) => void;
  isPromoApplied: boolean;
  setIsPromoApplied: (val: boolean) => void;
  checkPromo: (code: string) => Promise<{ success: boolean; amount?: number; message?: string }>;
}

export default function ContactAndPromoSection(props: ContactAndPromoProps) {
  const { t } = useI18n();
// Ambil checkPromo dari props
  const {
    step4Ref, email, setEmail, promoCode, setPromoCode,
    isPromoApplied, setIsPromoApplied, checkPromo // <-- Panggil di sini
  } = props;

  const [isShake, setIsShake] = useState(false);

  // 🚀 GANTI FUNGSI INI TOTAL:
  const handleApplyPromo = async () => {
    if (!promoCode) return alert(t("products.contact.enterPromoAlert"));

    // Langsung tembak ke otak utama di page.tsx, jangan fetch sendiri!
    const result = await checkPromo(promoCode);

    if (result.success) {
      alert(t("products.contact.promoSuccessAlert"));
      setIsShake(false);
    } else {
      setIsShake(true);
      setTimeout(() => setIsShake(false), 2000);
      alert(result.message || t("products.contact.promoInvalidAlert"));
    }
  };

return (
    <div ref={step4Ref} className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">

      {/* STEP 4: ALAMAT EMAIL */}
      <DaPayCyberFrame
        variant="step"
        stepNumber={4}
        stepTitle={t("products.contact.emailTitle")}
        stepSubtitle={t("products.contact.emailSubtitle")}
        stepShowGoldStep
        stepShowBottomLeftGoldBars
        stepHeaderCompact
        className="h-fit"
        contentClassName="p-3.5 pb-7 sm:p-5 sm:pb-7"
      >
        <div className="relative group">
          <Mail
            size={15}
            strokeWidth={2}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-cyan-400/85 group-focus-within:text-cyan-300 transition-colors"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("products.contact.emailPlaceholder")}
            className="w-full bg-[#041022]/90 border border-sky-400/40 hover:border-sky-400/65 focus:border-cyan-300 focus:shadow-[0_0_16px_rgba(34,211,238,0.25),inset_0_0_10px_rgba(14,165,233,0.12)] py-2.5 pl-9 sm:pl-10 pr-3 sm:py-3 sm:pr-4 rounded-xl outline-none font-semibold text-xs sm:text-sm text-white transition-all placeholder:text-slate-400/80"
          />
        </div>
        <p className="mt-2 ml-1 text-[10px] sm:text-[11px] font-medium text-slate-300/90 italic leading-snug wrap-break-word">
          {t("products.contact.emailHelper")}
        </p>
      </DaPayCyberFrame>

      {/* STEP 5: KODE PROMO */}
      <DaPayCyberFrame
        variant="step"
        stepNumber={5}
        stepTitle={t("products.contact.promoTitle")}
        stepSubtitle={t("products.contact.promoSubtitle")}
        stepShowGoldStep
        stepShowBottomLeftGoldBars
        stepHeaderCompact
        className="h-fit"
        contentClassName="p-3.5 pb-7 sm:p-5 sm:pb-7"
      >
        <div className="flex gap-2 min-w-0">
          <div className="relative flex-1 min-w-0 group">
            <Tag
              size={14}
              strokeWidth={2}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-cyan-400/85 group-focus-within:text-cyan-300 transition-colors"
            />
            <input
              type="text"
              value={promoCode}
              onChange={(e) => {
                setPromoCode(e.target.value.toUpperCase());
                setIsPromoApplied(false);
                setIsShake(false);
              }}
              placeholder={t("products.contact.promoPlaceholder")}
              className={`w-full py-2.5 pl-9 sm:pl-10 pr-8 sm:py-3 rounded-xl outline-none font-black text-xs sm:text-sm text-white uppercase tracking-widest transition-all border placeholder:text-slate-400/80 ${
                isShake
                  ? "animate-shake border-rose-500 bg-rose-950/30"
                  : isPromoApplied
                    ? "border-emerald-400 bg-emerald-950/30 shadow-[0_0_14px_rgba(52,211,153,0.22)]"
                    : "bg-[#041022]/90 border-sky-400/40 hover:border-sky-400/65 focus:border-cyan-300 focus:shadow-[0_0_16px_rgba(34,211,238,0.25),inset_0_0_10px_rgba(14,165,233,0.12)]"
              }`}
            />
            {isPromoApplied && (
              <CheckCircle2 size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400 animate-in zoom-in" />
            )}
          </div>
          <button
            type="button"
            onClick={handleApplyPromo}
            className="bg-[linear-gradient(180deg,#027bff_0%,#0052ef_55%,#0042c7_100%)] hover:brightness-110 border border-[#00e5ff]/85 text-white px-3.5 sm:px-5 rounded-xl font-black text-[10px] sm:text-[11px] uppercase tracking-wider transition-all active:scale-95 shadow-[0_0_14px_rgba(0,229,255,0.4),inset_0_1px_1px_rgba(186,230,253,0.4)] shrink-0 cursor-pointer"
          >
            {t("products.contact.applyPromo")}
          </button>
        </div>
        <p className={`mt-2 ml-1 text-[10px] sm:text-[11px] font-medium leading-snug wrap-break-word ${isShake ? "text-rose-400" : isPromoApplied ? "text-emerald-400" : "text-slate-300/90"}`}>
          {isShake
            ? t("products.contact.promoInvalid")
            : isPromoApplied
              ? t("products.contact.promoSuccess")
              : t("products.contact.promoOptional")}
        </p>
      </DaPayCyberFrame>

    </div>
  );
}
