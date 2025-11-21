import React from "react";
import {
  Building2,
  MessageCircle,
  ArrowRight,
  FileText,
  TrendingUp,
  Droplets,
  Heart,
  Speaker,
  HardHat,
  ArrowUpRight,
  MapPin,
  Mail,
} from "lucide-react";
// Import Widget TradingView
import { MiniChart } from "react-ts-tradingview-widgets";

// Pastikan import asset gambar Anda sesuai path project
import valpro_logo from "./assets/valpro_logo.jpg";

// --- DATA UNIT BISNIS ---
const businessUnits = [
  {
    name: "Valpro Intertech",
    label: "Legal & Perizinan",
    description:
      "Urus legalitas tanpa ribet. Kami bantu pendirian PT dan perizinan agar Anda fokus bisnis.",
    icon: FileText,
    image: valpro_logo,
    color: "from-blue-600 to-blue-900",
    url: "https://valprointertech.com",
  },
  {
    name: "Trading Forex",
    label: "Edukasi Finansial",
    description:
      "Belajar manajemen risiko dan strategi trading yang logis untuk pertumbuhan aset.",
    icon: TrendingUp,
    image:
      "https://images.unsplash.com/photo-1611974765270-ca12586343bb?auto=format&fit=crop&w=800&q=80",
    color: "from-emerald-600 to-emerald-900",
    url: "https://tradingbizshare.vercel.app/",
  },
  {
    name: "Coway Network",
    label: "Home Living",
    description:
      "Hadirkan udara dan air murni di rumah untuk kesehatan keluarga tercinta.",
    icon: Droplets,
    image:
      "data:image/png;base64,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",
    color: "from-cyan-500 to-cyan-800",
    url: "https://coway.bizshare.id",
  },
  {
    name: "Quiari Partners",
    label: "Wellness & Health",
    description:
      "Nutrisi super untuk energi harian. Gaya hidup sehat dimulai dari sini.",
    icon: Heart,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxYuBvFnu3DHcGB3MVC8bTBhkDyGX2t_Zerw&s",
    color: "from-rose-500 to-rose-800",
    url: "https://quiari.bizshare.id",
  },
  {
    name: "Bizshare Audio",
    label: "Pro Audio System",
    description:
      "Solusi sound system jernih untuk venue, tempat ibadah, dan event spesial.",
    icon: Speaker,
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
    color: "from-violet-600 to-violet-900",
    url: "https://audio.bizshare.id",
  },
  {
    name: "Bizshare Kontraktor",
    label: "Konstruksi",
    description:
      "Wujudkan bangunan impian dengan standar struktur yang kokoh dan estetis.",
    icon: HardHat,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    color: "from-orange-500 to-orange-800",
    url: "https://kontraktor.bizshare.id",
  },
];

