import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  Anchor,
  Sparkles,
  ChevronRight,
  Ship,
  Clock,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";

type MoodKey = "twilight" | "golden" | "midnight";

interface MoodConfig {
  id: MoodKey;
  label: string;
  region: string;
  coords: string;
  sky: string;
  horizon: string;
  sea: string;
  accent: string;
  glow: string;
  starOpacity: number;
}

const MOODS: Record<MoodKey, MoodConfig> = {
  twilight: {
    id: "twilight",
    label: "Raja Ampat Twilight",
    region: "Raja Ampat, Papua Barat",
    coords: "0.2346° S, 130.5079° E",
    sky: "from-[#060d1f] via-[#0e1f45] to-[#233969]",
    horizon: "rgba(96, 165, 250, 0.28)",
    sea: "from-[#07152e] via-[#050d1e] to-[#020611]",
    accent: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.35)",
    starOpacity: 0.9,
  },
  golden: {
    id: "golden",
    label: "Komodo Golden Hour",
    region: "Labuan Bajo & Komodo, NTT",
    coords: "8.5471° S, 119.4883° E",
    sky: "from-[#180d16] via-[#4a2230] to-[#b8643a]",
    horizon: "rgba(251, 146, 60, 0.4)",
    sea: "from-[#211319] via-[#100b14] to-[#05050a]",
    accent: "#fb923c",
    glow: "rgba(251, 146, 60, 0.38)",
    starOpacity: 0.35,
  },
  midnight: {
    id: "midnight",
    label: "Banda Midnight",
    region: "Kepulauan Banda, Maluku",
    coords: "4.5249° S, 129.8965° E",
    sky: "from-[#030712] via-[#091829] to-[#123344]",
    horizon: "rgba(45, 212, 191, 0.24)",
    sea: "from-[#061822] via-[#030c14] to-[#010509]",
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.3)",
    starOpacity: 1,
  },
};

const VOYAGES = [
  {
    id: "raja-ampat",
    title: "Raja Ampat Twilight Odyssey",
    route: "Sorong • Wayag • Misool",
    duration: "7 Malam",
    price: "Rp 88 Jt",
    season: "Okt – Apr",
    mood: "twilight" as MoodKey,
    description:
      "Berlayar menembus gugusan pulau karst Wayag dan laguna tersembunyi Misool dengan kapal ekspedisi butik berkapasitas terbatas.",
  },
  {
    id: "komodo",
    title: "Komodo & Flores Reverie",
    route: "Labuan Bajo • Padar • Rinca",
    duration: "5 Malam",
    price: "Rp 64 Jt",
    season: "Apr – Nov",
    mood: "golden" as MoodKey,
    description:
      "Nikmati matahari terbenam dari puncak Pulau Padar, perairan jernih Pink Beach, dan pengalaman bersantap privat di atas dek terbuka.",
  },
  {
    id: "banda",
    title: "Spice Route & Banda Sea",
    route: "Ambon • Banda Neira • Alor",
    duration: "9 Malam",
    price: "Rp 96 Jt",
    season: "Sep – Des",
    mood: "midnight" as MoodKey,
    description:
      "Telusuri jalur rempah bersejarah menuju Benteng Belgica, dinding karang vulkanik, dan perairan dalam Laut Banda di bawah bintang.",
  },
];

const VESSELS = [
  {
    name: "Adra Nusantara",
    type: "Flagship Expedition Yacht",
    suites: "18 Ocean Suites",
    length: "68 Meter",
    crew: "26 Awak Profesional",
    highlights: [
      "Sky Deck Observatory 360°",
      "Fine Dining Nusantara & Internasional",
      "Spa Laut & Sauna Panoramik",
      "Peralatan Selam & Kayak Privat",
    ],
  },
  {
    name: "Adra Banda",
    type: "Boutique Discovery Vessel",
    suites: "12 Panorama Suites",
    length: "54 Meter",
    crew: "18 Awak Profesional",
    highlights: [
      "Private Balcony di Setiap Suite",
      "Marine Biologist Onboard",
      "Tender Speedboat Berkecepatan Tinggi",
      "Lounge Perpustakaan Maritim",
    ],
  },
];

