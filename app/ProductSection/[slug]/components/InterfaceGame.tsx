"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import {
  Info, ChevronRight, CheckCircle2, ShoppingCart,
  ShieldCheck, CircleDollarSign, Loader2, Award,
  HelpCircle, User
} from "lucide-react";

// IMPORT KOMPONEN SHARED
import OrderConfirmationModal from "./shared/OrderConfirmationModal";
import GameIdGuideModal from "./shared/GameIdGuideModal";
import StickyBottomBar from "./shared/StickyBottomBar";
import PaymentSection from "./shared/PaymentSection";
import ContactAndPromoSection from "./shared/ContactAndPromoSection";
import DaPayNominalCard from "@/components/dapay/DaPayNominalCard";
import DaPayAmbientBackground from "@/components/dapay/DaPayAmbientBackground";
import DaPayCyberFrame from "@/components/dapay/DaPayCyberFrame";
import DaPayRegionFlag, { getRegionCode } from "@/components/dapay/DaPayRegionFlag";
import DaPayViewMoreButton from "@/components/dapay/DaPayViewMoreButton";
import { useI18n } from "@/lib/i18n/context";

interface InterfaceGameProps {
  product: any;
  selectedItemId: string | null;
  setSelectedItemId: (id: string | null) => void;
  selectedPayment: string | null;
  setSelectedPayment: (method: string | null) => void;
  accId: string;
  setAccId: (val: string) => void;
  zoneId: string;
  setZoneId: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  promoCode: string;
  setPromoCode: (val: string) => void;
  showAllPayment: boolean;
  setShowAllPayment: (val: boolean) => void;
  showAllItems: boolean;
  setShowAllItems: (val: boolean) => void;
  isModalOpen: boolean;
  setIsModalOpen: (val: boolean) => void;
  totalPrice: number;
  formatRupiah: (num: number) => string;
  handleCheckout: () => void;
  isPromoApplied: boolean;
  setIsPromoApplied: (val: boolean) => void;
  checkPromo: (inputCode: string) => Promise<{ success: boolean; amount?: number }>;
  basePrice: number;
  currentUser: any;
  memberType: string | null;
  estimasiCashback: number;
  isMounted: boolean;
  userCoins: number;
  useCoins: boolean;
  setUseCoins: (val: boolean) => void;
  usedCoinsAmount: number;
  isMaintenanceDigiflazz?: boolean;
  isAdmin: boolean;
  dbPayments: any[];
  uniqueCode: number;
  isLoading: boolean;
  onPreCheckout: () => Promise<void>;
}

const ACCOUNT_ID_LABEL_RULES: ReadonlyArray<{ keywords: readonly string[]; label: string }> = [
  { keywords: ["crossfire"], label: "Player ID" },
  { keywords: ["league of legends", "valorant"], label: "Riot ID" },
  { keywords: ["mobile legends", "mlbb", "royal match"], label: "User ID" },
  { keywords: ["arena breakout", "arena of valor", "free fire", "honor of kings", "heroes evolved", "honkai impact", "identity v", "kings choice", "king's choice", "candy crush", "whiteout survival", "metal slug", "undawn"], label: "Player ID" },
  { keywords: ["call of duty", "genshin", "honkai", "fc mobile", "tower of fantasy", "one punch man"], label: "UID" },
  { keywords: ["pubg", "sausage man", "ragnarok m"], label: "Character ID" },
  { keywords: ["point blank"], label: "Zepetto ID" },
  { keywords: ["coin master"], label: "Device ID" },
  { keywords: ["fortnite"], label: "Epic Games ID" },
  { keywords: ["pokemon go", "pokémon go"], label: "Trainer Code" },
  { keywords: ["brawl stars"], label: "Player Tag" },
  { keywords: ["minecraft"], label: "Username / Email" },
  { keywords: ["growtopia"], label: "GrowID" },
  { keywords: ["lords mobile"], label: "IGG ID" },
  { keywords: ["stumble guys"], label: "Username" },
  { keywords: ["super sus"], label: "Space ID" },
  { keywords: ["zepeto"], label: "ZEPETO ID" },
  { keywords: ["state of survival"], label: "Chief ID" },
  { keywords: ["ragnarok origin"], label: "Secret Code" },
  { keywords: ["ragnarok twilight", "football club champions", "sega football"], label: "Account ID" },
  { keywords: ["revelation"], label: "Role ID" },
  { keywords: ["seal m"], label: "CSCODE" },
];

function resolveAccountIdLabel(productName: string): string {
  const lower = productName.toLowerCase();
  const matched = ACCOUNT_ID_LABEL_RULES.find((rule) =>
    rule.keywords.some((kw) => lower.includes(kw))
  );
  return matched ? matched.label : "User ID";
}

