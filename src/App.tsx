import { useRef, useEffect, useState } from "react";
import {
  motion,
  useInView,
  AnimatePresence,
} from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import svgPaths from "./imports/svg-94oru558wn";

// ─── Smooth scroll helper ───────────────────────────────────────────────────
function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ─── Arrow icon (diagonal) used for feature bullets ─────────────────────────
function ArrowIcon({ color = "#272D4E" }: { color?: string }) {
  return (
    <div className="flex items-center justify-center shrink-0 w-[11px] h-[11px]">
      <div style={{ transform: "rotate(-45deg)" }}>
        <div
          style={{ position: "relative", width: 16, height: 0 }}
        >
          <div
            style={{
              position: "absolute",
              inset: "-7.36px -6.25% -7.36px 0",
            }}
          >
            <svg
              className="block"
              style={{ width: "100%", height: "100%" }}
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 17 14.7279"
            >
              <path d={svgPaths.p1e490ac0} fill={color} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Logo Icon ───────────────────────────────────────────────────────────────
function LogoIcon() {
  return (
    <div className="bg-[#272d4e] group-hover:bg-[#474c69] transition-colors duration-200 flex items-center justify-center rounded-[36px] shrink-0 w-11 h-11">
      <div className="overflow-clip rounded-[12px] w-7 h-7 flex items-center justify-center">
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "20.83% 8.33%",
            }}
          >
            <svg
              className="block"
              style={{ width: "100%", height: "100%" }}
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 23.3333 16.3333"
            >
              <path d={svgPaths.p27468900} fill="white" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Dot Grid Background ─────────────────────────────────────────────────────
function DotGrid() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          "radial-gradient(circle, #dde3f1 1.5px, transparent 1.5px)",
        backgroundSize: "70px 70px",
        opacity: 0.8,
      }}
    />
  );
}