const DESTINATIONS: {
  name: string;
  region: string;
  highlight: string;
  mood: MoodKey;
}[] = [
  {
    name: "Raja Ampat",
    region: "Papua Barat Daya",
    highlight: "Terumbu karang terkaya di dunia & gugusan karst Wayag.",
    mood: "twilight",
  },
  {
    name: "Komodo & Flores",
    region: "Nusa Tenggara Timur",
    highlight: "Savana keemasan Pulau Padar & habitat asli komodo.",
    mood: "golden",
  },
  {
    name: "Kepulauan Banda",
    region: "Maluku",
    highlight: "Warisan jalur rempah & langit malam sejernih kristal.",
    mood: "midnight",
  },
  {
    name: "Alor Archipelago",
    region: "Nusa Tenggara Timur",
    highlight: "Tradisi tenun lokal & dinding selam kelas dunia.",
    mood: "twilight",
  },
];

const JOURNAL_ENTRIES = [
  {
    date: "14 Nov 2026",
    category: "Ekspedisi",
    title: "Menyusuri Kabut Pagi di Laguna Misool Sebelum Dunia Terbangun",
    readTime: "4 menit baca",
  },
  {
    date: "02 Nov 2026",
    category: "Kuliner",
    title: "Dari Pala Banda hingga Ikan Bakar Dabu-Dabu: Dapur di Tengah Laut",
    readTime: "5 menit baca",
  },
  {
    date: "19 Okt 2026",
    category: "Konservasi",
    title: "Komitmen Adra dalam Pariwisata Bahari Rendah Emisi di Indonesia Timur",
    readTime: "6 menit baca",
  },
];

const STARS = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  top: `${(i * 19) % 52}%`,
  left: `${(i * 31) % 100}%`,
  size: (i % 3) + 1,
  delay: (i % 5) * 0.6,
}));