// Component Stat Card Kecil
const StatItem = ({ value, label }) => (
  <div className="border-l-2 border-slate-200 pl-4">
    <div className="text-2xl font-bold text-slate-900">{value}</div>
    <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
      {label}
    </div>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navbar dihapus sesuai instruksi */}

      {/* --- MAIN CONTENT --- */}
      <main className="mx-auto grid max-w-7xl gap-12 px-4 py-12 lg:grid-cols-12 lg:py-20">
        {/* KOLOM KIRI: Narrative (Sticky) */}
        <section className="flex flex-col justify-center space-y-8 lg:col-span-5 lg:sticky lg:top-20 lg:h-fit">
          {/* BRAND LOGO MOVED HERE (Above "Satu Ekosistem") */}
          <div className="mb-6 flex items-center gap-3 font-bold text-[#002e79]">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#002e79] to-blue-700 text-white shadow-xl shadow-blue-900/20">
              <Building2 className="h-6 w-6" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl tracking-tight">Bizshare</span>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">
                PT. KERJA SUKSES BAHAGIA
              </span>
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.1]">
              Satu Ekosistem.
              <br />
              <span className="bg-gradient-to-r from-[#126bec] to-cyan-500 bg-clip-text text-transparent">
                Tanpa Batas.
              </span>
            </h1>
            <p className="text-lg leading-relaxed text-slate-600">
              Kami mengintegrasikan layanan{" "}
              <strong>legalitas, finansial,</strong> hingga{" "}
              <strong>gaya hidup</strong>. Bizshare hadir sebagai fondasi kokoh
              untuk setiap langkah pertumbuhan Anda.
            </p>
          </div>

          {/* Statistics Section (Bukti Nyata) */}
          <div className="grid grid-cols-2 gap-4 py-4 sm:grid-cols-3">
            <StatItem value="6+" label="Unit Bisnis" />
            <StatItem value="500+" label="Klien Puas" />
            <StatItem value="24/7" label="Support System" />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#002e79] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-900/10 transition-all hover:bg-[#0f3c8a] hover:-translate-y-1"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Gratis
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mini Logo Strip (Trust by Association) */}
          <div className="pt-4">
            <p className="mb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Didukung oleh infrastruktur terbaik
            </p>
            <div className="flex gap-4 opacity-50 grayscale transition-all hover:opacity-100 hover:grayscale-0">
              <div className="h-8 w-20 rounded bg-slate-300"></div>
              <div className="h-8 w-20 rounded bg-slate-300"></div>
              <div className="h-8 w-20 rounded bg-slate-300"></div>
            </div>
          </div>
        </section>

        {/* KOLOM KANAN: Visual Business Cards */}
        <aside className="lg:col-span-7 flex flex-col gap-8">
          {/* Grid Unit Bisnis */}
          <div className="grid gap-5 sm:grid-cols-2">
            {businessUnits.map((unit) => {
              const Icon = unit.icon;
              // Cek apakah ini unit Trading Forex
              const isTrading = unit.name === "Trading Forex";

              return (
                <a
                  href={unit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={unit.name}
                  className="group relative block h-72 overflow-hidden rounded-[2rem] bg-slate-900 shadow-md transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20"
                >
                  {/* LOGIKA RENDERING: Jika Trading, Tampilkan Widget. Jika Bukan, Tampilkan Gambar */}
                  {isTrading ? (
                    <div className="absolute inset-0 h-full w-full bg-slate-800">
                      {/* Widget TradingView Mini Chart */}
                      <div className="absolute inset-0 opacity-90 pointer-events-none scale-125 group-hover:scale-110 transition-transform duration-700">
                        <MiniChart
                          colorTheme="dark"
                          width="100%"
                          height="100%"
                          symbol="FX:EURUSD" // Bisa diganti XAUUSD atau USDIDR
                          autosize
                          dateRange="12M"
                        />
                      </div>
                    </div>
                  ) : (
                    <img
                      src={unit.image}
                      alt={unit.name}
                      className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
                    />
                  )}

                  {/* Gradient Overlay - Tetap ada agar teks terbaca jelas di atas chart/gambar */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${unit.color} opacity-60 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-80`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 text-white z-10">
                    {/* Top Label */}
                    <div className="flex justify-between items-start">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md border border-white/10">
                        {unit.label}
                      </span>
                      <div className="flex h-8 w-8 -translate-y-2 translate-x-2 items-center justify-center rounded-full bg-white text-slate-900 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:translate-x-0 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Bottom Info */}
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <Icon className="h-5 w-5 text-blue-200" />
                        <h3 className="text-xl font-bold leading-tight text-white">
                          {unit.name}
                        </h3>
                      </div>
                      <p className="line-clamp-2 text-sm leading-relaxed text-slate-200 opacity-80 transition-opacity group-hover:opacity-100">
                        {unit.description}
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* --- FOOTER SECTION --- */}
          <div className="mt-4 rounded-3xl bg-slate-100 p-8 text-slate-600">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">
                  Kantor Pusat
                </h4>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="h-5 w-5 shrink-0 text-slate-400" />
                  <p>
                    Jl. Biak No.2, RT.2/RW.6, Cideng, Kecamatan Gambir, Kota
                    Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10150
                  </p>
                </div>
              </div>
              <div>
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">
                  Kontak Resmi
                </h4>
                <div className="flex flex-col gap-2 text-sm">
                  <a
                    href="mailto:corp@bizshare.id"
                    className="flex items-center gap-3 hover:text-blue-600"
                  >
                    <Mail className="h-5 w-5 text-slate-400" />
                    corp@bizshare.id
                  </a>
                  <p className="text-xs text-slate-400 mt-2">
                    © 2025 Bizshare Holdings. All Rights Reserved.
                    <br />
                    <a href="#" className="underline hover:text-slate-900">
                      Privacy Policy
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