// ─── Feature List Item ────────────────────────────────────────────────────────
function FeatureItem({
  text,
  light = false,
  onClick,
}: {
  text: string;
  light?: boolean;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={onClick}
      className="flex gap-3 items-center rounded-xl px-3 py-2 -mx-3"
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <motion.div
        animate={{ scale: hovered ? 1.35 : 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{ flexShrink: 0 }}
      >
        <ArrowIcon
          color={
            hovered
              ? light
                ? "#dde3f1"
                : "#474c69"
              : light
                ? "white"
                : "#272D4E"
          }
        />
      </motion.div>
      <motion.span
        animate={{ x: hovered ? 3 : 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 16,
          lineHeight: "24px",
          color: light ? "white" : "#272d4e",
        }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}

// ─── Card Feature Item (modern, for ServiceCard) ──────────────────────────────
function CardFeatureItem({ text }: { text: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="flex items-center gap-3 rounded-xl px-3 py-2 -mx-3"
    >
      {/* Arrow */}
      <motion.div
        animate={{ scale: hovered ? 1.35 : 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{ flexShrink: 0 }}
      >
        <ArrowIcon color={hovered ? "#474c69" : "#272d4e"} />
      </motion.div>
      {/* Text */}
      <motion.span
        animate={{ x: hovered ? 3 : 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 14,
          color: "#272d4e",
          lineHeight: "20px",
        }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}

// ─── Animated wrapper on scroll ───────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

// ─── Section Header (matches Figma spec) ─────────────────────────────────────
function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <FadeIn className="mb-20">
      <div className="flex flex-col gap-[12px] items-start">
        <h2
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: 32,
            lineHeight: "40px",
            color: "#272d4e",
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            fontSize: 20,
            lineHeight: "28px",
            color: "#474c69",
          }}
        >
          {subtitle}
        </p>
      </div>
    </FadeIn>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollTo(id), 300);
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center"
        style={{
          background:
            scrolled || menuOpen
              ? "rgba(255,255,255,0.97)"
              : "rgba(255,255,255,0.7)",
          backdropFilter: "blur(12px)",
          borderBottom:
            scrolled && !menuOpen
              ? "1px solid #e8ecf5"
              : "1px solid transparent",
          transition: "background 0.3s, border-color 0.3s",
        }}
      >
        <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav("hero")}
            className="flex items-center gap-4 cursor-pointer group"
            aria-label="Wróć do góry"
          >
            <LogoIcon />
            <span
              className="transition-colors duration-200 group-hover:text-[#474c69]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                fontSize: 16,
                color: "#272d4e",
                letterSpacing: "0.25px",
              }}
            >
              Moc BI
            </span>
          </button>

          {/* Desktop buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => scrollTo("services")}
              className="flex items-center justify-center px-9 py-3 rounded-2xl transition-all duration-200 hover:text-[#dde3f1]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: 16,
                color: "#272d4e",
                letterSpacing: "0.25px",
              }}
            >
              Oferta
            </button>
            <button
              onClick={() => scrollTo("about")}
              className="flex items-center justify-center px-9 py-3 rounded-full bg-[#272d4e] transition-all duration-200 hover:bg-[#474c69]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: 16,
                color: "#ffffff",
                letterSpacing: "0.25px",
              }}
            >
              Poznaj mnie
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="sm:hidden flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 hover:bg-[#f4f5f4]"
            aria-label={
              menuOpen ? "Zamknij menu" : "Otwórz menu"
            }
          >
            {menuOpen ? (
              <X size={22} color="#272d4e" />
            ) : (
              <Menu size={22} color="#272d4e" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-40 flex flex-col sm:hidden"
            style={{
              background: "rgba(255,255,255,0.97)",
              backdropFilter: "blur(12px)",
              paddingTop: 72,
            }}
          >
            <div className="flex flex-col gap-2 px-6 pt-10">
              {[
                { label: "Oferta", id: "services" },
                { label: "Poznaj mnie", id: "about" },
              ].map(({ label, id }, i) => (
                <MobileNavItem
                  key={id}
                  label={label}
                  delay={i * 0.07}
                  onClick={() => handleNav(id)}
                />
              ))}
            </div>

            {/* Divider + footer info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="mt-auto px-6 pb-12 flex flex-col gap-1"
            >
              <div
                className="h-px w-full mb-6"
                style={{ background: "#e8ecf5" }}
              />
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 13,
                  color: "#a3a5b2",
                }}
              >
                Moc BI Maciej Mikołajczyk
              </span>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 13,
                  color: "#a3a5b2",
                }}
              >
                NIP: 8131449029
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Mobile Nav Item ────────────────────────────────────────────────────────
function MobileNavItem({
  label,
  delay,
  onClick,
}: {
  label: string;
  delay: number;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay,
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setHovered(false)}
      className="flex items-center w-full py-5 rounded-2xl text-left"
      style={{ background: "white" }}
    >
      <motion.span
        animate={{
          color: hovered ? "#dde3f1" : "#272d4e",
          x: hovered ? 6 : 0,
        }}
        transition={{
          duration: 0.22,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          fontFamily: "Inter, sans-serif",
          fontWeight: 400,
          fontSize: 24,
          letterSpacing: "-0.1px",
          display: "block",
        }}
      >
        {label}
      </motion.span>
    </motion.button>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white pt-[72px]"
    >
      <DotGrid />

      {/* Gradient veil at bottom */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(255,255,255,0.95))",
        }}
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col items-start justify-center min-h-[calc(100vh-72px)]">
        <div className="max-w-3xl">
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.2,
            }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
              fontSize: "clamp(42px, 6vw, 72px)",
              lineHeight: 1.08,
              color: "#272d4e",
              letterSpacing: "-0.25px",
              marginBottom: 24,
            }}
          >
            Moc Twojego biznesu
            <br />
            tkwi w danych
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.35,
            }}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 20,
              color: "#474c69",
              lineHeight: 1.55,
              maxWidth: 520,
              marginBottom: 48,
            }}
          >
            Pomagam firmom uporządkować dane i procesy,
            dzięki czemu mogą skupić się na wynikach.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.5,
            }}
            className="flex items-center gap-4 flex-wrap"
          >
            <button
              onClick={() => scrollTo("services")}
              className="flex items-center gap-2 px-9 py-3 rounded-full bg-[#272d4e] text-white transition-all duration-200 hover:bg-[#474c69]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: 16,
                letterSpacing: "0.25px",
              }}
            >
              Zobacz ofertę
            </button>
            <button
              onClick={() => scrollTo("about")}
              className="flex items-center gap-2 px-9 py-3 rounded-full bg-white border border-[#272d4e]/30 text-[#474c69] transition-all duration-200 hover:border-[#272d4e] hover:text-[#272d4e]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: 16,
                letterSpacing: "0.25px",
              }}
            >
              Poznaj mnie
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          aria-hidden
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown
              size={22}
              color="#c4cce0"
              strokeWidth={1.5}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── SERVICE CARD ─────────────────────────────────────────────────────────────
interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  id?: string;
  delay?: number;
  number?: string;
}

function ServiceCard({
  title,
  description,
  features,
  id,
  delay = 0,
  number,
}: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <FadeIn delay={delay} className="h-full">
      <motion.div
        id={id}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        animate={{
          y: hovered ? -6 : 0,
          boxShadow: hovered
            ? "0 20px 48px rgba(39,45,78,0.10)"
            : "0 0px 0px rgba(39,45,78,0)",
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col h-full rounded-[36px] overflow-hidden"
        style={{ background: "#f4f5f4", cursor: "default" }}
      >
        <div className="flex flex-col h-full p-9">
          {/* Number + Title + description */}
          <div className="flex flex-col gap-4">
            {number && (
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: 11,
                  letterSpacing: "3px",
                  color: "#c4cce0",
                  textTransform: "uppercase",
                }}
              >
                {number}
              </span>
            )}
            <h3
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: 24,
                lineHeight: "32px",
                color: "#272d4e",
              }}
            >
              {title}
            </h3>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                lineHeight: "20px",
                color: "#474c69",
              }}
            >
              {description}
            </p>
          </div>

          {/* Features */}
          <div className="flex flex-col gap-4 mt-auto pt-10">
            {features.map((f, i) => (
              <CardFeatureItem key={i} text={f} />
            ))}
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
}

// ─── IMAGE TILE ───────────────────────────────────────────────────────────────
function ImageTile({
  delay = 0,
  flip = false,
  src,
}: {
  delay?: number;
  flip?: boolean;
  src?: string;
}) {
  const imgSrc =
    src ??
    "https://images.unsplash.com/photo-1665158744301-15b93f3ce251?q=80&w=3732&auto=format&fit=crop&ixlib=rb-4.1.0";
  return (
    <FadeIn delay={delay} className="h-full">
      <div
        className="relative rounded-[36px] overflow-hidden h-full"
        style={{ minHeight: 220 }}
      >
        <img
          src={imgSrc}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
          style={flip ? { transform: "scaleX(-1)" } : undefined}
        />
      </div>
    </FadeIn>
  );
}