// 💡 MESIN PENYARING NAMA DI FRONTEND (Testing Gratis Tanpa Potong Saldo!)
function formatGameName(rawName: string): string {
  if (!rawName) return "Pelanggan Valid";
  const safeRaw = String(rawName);

  // 1. Tangkap Format MLBB (Username ... / Region ...)
  const mlMatch = safeRaw.match(/(?:Username|Nickname|Nama)\s*[:=]?\s*(.*?)\s*(?:\/|\||-)\s*(?:Region|Reg|Server|Zone)\s*[:\-=]?\s*([a-zA-Z0-9]+)/i);
  if (mlMatch) {
    const nick = mlMatch[1].trim();
    const reg = mlMatch[2].trim().toUpperCase();
    let regionName = reg === 'ID' ? 'Indonesia' : reg === 'SG' ? 'Singapura' : reg === 'MY' ? 'Malaysia' : reg;
    return `${nick} - Region: ${regionName}`;
  }

  // 2. Tangkap Format Free Fire dari SN (ID 12345 / Nickname) -> Mencegah tabrakan
  const ffMatch = safeRaw.match(/(?:ID|User ID)\s*\d+\s*(?:\/|\||-)\s*(.*)/i);
  if (ffMatch && !safeRaw.toLowerCase().includes('username')) {
    let nick = ffMatch[1].trim();
    nick = nick.replace(/(?:Tgl|Tanggal|SN|Waktu|Server|Zone|Region|Reg)[\s:=].*$/gi, '').trim();
    return nick || "Pelanggan Valid";
  }

  // 3. Tangkap format "ID-Nickname-Region"
  const dashMatch = safeRaw.match(/(?:ID\s*)?\d+\s*-\s*(.*?)\s*-\s*([a-zA-Z]{2,5})$/i);
  if (dashMatch) {
    return dashMatch[1].trim() + " - Region: " + dashMatch[2].trim().toUpperCase();
  }

  // 4. Fallback bersih-bersih standar
  let clean = safeRaw
    .replace(/(?:Tgl|Tanggal|SN|Waktu|Server|Zone|Region|Reg)[\s:=].*$/gi, '')
    .replace(/(?:,|\/|\|).*$/g, '')
    .replace(/Sukses Cek ID\.|Nickname:|Nama:|Username:|Tujuan:|ID:|User:/gi, '')
    .replace(/^[-\s]+|[-\s]+$/g, '');

  return clean || safeRaw;
}