function CinematicOceanScene({
  mood,
  mousePos,
}: {
  mood: MoodConfig;
  mousePos: { x: number; y: number };
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Sky gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${mood.sky} transition-all duration-1000`}
      />

      {/* Stars */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: mood.starOpacity }}
      >
        {STARS.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.25, 0.95, 0.25] }}
            transition={{
              duration: 3 + (star.id % 3),
              repeat: Infinity,
              delay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Horizon Atmospheric Glow */}
      <motion.div
        className="absolute left-1/2 top-[56%] h-[360px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-1000"
        style={{
          background: `radial-gradient(ellipse at center, ${mood.horizon} 0%, transparent 72%)`,
          x: mousePos.x * -12,
        }}
      />

      {/* Cruise Ship Silhouette SVG */}
      <motion.div
        className="absolute bottom-[27%] left-1/2 z-10 w-[860px] max-w-[115vw] -translate-x-1/2"
        style={{
          x: mousePos.x * 16,
          y: mousePos.y * 6,
        }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 900 220" className="h-auto w-full drop-shadow-2xl">
          <defs>
            <linearGradient id="hullGrad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="60%" stopColor="#09101f" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="deckGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1e293b" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Funnel & Mast */}
          <path d="M515 72 L545 48 L572 48 L580 78 Z" fill="#0f172a" />
          <path d="M542 52 L569 52" stroke={mood.accent} strokeWidth="2.5" />
          <line
            x1="440"
            y1="82"
            x2="440"
            y2="38"
            stroke="#cbd5e1"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
          <circle cx="440" cy="36" r="2.5" fill={mood.accent} />

          {/* Upper Decks */}
          <path
            d="M295 112 L340 88 L595 88 L645 112 Z"
            fill="url(#deckGrad)"
          />
          <path
            d="M230 138 L275 112 L680 112 L720 138 Z"
            fill="url(#deckGrad)"
          />

          {/* Main Hull */}
          <path
            d="M110 138 L785 138 L742 186 L158 186 Z"
            fill="url(#hullGrad)"
          />
          <path
            d="M118 144 L778 144"
            stroke={mood.accent}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Warm Cabin Lights */}
          {Array.from({ length: 24 }).map((_, i) => (
            <rect
              key={`d1-${i}`}
              x={270 + i * 17}
              y={122}
              width="7"
              height="4"
              rx="1"
              fill="#fde68a"
              fillOpacity={0.5 + (i % 3) * 0.2}
            />
          ))}
          {Array.from({ length: 18 }).map((_, i) => (
            <rect
              key={`d2-${i}`}
              x={335 + i * 16}
              y={98}
              width="6"
              height="3.5"
              rx="1"
              fill="#fef3c7"
              fillOpacity={0.45 + (i % 2) * 0.35}
            />
          ))}
          {Array.from({ length: 26 }).map((_, i) => (
            <circle
              key={`porthole-${i}`}
              cx={190 + i * 21}
              cy={158}
              r="2"
              fill="#fde68a"
              fillOpacity={0.35 + (i % 4) * 0.15}
            />
          ))}
        </svg>
      </motion.div>

      {/* Ocean Surface */}
      <div
        className={`absolute inset-x-0 bottom-0 h-[31%] bg-gradient-to-b ${mood.sea} transition-all duration-1000`}
      >
        {/* Horizon line */}
        <div
          className="h-px w-full opacity-50"
          style={{
            background: `linear-gradient(90deg, transparent, ${mood.accent}, transparent)`,
          }}
        />
        {/* Water reflections */}
        <motion.div
          className="mx-auto mt-3 h-24 w-[62%] rounded-full blur-2xl"
          style={{ background: mood.glow }}
          animate={{ opacity: [0.35, 0.65, 0.35], scaleX: [0.96, 1.04, 0.96] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-x-0 top-6 flex flex-col gap-3 opacity-20">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="mx-auto h-px rounded-full bg-white"
              style={{ width: `${38 + i * 9}%` }}
              animate={{ x: i % 2 === 0 ? [-14, 14, -14] : [14, -14, 14] }}
              transition={{
                duration: 8 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom dark fade for seamless section transition */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030712] to-transparent" />
    </div>
  );
}

export default function App() {
  const [moodKey, setMoodKey] = useState<MoodKey>("twilight");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reserveModalOpen, setReserveModalOpen] = useState(false);
  const [selectedVoyage, setSelectedVoyage] = useState(VOYAGES[0].title);
  const [guests, setGuests] = useState("2 Tamu");
  const [departureMonth, setDepartureMonth] = useState("Juni 2027");
  const [regionFilter, setRegionFilter] = useState("Raja Ampat");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const mood = MOODS[moodKey];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const openReservation = (voyageTitle: string) => {
    setSelectedVoyage(voyageTitle);
    setBookingSubmitted(false);
    setReserveModalOpen(true);
  };

  return (
    <div className="min-h-screen scroll-smooth bg-[#030712] font-sans text-slate-100 antialiased selection:bg-sky-500/30">
      {/* Floating Glass Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-slate-950/55 px-5 py-3 backdrop-blur-xl">
          <a href="#hero" className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5"
              style={{ color: mood.accent }}
            >
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-sm font-semibold tracking-[0.22em] text-white">
                ADRA
              </span>
              <span className="block text-[9px] uppercase tracking-[0.25em] text-slate-400">
                Indonesia Voyages
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-7 text-xs font-medium tracking-wider text-slate-300 md:flex">
            <a href="#voyages" className="transition hover:text-white">
              Voyages
            </a>
            <a href="#vessels" className="transition hover:text-white">
              Vessels
            </a>
            <a href="#destinations" className="transition hover:text-white">
              Destinations
            </a>
            <a href="#journal" className="transition hover:text-white">
              Journal
            </a>
          </div>

          <div className="hidden md:block">
            <button
              onClick={() => openReservation(VOYAGES[0].title)}
              className="rounded-full bg-white px-5 py-2 text-xs font-semibold tracking-wide text-slate-950 transition hover:bg-slate-200"
            >
              Reserve Suite
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-full border border-white/10 p-2 text-slate-200 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/10 bg-slate-950/90 p-5 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-4 text-sm text-slate-200">
                <a href="#voyages" onClick={() => setMobileMenuOpen(false)}>
                  Voyages
                </a>
                <a href="#vessels" onClick={() => setMobileMenuOpen(false)}>
                  Vessels
                </a>
                <a
                  href="#destinations"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Destinations
                </a>
                <a href="#journal" onClick={() => setMobileMenuOpen(false)}>
                  Journal
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openReservation(VOYAGES[0].title);
                  }}
                  className="mt-2 rounded-full bg-white py-2.5 text-xs font-semibold text-slate-950"
                >
                  Reserve Suite
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-10 pt-28 md:px-8"
      >
        <CinematicOceanScene mood={mood} mousePos={mousePos} />

        {/* Hero Copy */}
        <div className="relative z-20 mx-auto mt-8 max-w-4xl text-center md:mt-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/40 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-slate-200 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: mood.accent }} />
            <span>{mood.region}</span>
            <span className="text-slate-500">•</span>
            <span className="font-mono text-slate-400">{mood.coords}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="text-4xl font-light tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Sail Beyond the{" "}
            <span className="font-serif italic text-slate-200">
              Nusantara Horizon
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            Pelayaran ekspedisi mewah berbasis di Jakarta &amp; Labuan Bajo.
            Jelajahi keheningan Raja Ampat, Komodo, hingga Kepulauan Banda
            dengan kapal butik yang dirancang untuk kenyamanan privat.
          </motion.p>

          {/* Mood Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            {(Object.keys(MOODS) as MoodKey[]).map((key) => {
              const active = key === moodKey;
              return (
                <button
                  key={key}
                  onClick={() => setMoodKey(key)}
                  className={`rounded-full border px-4 py-1.5 text-xs transition ${
                    active
                      ? "border-white/40 bg-white/15 text-white backdrop-blur-md"
                      : "border-white/10 bg-slate-950/30 text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {MOODS[key].label}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Interactive Voyage Finder */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="relative z-20 mx-auto w-full max-w-4xl rounded-3xl border border-white/15 bg-slate-950/65 p-3 shadow-2xl backdrop-blur-xl sm:p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <label className="flex flex-col rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                <MapPin className="h-3 w-3" /> Destinasi
              </span>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="mt-1 bg-transparent text-sm text-white outline-none"
              >
                <option className="bg-slate-900" value="Raja Ampat">
                  Raja Ampat
                </option>
                <option className="bg-slate-900" value="Komodo & Flores">
                  Komodo &amp; Flores
                </option>
                <option className="bg-slate-900" value="Kepulauan Banda">
                  Kepulauan Banda
                </option>
                <option className="bg-slate-900" value="Alor">
                  Alor Archipelago
                </option>
              </select>
            </label>

            <label className="flex flex-col rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                <Calendar className="h-3 w-3" /> Keberangkatan
              </span>
              <select
                value={departureMonth}
                onChange={(e) => setDepartureMonth(e.target.value)}
                className="mt-1 bg-transparent text-sm text-white outline-none"
              >
                <option className="bg-slate-900" value="Mei 2027">
                  Mei 2027
                </option>
                <option className="bg-slate-900" value="Juni 2027">
                  Juni 2027
                </option>
                <option className="bg-slate-900" value="Agustus 2027">
                  Agustus 2027
                </option>
                <option className="bg-slate-900" value="November 2027">
                  November 2027
                </option>
              </select>
            </label>

            <label className="flex flex-col rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400">
                <Users className="h-3 w-3" /> Tamu
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="mt-1 bg-transparent text-sm text-white outline-none"
              >
                <option className="bg-slate-900" value="2 Tamu">
                  2 Tamu
                </option>
                <option className="bg-slate-900" value="4 Tamu">
                  4 Tamu
                </option>
                <option className="bg-slate-900" value="Private Charter">
                  Private Charter
                </option>
              </select>
            </label>

            <button
              onClick={() => openReservation(`${regionFilter} Odyssey`)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Find Voyage <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* VOYAGES SECTION */}
      <section
        id="voyages"
        className="mx-auto max-w-6xl px-4 py-24 md:px-8"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-sky-400">
              Signature Voyages
            </span>
            <h2 className="mt-2 text-3xl font-light text-white md:text-4xl">
              Rute Pilihan Nusantara
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Setiap pelayaran dikurasi bersama nahkoda dan pemandu lokal untuk
            menjangkau perairan paling jernih jauh dari keramaian.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {VOYAGES.map((voyage) => (
            <motion.div
              key={voyage.id}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/45 p-7 backdrop-blur-sm transition hover:border-white/25"
            >
              <div>
                <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1">
                    <Clock className="h-3 w-3 text-sky-400" />
                    {voyage.duration}
                  </span>
                  <span>{voyage.season}</span>
                </div>
                <h3 className="text-xl font-medium text-white">
                  {voyage.title}
                </h3>
                <p className="mt-1 text-xs tracking-wide text-sky-300/90">
                  {voyage.route}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {voyage.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-500">
                    Mulai dari
                  </span>
                  <span className="text-lg font-semibold text-white">
                    {voyage.price}
                  </span>
                </div>
                <button
                  onClick={() => openReservation(voyage.title)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition hover:bg-white hover:text-slate-950"
                >
                  Reserve <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* VESSELS SECTION */}
      <section
        id="vessels"
        className="border-y border-white/10 bg-slate-950/60 py-24"
      >
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-sky-400">
              Our Fleet
            </span>
            <h2 className="mt-2 text-3xl font-light text-white md:text-4xl">
              Armada Kapal Butik Adra
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {VESSELS.map((vessel) => (
              <div
                key={vessel.name}
                className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-950 p-8"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-slate-400">
                      {vessel.type}
                    </span>
                    <h3 className="mt-1 text-2xl font-medium text-white">
                      {vessel.name}
                    </h3>
                  </div>
                  <Ship className="h-7 w-7 text-sky-400/80" />
                </div>

                <div className="my-6 grid grid-cols-3 gap-3 border-y border-white/10 py-4 text-center">
                  <div>
                    <span className="block text-sm font-semibold text-white">
                      {vessel.suites}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Kapasitas
                    </span>
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-white">
                      {vessel.length}
                    </span>
                    <span className="text-[11px] text-slate-400">Panjang</span>
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-white">
                      {vessel.crew}
                    </span>
                    <span className="text-[11px] text-slate-400">Layanan</span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-300">
                  {vessel.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Anchor className="h-3.5 w-3.5 text-sky-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS SECTION */}
      <section
        id="destinations"
        className="mx-auto max-w-6xl px-4 py-24 md:px-8"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-sky-400">
              Destinations
            </span>
            <h2 className="mt-2 text-3xl font-light text-white md:text-4xl">
              Eksplorasi Kepulauan Timur
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Klik destinasi untuk mengubah pencahayaan atmosfer di bagian atas.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.name}
              onClick={() => {
                setMoodKey(dest.mood);
                document
                  .getElementById("hero")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group rounded-3xl border border-white/10 bg-slate-900/40 p-6 text-left transition hover:border-sky-400/50 hover:bg-slate-900/80"
            >
              <span className="text-[10px] uppercase tracking-widest text-sky-400">
                {dest.region}
              </span>
              <h3 className="mt-2 text-lg font-medium text-white group-hover:text-sky-200">
                {dest.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {dest.highlight}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* JOURNAL SECTION */}
      <section
        id="journal"
        className="border-t border-white/10 bg-slate-950/40 py-24"
      >
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-sky-400">
              Logbook &amp; Journal
            </span>
            <h2 className="mt-2 text-3xl font-light text-white md:text-4xl">
              Catatan dari Atas Geladak
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {JOURNAL_ENTRIES.map((entry) => (
              <article
                key={entry.title}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/35 p-6 transition hover:border-white/25"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="text-sky-400">{entry.category}</span>
                    <span>{entry.date}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-medium leading-snug text-white">
                    {entry.title}
                  </h3>
                </div>
                <p className="mt-6 text-xs text-slate-500">{entry.readTime}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#02050c] py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 md:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <Compass className="h-5 w-5 text-sky-400" />
              <span className="text-base font-semibold tracking-[0.22em] text-white">
                ADRA
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Perusahaan pelayaran ekspedisi mewah berbasis di Jakarta &amp;
              Labuan Bajo, Indonesia.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-sky-400" />{" "}
                hello@adracruises.com
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-sky-400" /> +6282144099040
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
              Navigasi
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#voyages" className="hover:text-white">
                  Signature Voyages
                </a>
              </li>
              <li>
                <a href="#vessels" className="hover:text-white">
                  Armada Kapal
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-white">
                  Destinasi Nusantara
                </a>
              </li>
              <li>
                <a href="#journal" className="hover:text-white">
                  Logbook &amp; Journal
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
              Private Dispatch
            </h4>
            <p className="mt-4 text-xs text-slate-400">
              Dapatkan kabar jadwal pelayaran terbaru dan penawaran kabin
              privat.
            </p>
            {newsletterDone ? (
              <p className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
                <CheckCircle2 className="h-4 w-4" /> Terima kasih telah
                berlangganan.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setNewsletterDone(true);
                }}
                className="mt-4 flex gap-2"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email Anda"
                  className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white outline-none focus:border-sky-400"
                />
                <button
                  type="submit"
                  className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-6xl border-t border-white/5 px-4 pt-6 text-center text-[11px] text-slate-500 md:px-8">
          © 2026 Adra Cruises Indonesia • Jakarta • Labuan Bajo
        </div>
      </footer>

      {/* RESERVATION MODAL */}
      <AnimatePresence>
        {reserveModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setReserveModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-white/15 bg-slate-950 p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-sky-400">
                    Concierge Reservation
                  </span>
                  <h3 className="mt-1 text-xl font-medium text-white">
                    Reserve Your Suite
                  </h3>
                </div>
                <button
                  onClick={() => setReserveModalOpen(false)}
                  className="rounded-full p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {bookingSubmitted ? (
                <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
                  <h4 className="mt-3 text-sm font-semibold text-white">
                    Permintaan Reservasi Diterima
                  </h4>
                  <p className="mt-1 text-xs text-slate-300">
                    Tim concierge Adra di Jakarta &amp; Labuan Bajo akan segera
                    menghubungi Anda untuk pelayaran{" "}
                    <strong>{selectedVoyage}</strong>.
                  </p>
                  <button
                    onClick={() => setReserveModalOpen(false)}
                    className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-semibold text-slate-950"
                  >
                    Selesai
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBookingSubmitted(true);
                  }}
                  className="mt-6 space-y-4 text-sm"
                >
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">
                      Pelayaran Pilihan
                    </label>
                    <input
                      type="text"
                      value={selectedVoyage}
                      onChange={(e) => setSelectedVoyage(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white outline-none focus:border-sky-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs text-slate-400">
                        Keberangkatan
                      </label>
                      <input
                        type="text"
                        value={departureMonth}
                        onChange={(e) => setDepartureMonth(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white outline-none focus:border-sky-400"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-400">
                        Jumlah Tamu
                      </label>
                      <input
                        type="text"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white outline-none focus:border-sky-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama Anda"
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white outline-none focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">
                      Email / WhatsApp
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="contoh@email.com atau +62..."
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white outline-none focus:border-sky-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-white py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    Kirim Permintaan Reservasi
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