// ─── SERVICES SECTION ─────────────────────────────────────────────────────────
const services = [
  {
    title: "Analiza danych i raportowanie",
    description:
      "Zmieniam dane w konkretne działania dzięki raportom i modelom danych.",
    features: [
      "Projektowanie modeli danych i KPI",
      "Power BI, Excel (VBA, Power Query)",
      "Raporty zarządcze i analizy operacyjne",
      "Uporządkowanie źródeł danych i logiki biznesowej",
    ],
  },
  {
    title: "Optymalizacja procesów i operacji",
    description:
      "Usprawniam procesy, żeby firmy mogły działać szybciej i efektywniej.",
    features: [
      "Mapowanie procesów i identyfikacja wąskich gardeł",
      "Usprawnienia operacyjne i standaryzacja",
      "Automatyzacja powtarzalnych zadań",
      "Współpraca między działami (IT, sprzedaż, finanse)",
    ],
  },
  {
    title: "Rozwój sprzedaży i e‑commerce",
    description:
      "Pomagam rozwijać sprzedaż, optymalizować oferty i wdrażać rozwiązania e‑commerce.",
    features: [
      "Strategia i rozwój sprzedaży B2B/B2C",
      "Optymalizacja lejka sprzedażowego i oferty polityki handlowej",
      "Rozwój e‑commerce i marketplace",
      "Narzędzia wspierające sprzedaż i obsługę klienta",
    ],
  },
];