export default function InterfaceGame(props: InterfaceGameProps) {
  const { t } = useI18n();
  const {
    product, selectedItemId, setSelectedItemId, selectedPayment, setSelectedPayment,
    accId, setAccId, zoneId, setZoneId, email, setEmail, promoCode, setPromoCode,
    showAllPayment, setShowAllPayment, showAllItems, setShowAllItems,
    isModalOpen, setIsModalOpen, totalPrice, formatRupiah, handleCheckout,
    isPromoApplied, setIsPromoApplied, checkPromo, basePrice, currentUser, memberType,
    estimasiCashback, isMounted, userCoins, useCoins, setUseCoins,
    usedCoinsAmount, isMaintenanceDigiflazz, isAdmin, dbPayments, uniqueCode, isLoading, onPreCheckout
  } = props;

  const [isProcessing, setIsProcessing] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("");

  // State khusus Navigasi Bertingkat (FF & MLBB)
  const [advRegion, setAdvRegion] = useState("Indonesia");
  const [advCategory, setAdvCategory] = useState("Diamond");
  const [advSubCategory, setAdvSubCategory] = useState("Semua");

  // State untuk Cek ID Game
  const [isChecking, setIsChecking] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // 💡 STATE RIWAYAT NOMOR (LOCAL STORAGE)
  const [historyList, setHistoryList] = useState<string[]>([]);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`dapay_history_game_${product?.name}`);
      if (saved) setHistoryList(JSON.parse(saved));
    }
  }, [product?.name]);

  const saveToHistory = (acc: string, zone: string) => {
    if (!acc) return;
    const val = zone ? `${acc}|${zone}` : acc;
    const saved = JSON.parse(localStorage.getItem(`dapay_history_game_${product?.name}`) || "[]");
    const updated = [val, ...saved.filter((x: string) => x !== val)].slice(0, 3); // Maksimal 3
    localStorage.setItem(`dapay_history_game_${product?.name}`, JSON.stringify(updated));
    setHistoryList(updated);
  };

  // 💡 AMBIL SEMUA SKU "CEK USERNAME" SEBAGAI AMUNISI AUTO-RETRY
  const inquirySkus = useMemo(() => {
    if (!product?.items) return [];
    return product.items
      .filter((item: any) => String(item.label || item.name || "").toLowerCase().includes("cek username"))
      .map((item: any) => item.sku); // Ambil array SKU-nya saja
  }, [product?.items]);

  // 💡 Tambahkan isPolling agar sistem tahu ini jemput bola antrean atau refresh manual biasa
  const handleInquiryGame = async (forceRefresh = false, isPolling = false) => {
    if (inquirySkus.length === 0) return true;
    if (!accId || accId.length < 3) { setErrorMsg(t("products.ppob.idTooShort")); return false; }

    // 💡 CEK LIMIT REFRESH MANUAL (Bypass/Abaikan limit jika ini adalah aksi Jemput Bola)
    if (forceRefresh && !isPolling) {
      const today = new Date().toDateString();
      const limitData = JSON.parse(localStorage.getItem('dapay_refresh_limit') || "{}");
      if (limitData.date === today && limitData.count >= 3) {
        alert(t("products.game.refreshLimitAlert"));
        return false;
      }
    }

    const cacheKey = `dapay_inquiry_${product?.name}_${accId}_${zoneId}`;

    // 💡 SMART CACHE (Expired 7 Hari) - Hanya jalan jika tidak di-refresh manual
    if (!forceRefresh) {
      const cachedData = localStorage.getItem(cacheKey);
      if (cachedData) {
        try {
          const { name, timestamp } = JSON.parse(cachedData);
          const isExpired = Date.now() - timestamp > 7 * 24 * 60 * 60 * 1000; // 7 Hari

          if (!isExpired) {
            setCustomerName(name);
            return true; // Lolos jika belum 7 hari
          } else {
            localStorage.removeItem(cacheKey); // Hapus jika basi
          }
        } catch (e) {
          // Kompatibilitas jika cache lama masih format teks biasa
          setCustomerName(cachedData);
          return true;
        }
      }
    }

    setIsChecking(true);
    setErrorMsg("");
    setCustomerName("");

    try {
      const res = await fetch('/api/digiflazz/prabayar/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_id: zoneId ? `${accId}${zoneId}` : accId,
          skus: inquirySkus,
          category: product.category || 'game',
          game_name: product.name // 💡 Kirim nama game untuk server-side lock
        })
      });
      const result = await res.json();

      if (res.ok && (result.data?.customerName || result.data?.customer_name)) {
        const rawName = result.data.customerName || result.data.customer_name;

        // 💡 PERCANTIK FORMAT TEKS TEPAT SEBELUM DITAMPILKAN KE LAYAR
        const cleanName = formatGameName(rawName);

        setCustomerName(cleanName);

        // 1. Simpan nama dan timestamp untuk umur 7 hari
        localStorage.setItem(cacheKey, JSON.stringify({ name: cleanName, timestamp: Date.now() }));

        // 2. Simpan nomor ke History
        saveToHistory(accId, zoneId);

        // 3. Tambah hitungan spam refresh harian (Hanya tambah jika BUKAN jemput bola)
        if (forceRefresh && !isPolling) {
          const today = new Date().toDateString();
          const limitData = JSON.parse(localStorage.getItem('dapay_refresh_limit') || "{}");
          const currentCount = limitData.date === today ? limitData.count : 0;
          localStorage.setItem('dapay_refresh_limit', JSON.stringify({ date: today, count: currentCount + 1 }));
        }

        return true;
      } else {
        setErrorMsg(result.message || t("products.game.inquiryFailed"));
        return false;
      }
    } catch (err) {
      setErrorMsg(t("products.game.verificationFailed"));
      return false;
    } finally {
      setIsChecking(false);
    }
  };

  // Jalankan cek otomatis di latar belakang saat Modal Terbuka
  useEffect(() => {
    if (isModalOpen && inquirySkus.length > 0 && !customerName && !errorMsg && !isChecking) {
      handleInquiryGame();
    }
  }, [isModalOpen]);

  // 💡 JEMPUT BOLA OTOMATIS: Lakukan Polling setiap 5 detik jika status sedang Antrean (⏳)
  useEffect(() => {
    let interval: NodeJS.Timeout;
    // 🚀 Tambahkan deteksi 'Pending' agar setara dengan logika UI di bawah
    if (isModalOpen && (errorMsg.includes('antrean') || errorMsg.includes('Pending')) && !isChecking) {
      interval = setInterval(() => {
        // forceRefresh = true, isPolling = true (Maka limit 3x sehari akan di-bypass!)
        handleInquiryGame(true, true);
      }, 5000); // 5000 ms = 5 detik
    }
    return () => clearInterval(interval);
  }, [isModalOpen, errorMsg, isChecking]);

  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);
  const step4Ref = useRef<HTMLDivElement>(null);
  const accInputRef = useRef<HTMLInputElement>(null);
  const zoneInputRef = useRef<HTMLInputElement>(null);

  const selectedItem = product.items.find((item: any) => String(item.id) === String(selectedItemId));
  const nominalHemat = (basePrice - totalPrice) - usedCoinsAmount;

  const availableSubBrands = useMemo(() => {
    if (!product?.items) return [];
    const brands = [...new Set(product.items.map((item: any) => item.sub_brand).filter(Boolean))];
    return (brands as string[]).sort((a, b) => {
      if (a.toLowerCase().includes("diamond")) return -1;
      if (b.toLowerCase().includes("diamond")) return 1;
      return 0;
    });
  }, [product?.items]);

  useEffect(() => {
    if (availableSubBrands.length > 0 && activeTab === "") {
      setActiveTab(availableSubBrands[0]);
    }
  }, [availableSubBrands, activeTab]);

  // --- MESIN LOGIKA AUTO-HIDE TABS MULTI-TIER (FF & MLBB) ---
  const processedItems = useMemo(() => {
    if (!product?.items) return [];

    // Hilangkan item Cek Username dari UI
    const visibleItems = product.items.filter((item: any) =>
      !String(item.label || item.name || "").toLowerCase().includes("cek username")
    );

    const isFreeFire = product?.name?.toLowerCase().includes('free fire');
    const isMLBB = product?.name?.toLowerCase().includes('mobile legends') || product?.name?.toLowerCase().includes('mlbb');

    return visibleItems.map((item: any) => {
      const name = String(item.label || item.name || "").toLowerCase();
      let region = "Indonesia";
      let category = "Diamond"; // Default
      let subCat = "Semua";

      // 1. DETEKSI REGION UMUM
      if (name.includes("singapura") || name.includes("singapore")) region = "Singapura";
      else if (name.includes("malaysia")) region = "Malaysia";
      else if (name.includes("global")) region = "Global";
      else if (name.includes("filipina") || name.includes("philippines")) region = "Filipina";
      else if (name.includes("thailand")) region = "Thailand";
      else if (name.includes("brazil")) region = "Brazil";
      else if (name.includes("russia")) region = "Russia";
      else if (name.includes("turkey")) region = "Turkey";
      else if (name.includes("vietnam")) region = "Vietnam";

      // 2. KATEGORI KHUSUS FREE FIRE
      if (isFreeFire) {
        if (name.includes("membership") || name.includes("mingguan") || name.includes("bulanan")) category = "Membership";
        else if (name.includes("level up pass")) category = "Level Up Pass";

        if (category === "Membership") {
          if (name.includes("+")) subCat = "+ Diamond";
          else if (name.match(/x2|x3|x4|x5/)) subCat = "Paket Multiplier";
          else subCat = "Reguler";
        }
      }
      // 3. KATEGORI KHUSUS MOBILE LEGENDS
      else if (isMLBB) {
        if (name.includes("pass") || name.includes("starlight") || name.includes("member") || name.includes("bundle")) category = "Membership & Pass";

        if (category === "Membership & Pass") {
          if (name.includes("weekly")) {
            if (name.match(/2x|3x|4x|5x/)) subCat = "Paket Multiplier";
            else subCat = "Weekly Pass";
          }
          else if (name.includes("starlight")) subCat = "Starlight";
          else if (name.includes("twilight")) subCat = "Twilight Pass";
          else if (name.includes("coupon")) subCat = "Coupon Pass";
          else if (name.includes("monthly")) subCat = "Monthly Pass";
          else subCat = "Lainnya";
        }
      }

      return { ...item, advRegion: region, advCategory: category, advSubCategory: subCat, isAdvGame: isFreeFire || isMLBB };
    });
  }, [product?.items, product?.name]);

  // Kalkulasi Tombol Menu yang Tersedia
  const availableRegions = useMemo(() => {
    const regions = new Set(processedItems.filter((i: any) => i.isAdvGame).map((i: any) => i.advRegion).filter(Boolean));
    return ["Indonesia", "Singapura", "Malaysia", "Global", "Filipina", "Thailand", "Brazil", "Russia", "Turkey", "Vietnam"].filter(r => regions.has(r));
  }, [processedItems]);

  const availableCategories = useMemo(() => {
    const categories = new Set(processedItems.filter((i: any) => i.advRegion === advRegion && i.isAdvGame).map((i: any) => i.advCategory));
    return ["Diamond", "Membership", "Level Up Pass", "Membership & Pass", "Bundle"].filter(c => categories.has(c));
  }, [processedItems, advRegion]);

  const availableSubCats = useMemo(() => {
    const subCats = new Set(processedItems.filter((i: any) => i.advRegion === advRegion && i.advCategory === advCategory && i.isAdvGame).map((i: any) => i.advSubCategory));
    const validSubs = ["Reguler", "+ Diamond", "Paket Multiplier", "Weekly Pass", "Starlight", "Twilight Pass", "Coupon Pass", "Monthly Pass", "Lainnya"].filter(sc => subCats.has(sc));
    if (validSubs.length > 0) return ["Semua", ...validSubs];
    return [];
  }, [processedItems, advRegion, advCategory]);

  // Auto-Select untuk menghindari tab kosong
  useEffect(() => { if (availableRegions.length > 0 && !availableRegions.includes(advRegion)) setAdvRegion(availableRegions[0]); }, [availableRegions, advRegion]);
  useEffect(() => { if (availableCategories.length > 0 && !availableCategories.includes(advCategory)) setAdvCategory(availableCategories[0]); }, [availableCategories, advCategory]);
  useEffect(() => { if (availableSubCats.length > 0 && !availableSubCats.includes(advSubCategory)) setAdvSubCategory(availableSubCats[0]); }, [availableSubCats, advSubCategory]);

  // Sinkronisasi tab/kategori aktif saat varian dipilih otomatis dari URL (?sku=...)
  useEffect(() => {
    if (!selectedItemId || !processedItems.length) return;
    const matched = (
      processedItems as Array<{
        id?: string | number;
        isAdvGame?: boolean;
        advRegion?: string;
        advCategory?: string;
        sub_brand?: string;
      }>
    ).find((it) => String(it.id) === String(selectedItemId));
    if (!matched) return;
    if (matched.isAdvGame) {
      if (matched.advRegion) setAdvRegion(matched.advRegion);
      if (matched.advCategory) setAdvCategory(matched.advCategory);
    } else if (matched.sub_brand) {
      setActiveTab(String(matched.sub_brand));
    }
  }, [selectedItemId, processedItems]);

  const filteredItems = useMemo(() => {
    if (!processedItems) return [];

    return processedItems.filter((item: any) => {
      // Filter khusus MLBB dan FF
      if (item.isAdvGame) {
        if (item.advRegion !== advRegion) return false;
        if (item.advCategory !== advCategory) return false;
        if ((item.advCategory === "Membership" || item.advCategory === "Membership & Pass") && advSubCategory !== "Semua" && item.advSubCategory !== advSubCategory) return false;
        return true;
      }

      // Filter Game Default
      if (availableSubBrands.length === 0) return true;
      return String(item.sub_brand).toLowerCase() === String(activeTab).toLowerCase();
    });
  }, [processedItems, activeTab, availableSubBrands, advRegion, advCategory, advSubCategory]);

  const normalizedProductName = (product?.name || "").toLowerCase();
  const isMLBB = normalizedProductName.includes('mobile legends') || normalizedProductName.includes('mlbb');

  const isReadyToCheckout = !!selectedItemId &&
                            accId.length >= 3 &&
                            (!!selectedPayment || totalPrice === 0) &&
                            (!isMLBB || zoneId.length >= 3);

  const scrollToNext = (ref: React.RefObject<HTMLDivElement | null>, block: ScrollLogicalPosition = "center") => {
    if (ref.current) {
      setTimeout(() => {
        ref.current?.scrollIntoView({ behavior: "smooth", block });
      }, 100);
    }
  };

  // Arahkan user saat menekan "Lengkapi Data" ke step 1/2/3 yang masih kurang (abaikan 4 & 5)
  const handleIncompleteAction = () => {
    if (!selectedItemId) {
      scrollToNext(step1Ref, "start");
      return;
    }
    if (accId.length < 3) {
      scrollToNext(step2Ref);
      setTimeout(() => accInputRef.current?.focus({ preventScroll: true }), 420);
      return;
    }
    if (isMLBB && zoneId.length < 3) {
      scrollToNext(step2Ref);
      setTimeout(() => zoneInputRef.current?.focus({ preventScroll: true }), 420);
      return;
    }
    if (!selectedPayment && totalPrice > 0) {
      scrollToNext(step3Ref);
    }
  };

  const getDynamicLabel = () => resolveAccountIdLabel(product.name || "");

  const onConfirmCheckout = () => {
    if (inquirySkus.length > 0 && errorMsg) {
      alert(t("products.game.fixIdAlert", { error: errorMsg }));
      setIsModalOpen(false);
      return;
    }
    saveToHistory(accId, zoneId); // Simpan riwayat jika game tanpa fitur inquiry
    setIsProcessing(true);
    handleCheckout();
  };

  const steps = [
    { id: 1, label: t("products.game.step1Title"), completed: !!selectedItemId },
    { id: 2, label: t("products.game.step2Title"), completed: isMLBB ? accId.length >= 3 && zoneId.length >= 3 : accId.length >= 3 },
    { id: 3, label: t("products.payment.title"), completed: !!selectedPayment },
    { id: 4, label: t("products.contact.emailTitle"), completed: email.includes('@') && email.length > 5 },
    { id: 5, label: t("products.contact.promoTitle"), completed: isPromoApplied },
  ];

  if (!product) return null;

  return (
    <div className="min-h-screen bg-[#040a16] text-slate-100 font-sans tracking-tight relative overflow-x-clip">
      <DaPayAmbientBackground />
      <div className="relative z-10 pb-10">

        <div className="relative z-10 max-w-6xl mx-auto px-4 pt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* KOLOM KIRI (INFO PRODUK & PANDUAN INTERAKTIF RESMI) */}
          <div className="lg:col-span-1 lg:sticky lg:top-24 lg:self-start z-20 space-y-4 relative">
            <DaPayCyberFrame contentClassName="px-5 pt-7 pb-7 sm:px-6 sm:pt-8 sm:pb-8 space-y-5">
              {/* Header: Logo Game (Kiri) + Info Judul & Badge (Kanan) */}
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl object-cover shadow-[0_0_16px_rgba(56,189,248,0.28)] border border-sky-400/45"
                  />
                </div>
                <div className="flex flex-col items-start gap-1.5 min-w-0">
                  <span className="bg-linear-to-r from-sky-500 to-blue-600 border border-sky-300/40 text-white text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider shadow-[0_0_12px_rgba(56,189,248,0.4)]">
                    TOP UP
                  </span>
                  <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight uppercase leading-tight line-clamp-2">
                    {product.name}
                  </h1>
                </div>
              </div>

              {/* Trust Badges: Official Supply & Safe + Money Back Guaranteed */}
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5 pt-0.5">
                {[
                  {
                    key: "official",
                    icon: <ShieldCheck size={14} strokeWidth={2.5} />,
                    iconClass: "bg-amber-500/15 text-amber-400 border-amber-400/45 shadow-[0_0_10px_rgba(245,158,11,0.25)]",
                    label: t("products.common.officialSupplySafe"),
                  },
                  {
                    key: "moneyback",
                    icon: <Award size={14} strokeWidth={2.5} />,
                    iconClass: "bg-sky-500/15 text-sky-400 border-sky-400/45 shadow-[0_0_10px_rgba(56,189,248,0.25)]",
                    label: t("products.common.moneyBackGuaranteed"),
                  },
                ].map((badge) => (
                  <div
                    key={badge.key}
                    className="@container min-w-0 bg-[#0b1c36]/90 rounded-2xl px-2.5 sm:px-3 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-2.5 border border-sky-400/20 shadow-inner overflow-hidden"
                  >
                    <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0 border ${badge.iconClass}`}>
                      {badge.icon}
                    </div>
                    <span className="min-w-0 flex-1 text-[clamp(8.5px,8.2cqw,11px)] font-semibold text-slate-200 leading-tight wrap-break-word">
                      {badge.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Panduan Top Up Interaktif (5 Step Checklist) */}
              <div className="space-y-3.5 pt-1">
                <div className="space-y-2.5">
                  <h3 className="font-extrabold text-sm sm:text-base text-white tracking-tight">
                    {t("products.common.guideTopup")}
                  </h3>
                  <div className="h-px w-full bg-linear-to-r from-sky-400/50 via-sky-500/20 to-transparent" />
                </div>

                <ul className="space-y-3">
                  {steps.map((step) => (
                    <li key={step.id} className="flex items-start gap-3">
                      <span
                        className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 border transition-all ${
                          step.completed
                            ? "bg-sky-500/30 border-sky-300 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.45)]"
                            : "bg-[#0c213f] border-sky-400/45 text-sky-300 shadow-[0_0_8px_rgba(14,165,233,0.18)]"
                        }`}
                      >
                        {step.id}
                      </span>
                      <div className="w-full">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`text-sm leading-snug transition-all ${
                              step.completed ? "text-sky-300 font-bold" : "text-slate-300 font-medium"
                            }`}
                          >
                            {step.label}
                          </p>
                          {step.completed && (
                            <CheckCircle2 size={16} className="text-sky-400 shrink-0 animate-in zoom-in" />
                          )}
                        </div>
                      </div>
                    </li>
                  ))}

                  {isReadyToCheckout && (
                    <li className="mt-4 p-4 bg-linear-to-r from-sky-500/15 to-blue-600/15 border border-sky-400/40 rounded-2xl animate-in fade-in shadow-sm list-none">
                      <div className="flex items-center gap-3">
                        <div className="bg-linear-to-br from-sky-500 to-blue-600 p-2 rounded-xl text-white shadow-lg shadow-sky-950/60">
                          <ShoppingCart size={18} className="animate-bounce" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-sky-300 uppercase leading-none mb-1">
                            {t("products.common.readyToTransact")}
                          </p>
                          <p className="text-[11px] font-bold text-amber-300 italic leading-none">
                            {t("products.common.buyNowHint")}
                          </p>
                        </div>
                        <ChevronRight size={16} className="ml-auto text-sky-400 animate-pulse" />
                      </div>
                    </li>
                  )}
                </ul>
              </div>
            </DaPayCyberFrame>
          </div>

          {/* KOLOM KANAN (FORM) */}
          <div className="lg:col-span-2 space-y-8">

            {/* STEP 1: PILIH NOMINAL */}
            <DaPayCyberFrame
              variant="step"
              sectionRef={step1Ref}
              className="scroll-mt-24"
              stepNumber={1}
              stepTitle={t("products.common.selectNominal")}
              stepSubtitle={t("products.common.instantTopupAvailable")}
              contentClassName="p-4 sm:p-6 space-y-6"
            >
              {/* RENDER MENU TABS DINAMIS */}
              {product.name.toLowerCase().includes('free fire') || product.name.toLowerCase().includes('mobile legends') || product.name.toLowerCase().includes('mlbb') ? (
                <div className="flex flex-col gap-3">
                  {/* TIER 1: REGION */}
                  {availableRegions.length > 0 && (
                    <div className="flex gap-2 sm:gap-2.5 overflow-x-auto py-2 px-2 -mx-2 -my-1.5 hide-scrollbar select-none scroll-smooth">
                      {availableRegions.map((reg) => {
                        const isActive = advRegion === reg;
                        const regionCode = getRegionCode(reg);
                        return (
                          <button
                            key={reg}
                            type="button"
                            onClick={() => { setAdvRegion(reg); setShowAllItems(false); }}
                            className={`px-3 sm:px-4 h-9 sm:h-10 flex-1 min-w-fit flex items-center justify-center gap-1.5 sm:gap-2 rounded-full text-[11px] sm:text-[13px] transition-all duration-200 shrink-0 whitespace-nowrap cursor-pointer border ${
                              isActive
                                ? "bg-[linear-gradient(180deg,#027bff_0%,#0052ef_55%,#0042c7_100%)] border-[#00e5ff] text-white font-bold shadow-[0_0_16px_rgba(0,229,255,0.55),inset_0_1px_1px_rgba(186,230,253,0.45)]"
                                : "bg-[#041022]/90 border-sky-400/25 text-slate-200 font-semibold shadow-[inset_0_1px_0_rgba(56,189,248,0.08)] hover:border-cyan-400/60 hover:bg-[#071936]/95 hover:text-white"
                            }`}
                          >
                            <DaPayRegionFlag region={reg} />
                            <span className="flex items-baseline gap-1 sm:gap-1.5 tracking-tight">
                              {regionCode && (
                                <span
                                  className={`text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold ${
                                    isActive ? "text-sky-100/95" : "text-slate-400"
                                  }`}
                                >
                                  {regionCode}
                                </span>
                              )}
                              <span>{reg}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* TIER 2: KATEGORI */}
                  {availableCategories.length > 0 && (
                    <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-1 hide-scrollbar select-none scroll-smooth animate-in slide-in-from-top-2 fade-in">
                      {availableCategories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => { setAdvCategory(cat); setShowAllItems(false); }}
                          className={`px-3.5 sm:px-5 h-7 sm:h-9 flex items-center justify-center rounded-full text-[9px] sm:text-[11px] font-bold uppercase tracking-widest transition-all border shrink-0 whitespace-nowrap cursor-pointer ${
                            advCategory === cat
                              ? "bg-linear-to-r from-sky-500 to-blue-500 border-sky-300/60 text-white shadow-[0_0_14px_rgba(56,189,248,0.38)]"
                              : "bg-[#071429]/70 border-sky-400/20 text-slate-300 hover:border-sky-400/50 hover:text-white"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* TIER 3: SUB-KATEGORI */}
                  {(advCategory === "Membership" || advCategory === "Membership & Pass") && availableSubCats.length > 1 && (
                    <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 sm:pb-4 hide-scrollbar select-none scroll-smooth animate-in slide-in-from-left-4 fade-in">
                      {availableSubCats.map((sub) => (
                        <button
                          key={sub}
                          onClick={() => { setAdvSubCategory(sub); setShowAllItems(false); }}
                          className={`px-2.5 sm:px-3 h-6 sm:h-8 flex items-center justify-center rounded-lg text-[8px] sm:text-[10px] font-bold italic tracking-tight transition-all border shrink-0 whitespace-nowrap cursor-pointer ${
                            advSubCategory === sub
                              ? "bg-[#FFC107] border-[#FFB300] text-slate-950 shadow-sm"
                              : "bg-[#071429]/70 border-sky-400/20 text-slate-300 hover:border-sky-400/50 hover:text-white"
                          }`}
                        >
                          {sub === "Paket Multiplier" ? "Mingguan x2, x3..." : sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : availableSubBrands.length > 1 ? (
                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 sm:pb-4 hide-scrollbar select-none scroll-smooth">
                  {availableSubBrands.map((tab: string) => (
                    <button
                      key={tab}
                      onClick={() => { setActiveTab(tab); setShowAllItems(false); }}
                      className={`px-3 sm:px-4 h-8 sm:h-10 flex items-center justify-center rounded-full text-[9px] sm:text-[12px] font-black capitalize tracking-tight sm:tracking-normal transition-all border shrink-0 whitespace-nowrap cursor-pointer ${
                        activeTab === tab
                          ? "bg-linear-to-r from-blue-600 via-sky-500 to-cyan-500 border-sky-300/75 text-white shadow-[0_0_16px_rgba(14,165,233,0.45)]"
                          : "bg-[#071429]/80 border-sky-400/25 text-slate-300 hover:border-sky-400/55 hover:text-white"
                      }`}
                    >
                      {tab.replace(/-/g, ' ')}
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="grid grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-4 px-0">
                {filteredItems.map((opt: any, index: number) => {
                  const isEnabled = opt.is_active ?? true;
                  const promoLabel = opt.promo_label;
                  const discountPersen = opt.discount || 0;

                  const hargaAsli = opt.price;
                  const nominalPotongan = Math.floor(hargaAsli * (discountPersen / 100));
                  const hargaSetelahDiskon = hargaAsli - nominalPotongan;
                  const itemCashback = opt.cashback || opt.estimasi_cashback || 0;

                  if (!showAllItems && index >= 8) return null;

                  let cleanLabel = opt.label
                    .replace(new RegExp(product.name, 'gi'), '')
                    .replace(new RegExp(activeTab, 'gi'), '')
                    .replace(/MOBILE\s*LEGENDS?/gi, '')
                    .replace(/FREE\s*FIRE/gi, '')
                    .replace(/^[-_\s]+|[-_\s]+$/g, '')
                    .trim();

                  if (!cleanLabel) cleanLabel = opt.label;

                  return (
                    <DaPayNominalCard
                      key={opt.id}
                      productName={product.name}
                      label={cleanLabel}
                      formattedPrice={formatRupiah(hargaSetelahDiskon)}
                      formattedOriginalPrice={discountPersen > 0 ? formatRupiah(hargaAsli) : undefined}
                      discountPercent={discountPersen}
                      promoLabel={promoLabel}
                      cashback={itemCashback}
                      isMounted={isMounted}
                      selected={selectedItemId === opt.id}
                      disabled={!isEnabled}
                      onClick={() => { setSelectedItemId(opt.id); scrollToNext(step2Ref); }}
                    />
                  );
                })}
              </div>

              {filteredItems.length === 0 && (
                <div className="col-span-full py-12 flex flex-col items-center justify-center text-center bg-[#061224] rounded-3xl border border-dashed border-sky-400/30 animate-in fade-in zoom-in duration-500 mb-6">
                  <div className="bg-[#0b1f3b] p-5 rounded-full mb-4 shadow-sm border border-sky-400/30">
                    <Info className="text-sky-400" size={40} />
                  </div>
                  <h3 className="text-slate-200 font-black text-lg uppercase italic leading-none">{t("products.common.stockRefreshingTitle")}</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 max-w-62.5 leading-relaxed text-center">
                    {t("products.common.stockRefreshing")}
                  </p>
                </div>
              )}

              {!showAllItems && filteredItems.length > 8 && (
                <DaPayViewMoreButton
                  label={t("products.common.viewMoreNominals", { count: filteredItems.length - 8 })}
                  onClick={() => setShowAllItems(true)}
                  className="mt-1! sm:mt-3!"
                />
              )}
            </DaPayCyberFrame>

            {/* STEP 2: DETAIL AKUN */}
            <DaPayCyberFrame
              variant="step"
              sectionRef={step2Ref}
              stepNumber={2}
              stepTitle={t("products.common.enterAccountDetails")}
              stepSubtitle={t("products.common.accountDataMustBeCorrect")}
              stepShowGoldStep={false}
              stepHeaderRight={
                <button
                  type="button"
                  onClick={() => setIsGuideModalOpen(true)}
                  className="flex items-center gap-1 sm:gap-1.5 mt-1 bg-[#061834]/90 hover:bg-sky-500/20 text-slate-100 hover:text-white px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all border border-sky-400/45 hover:border-cyan-300/80 shadow-[0_0_12px_rgba(14,165,233,0.18)] cursor-pointer shrink-0"
                >
                  <HelpCircle size={13} strokeWidth={2.2} className="text-cyan-400 shrink-0" />
                  <span>{t("products.common.guide")}</span>
                </button>
              }
              contentClassName="p-4 sm:p-6"
            >
              <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                <div className="flex-1 space-y-2.5">
                  <label className="text-[11px] font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2 justify-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
                    <span>{getDynamicLabel()}</span>
                  </label>
                  <div className="relative group">
                    <User
                      size={17}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-cyan-400/85 group-focus-within:text-cyan-300 transition-colors"
                    />
                    <input
                      ref={accInputRef}
                      type="text"
                      value={accId}
                      onChange={(e) => { setAccId(e.target.value); setCustomerName(""); setErrorMsg(""); }}
                      placeholder={t("products.game.enterUid", { label: getDynamicLabel() })}
                      className="w-full bg-[#041022]/90 border border-sky-400/40 hover:border-sky-400/65 focus:border-cyan-300 focus:shadow-[0_0_16px_rgba(34,211,238,0.28),inset_0_0_12px_rgba(14,165,233,0.12)] py-3 pl-10 sm:pl-11 pr-4 sm:py-3.5 sm:pr-5 rounded-xl sm:rounded-2xl outline-none text-sm sm:text-[15px] font-semibold text-white transition-all placeholder:text-slate-400/80"
                    />
                  </div>
                  {customerName && (
                    <p className="text-[10px] font-black text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 p-2 rounded-lg animate-in zoom-in uppercase">
                      👤 {t("products.game.nicknameLabel")}: {customerName}
                    </p>
                  )}
                  {errorMsg && (
                    <p className={`text-[10px] font-black italic ${errorMsg.includes('antrean') || errorMsg.includes('Pending') ? 'text-cyan-300' : 'text-rose-400'}`}>
                      {errorMsg.includes('antrean') || errorMsg.includes('Pending') ? t("products.game.securingPath") : t("products.game.idNotFoundServerBusy")}
                    </p>
                  )}
                </div>

                {isMLBB && (
                  <div className="w-full md:w-1/3 space-y-2.5 animate-in fade-in slide-in-from-left-4 duration-500">
                    <label className="text-[11px] font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2 justify-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
                      <span>{t("products.game.zoneId")}</span>
                    </label>
                    <div className="relative">
                      <input
                        ref={zoneInputRef}
                        type="text"
                        value={zoneId}
                        onChange={(e) => {
                          setZoneId(e.target.value);
                          setCustomerName("");
                          setErrorMsg("");
                          if (e.target.value.length >= 4) scrollToNext(step3Ref);
                        }}
                        placeholder="1234"
                        className="w-full bg-[#041022]/90 border border-sky-400/40 hover:border-sky-400/65 focus:border-cyan-300 focus:shadow-[0_0_16px_rgba(34,211,238,0.28),inset_0_0_12px_rgba(14,165,233,0.12)] py-3 px-4 sm:py-3.5 sm:px-5 rounded-xl sm:rounded-2xl outline-none text-sm sm:text-[15px] font-semibold text-white transition-all placeholder:text-slate-400/80"
                      />
                    </div>
                  </div>
                )}
              </div>
              {/* CHIP RIWAYAT UI */}
              {historyList.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mt-3 sm:mt-4 pt-3 border-t border-sky-400/15 animate-in fade-in">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mr-1">{t("products.common.lastUsed")}</span>
                  {historyList.map(h => {
                    const [hAcc, hZone] = h.split('|');
                    return (
                      <button
                        key={h}
                        type="button"
                        onClick={() => {
                          setAccId(hAcc);
                          if (hZone) setZoneId(hZone);
                          setCustomerName("");
                          setErrorMsg("");
                        }}
                        className="bg-[#061630]/90 hover:bg-sky-500/20 text-slate-300 hover:text-cyan-200 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors border border-sky-400/25 hover:border-cyan-300/60 shadow-sm cursor-pointer"
                      >
                        {hZone ? `${hAcc} (${hZone})` : hAcc}
                      </button>
                    );
                  })}
                </div>
              )}
            </DaPayCyberFrame>

            {/* STEP 3: METODE PEMBAYARAN */}
            <PaymentSection
              step3Ref={step3Ref}
              step4Ref={step4Ref}
              currentUser={currentUser}
              useCoins={useCoins}
              setUseCoins={setUseCoins}
              usedCoinsAmount={usedCoinsAmount}
              userCoins={userCoins}
              isMounted={isMounted}
              formatRupiah={formatRupiah}
              dbPayments={dbPayments}
              showAllPayment={showAllPayment}
              setShowAllPayment={setShowAllPayment}
              selectedPayment={selectedPayment}
              setSelectedPayment={setSelectedPayment}
              totalPrice={totalPrice}
              productName={product.name}
              scrollToNext={scrollToNext}
            />

            {/* STEP 4 & 5: KONTAK & PROMO */}
            <ContactAndPromoSection
              step4Ref={step4Ref}
              email={email}
              setEmail={setEmail}
              promoCode={promoCode}
              setPromoCode={setPromoCode}
              isPromoApplied={isPromoApplied}
              setIsPromoApplied={setIsPromoApplied}
              checkPromo={checkPromo}
            />

          </div>
        </div>

        {/* STICKY BOTTOM BAR */}
        <StickyBottomBar
          selectedItemId={selectedItemId}
          selectedItem={selectedItem}
          totalPrice={totalPrice}
          formatRupiah={formatRupiah}
          isReadyToCheckout={isReadyToCheckout}
          setIsModalOpen={setIsModalOpen}
          nominalHemat={nominalHemat}
          usedCoinsAmount={usedCoinsAmount}
          estimasiCashback={estimasiCashback}
          currentUser={currentUser}
          memberType={memberType}
          isMounted={isMounted}
          // Copot fungsi penahan agar modal instan terbuka
          onCheckInquiry={undefined}
          isChecking={false}
          isLoading={isLoading}
          onPreCheckout={onPreCheckout}
          onIncompleteClick={handleIncompleteAction}
        />

        {/* MODAL KONFIRMASI */}
        <OrderConfirmationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          product={product}
          selectedItem={selectedItem}
          // 💡 Jika ditekan manual saat antrean, jadikan isPolling=true agar bebas limit!
          onRefresh={inquirySkus.length > 0 ? () => handleInquiryGame(true, errorMsg.includes('antrean') || errorMsg.includes('Pending')) : undefined}
          // 💡 UI Canggih: Sembunyikan pesan backend & hapus ID redundan jika fitur Cek Username aktif
          accId={
            isChecking
              ? t("products.game.searchingData")
              : errorMsg.includes('antrean') || errorMsg.includes('Pending')
                ? t("products.game.connectingServer")
                : errorMsg
                  ? t("products.game.idNotFound")
                  : customerName
                    ? `👤 ${customerName}`
                    : (zoneId ? `${accId} (${zoneId})` : accId) // Fallback untuk game tanpa Cek Username
          }
          selectedPayment={selectedPayment}
          totalPrice={totalPrice}
          nominalHemat={nominalHemat}
          usedCoinsAmount={usedCoinsAmount}
          estimasiCashback={estimasiCashback}
          memberType={memberType}
          formatRupiah={formatRupiah}
          // 💡 Kunci tombol secara "Friendly" (Diam/Abu-abu jika belum siap)
          isProcessing={isProcessing} // Tombol HANYA muter saat beneran diklik "Konfirmasi Pesanan"
          hasError={!!errorMsg && !errorMsg.includes('antrean') && !errorMsg.includes('Pending')}
          handleCheckout={onConfirmCheckout}
          dynamicLabel={inquirySkus.length > 0 ? "Nickname" : getDynamicLabel()}
          isMounted={isMounted}
          uniqueCode={uniqueCode}
          // Gabungkan semua state antrean/pencarian ke isLoading agar tombol cukup mati (disable) tanpa muter-muter
          isLoading={isLoading || isChecking || errorMsg.includes('antrean') || errorMsg.includes('Pending')}
        />

        {/* MODAL PANDUAN ID AKUN PER GAME */}
        <GameIdGuideModal
          isOpen={isGuideModalOpen}
          onClose={() => setIsGuideModalOpen(false)}
          productName={product.name}
          idLabel={getDynamicLabel()}
        />

      </div>
    </div>
  );
}