function Services() {
  return (
    <section
      id="services"
      className="py-24"
      style={{ background: "#f9fafb" }}
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header */}
        <SectionHeader
          title="Jak mogę Ci pomóc"
          subtitle="Łączę sprzedaż, technologię i dane, aby zwiększać przychody i poprawiać konwersję."
        />

        {/* Mobile: single column */}
        <div className="flex flex-col gap-6 md:hidden">
          <ServiceCard
            id="service-0"
            {...services[0]}
            delay={0}
          />
          <div style={{ height: 220 }}>
            <ImageTile delay={0.1} />
          </div>
          <ServiceCard
            id="service-1"
            {...services[1]}
            delay={0.08}
          />
          <ServiceCard
            id="service-2"
            {...services[2]}
            delay={0.16}
          />
        </div>

        {/* Desktop: bento grid */}
        <div
          className="hidden md:grid gap-6"
          style={{
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "auto auto",
          }}
        >
          <div style={{ gridColumn: 1, gridRow: 1 }}>
            <ServiceCard
              id="service-0"
              {...services[0]}
              delay={0}
            />
          </div>
          <div style={{ gridColumn: 2, gridRow: 1 }}>
            <ImageTile delay={0.1} />
          </div>
          <div style={{ gridColumn: 3, gridRow: 1 }}>
            <ServiceCard
              id="service-2"
              {...services[2]}
              delay={0.2}
            />
          </div>
          <div style={{ gridColumn: 1, gridRow: 2 }}>
            <ImageTile delay={0.15} flip />
          </div>
          <div style={{ gridColumn: 2, gridRow: 2 }}>
            <ServiceCard
              id="service-1"
              {...services[1]}
              delay={0.1}
            />
          </div>
          <div style={{ gridColumn: 3, gridRow: 2 }}>
            <ImageTile delay={0.25} />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT SECTION ──────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header */}
        <FadeIn className="mb-12">
          <div className="flex flex-col gap-[12px] items-start">
            <h2
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: 32,
                lineHeight: "40px",
                color: "#272d4e",
              }}
            >
              Poznaj mnie
            </h2>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: 20,
                lineHeight: "28px",
                color: "#474c69",
              }}
            >
              Pomagam firmom uporządkować procesy i wdrożyć
              rozwiązania, które zmieniają wyniki.
            </p>
          </div>
        </FadeIn>

        {/* Content block */}
        <FadeIn delay={0.1}>
          <motion.div
            className="rounded-[36px] overflow-hidden flex flex-col md:flex-row"
            style={{ minHeight: 400 }}
            whileHover={{
              y: -6,
              boxShadow: "0 20px 48px rgba(39,45,78,0.10)",
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Dark panel */}
            <div
              className="relative flex-shrink-0 flex flex-col p-10 md:p-12 md:w-[345px] overflow-hidden"
              style={{
                background: "#272d4e",
                minHeight: 280,
              }}
            >
              {/* Abstract tech visual */}
              <div className="absolute inset-0 overflow-hidden rounded-[36px] md:rounded-none">
                <div
                  aria-hidden
                  className="absolute left-0 top-0 w-full h-full"
                  style={{
                    backgroundImage:
                      'url(\'data:image/svg+xml;utf8,<svg viewBox="0 0 345 369" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"><rect x="0" y="0" height="100%" width="100%" fill="url(%23grad)" opacity="1"/><defs><radialGradient id="grad" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="10" gradientTransform="matrix(-12.55 -27.45 -27.45 12.55 298.5 327)"><stop stop-color="rgba(221,227,241,0.12)" offset="0.0043478"/><stop stop-color="rgba(111,114,121,0.06)" offset="0.36996"/><stop stop-color="rgba(0,0,0,0)" offset="0.73558"/></radialGradient></defs></svg>\')',
                    backgroundSize: "100% 100%",
                  }}
                />
              </div>

              <div className="relative z-10">
                <div
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 400,
                    fontSize: 28,
                    lineHeight: "36px",
                    color: "white",
                    marginBottom: 8,
                  }}
                >
                  Maciej
                  <br />
                  Mikołajczyk
                </div>
                <div
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                    fontSize: 12,
                    lineHeight: "16px",
                    color: "#dde3f1",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  Konsultant
                </div>
              </div>
            </div>

            {/* Light panel */}
            <div
              className="flex-1 p-10 md:p-12 flex flex-col gap-9"
              style={{ background: "#f4f5f4" }}
            >
              {/* Paragraphs */}
              <div className="flex flex-col gap-[36px]">
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 16,
                    lineHeight: "24px",
                    color: "#272d4e",
                  }}
                >
                  Nazywam się{" "}
                  <strong style={{ fontWeight: 700 }}>
                    Maciej Mikołajczyk
                  </strong>
                  . Pomagam firmom uporządkować procesy,
                  zrozumieć dane i wdrożyć rozwiązania, które
                  zmieniają wyniki. Łączę{" "}
                  <strong style={{ fontWeight: 700 }}>
                    doświadczenie sprzedażowe, operacyjne i 
                    technologiczne
                  </strong>
                  .
                </p>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 16,
                    lineHeight: "24px",
                    color: "#272d4e",
                  }}
                >
                  W pracy stawiam na{" "}
                  <strong style={{ fontWeight: 700 }}>
                    prostotę i skuteczność
                  </strong>
                  . Projektuję rozwiązania, które są zrozumiałe
                  dla zespołów i wspierają codzienną pracę. Od
                  raportów i modeli analitycznych, przez
                  automatyzację powtarzalnych zadań, po
                  uporządkowane procesy, które pozwalają firmie{" "}
                  <strong style={{ fontWeight: 700 }}>
                    działać szybciej i bardziej przewidywalnie
                  </strong>
                  .
                </p>
                {/* Mobile-only extra paragraphs */}
                <p
                  className="md:hidden"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 16,
                    lineHeight: "24px",
                    color: "#272d4e",
                  }}
                >
                  Przez lata odpowiadałem za sprzedaż, operacje
                  i rozwój biznesu w organizacji <strong style={{ fontWeight: 700 }}>
                  o rocznych
                  przychodach przekraczających 200 mln zł
                  </strong>.
                  Zarządzałem zespołami sprzedażowymi, wdrażałem
                  nowe modele dystrybucji i rozwijałem sprzedaż
                  detaliczną, B2C i B2B.
                </p>
                <p
                  className="md:hidden"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 16,
                    lineHeight: "24px",
                    color: "#272d4e",
                  }}
                >
                  Optymalizowałem procesy sprzedażowe i 
                  operacyjne, obniżając koszty, {" "}
                  <strong style={{ fontWeight: 700 }}>
                  skracając czas analizy danych
                  i zwiększając efektywność zespołów
                  </strong>. Współpracowałem z działami IT,
                  marketingu, logistyki i finansów.
                </p>
              </div>

              {/* Bullets — desktop only (dark) */}
              <div className="hidden md:flex flex-col gap-[16px] mt-auto">
                {[
                  "Analiza danych i raportowanie",
                  "Rozwój sprzedaży i e\u2011commerce",
                  "Optymalizacja procesów i operacji",
                ].map((text) => (
                  <FeatureItem
                    key={text}
                    text={text}
                    onClick={() => scrollTo("services")}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#272d4e] py-8 md:py-12">
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col gap-[64px] md:gap-[96px]">
        {/* Sections */}
        <div className="flex flex-col gap-[32px] items-start w-full md:flex-row md:justify-between md:gap-0">
          {/* Company */}
          <div className="flex flex-col gap-[12px] items-start md:gap-[24px] w-[200px]">
            {/* mobile label */}
            <p
              className="md:hidden"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: 16,
                lineHeight: "24px",
                color: "white",
              }}
            >
              Dane firmowe
            </p>
            {/* desktop label */}
            <p
              className="hidden md:block"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: 20,
                lineHeight: "28px",
                color: "white",
              }}
            >
              Dane firmowe
            </p>
            <div className="flex flex-col gap-[8px] items-start w-full">
              {/* mobile content */}
              <p
                className="md:hidden"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: 14,
                  lineHeight: "20px",
                  color: "white",
                }}
              >
                Moc BI Maciej Mikołajczyk
              </p>
              <p
                className="md:hidden"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: 14,
                  lineHeight: "20px",
                  color: "white",
                }}
              >
                NIP: 8131449029
              </p>
              {/* desktop content */}
              <p
                className="hidden md:block"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: 16,
                  lineHeight: "24px",
                  color: "white",
                }}
              >
                Moc BI Maciej Mikołajczyk
              </p>
              <p
                className="hidden md:block"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: 16,
                  lineHeight: "24px",
                  color: "white",
                }}
              >
                NIP: 8131449029
              </p>
            </div>
          </div>

          {/* Follow */}
          <div className="flex flex-col gap-[12px] items-start md:gap-[24px] w-[160px]">
            {/* mobile label */}
            <p
              className="md:hidden"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: 16,
                lineHeight: "24px",
                color: "white",
              }}
            >
              Obserwuj
            </p>
            {/* desktop label */}
            <p
              className="hidden md:block"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: 20,
                lineHeight: "28px",
                color: "white",
              }}
            >
              Obserwuj
            </p>
            <a
              href="https://www.linkedin.com/in/maciej-mikolajczyk"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-[2px] items-start w-fit"
            >
              {/* mobile link */}
              <p
                className="md:hidden"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: 14,
                  lineHeight: "20px",
                  color: "white",
                  whiteSpace: "nowrap",
                }}
              >
                LinkedIn
              </p>
              {/* desktop link */}
              <p
                className="hidden md:block"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: 16,
                  lineHeight: "24px",
                  color: "white",
                  whiteSpace: "nowrap",
                }}
              >
                LinkedIn
              </p>
              <div className="relative h-px w-full overflow-hidden">
                <div
                  className="h-px w-full group-hover:w-0 transition-all duration-300 origin-left"
                  style={{ background: "white" }}
                />
              </div>
            </a>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-[12px] items-start w-full md:gap-[16px]">
          {/* Privacy link — above the line, left-aligned */}
          <a
            href={`${import.meta.env.BASE_URL}polityka-prywatnosci.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity duration-200 hover:opacity-100"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              fontSize: 12,
              lineHeight: "16px",
              color: "white",
              letterSpacing: "0.5px",
              whiteSpace: "nowrap",
              opacity: 0.6,
              textDecoration: "none",
            }}
          >
            Polityka prywatności
          </a>

          {/* Divider */}
          <div
            className="h-px w-full"
            style={{ background: "white" }}
          />

          {/* Copyright */}
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              fontSize: 12,
              lineHeight: "16px",
              color: "white",
              letterSpacing: "0.5px",
              whiteSpace: "nowrap",
            }}
          >
            © 2026 Maciej Mikołajczyk. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT ────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Footer />
    </div>
  );
}
