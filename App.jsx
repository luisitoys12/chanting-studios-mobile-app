const { useState, useEffect, useRef } = React;

/* ─── TWEAKABLE TOKENS ─── */
const T = /*EDITMODE-BEGIN*/{
  "accentHue": 38,
  "bgBase": "oklch(0.12 0.015 270)",
  "surfaceElevated": "oklch(0.16 0.015 270)",
  "accentColor": "oklch(0.78 0.16 38)",
  "accentWarm": "oklch(0.72 0.18 55)",
  "textPrimary": "oklch(0.95 0.008 80)",
  "textMuted": "oklch(0.58 0.01 270)",
  "dangerColor": "oklch(0.65 0.2 25)",
  "successColor": "oklch(0.72 0.17 155)",
  "fontDisplay": "'Bricolage Grotesque', sans-serif",
  "fontBody": "'Outfit', sans-serif"
}/*EDITMODE-END*/;

const COLORS = {
  bg: "var(--ocd-tweak-bg-base)",
  surface: "var(--ocd-tweak-surface-elevated)",
  accent: "var(--ocd-tweak-accent-color)",
  accentWarm: "var(--ocd-tweak-accent-warm)",
  text: "var(--ocd-tweak-text-primary)",
  muted: "var(--ocd-tweak-text-muted)",
  danger: "var(--ocd-tweak-danger-color)",
  success: "var(--ocd-tweak-success-color)",
  card: "oklch(0.18 0.018 270)",
  cardHover: "oklch(0.21 0.02 270)",
  border: "oklch(0.22 0.015 270)",
  overlay: "oklch(0.08 0.02 270 / 0.85)",
  gradient1: "linear-gradient(135deg, oklch(0.55 0.18 38), oklch(0.45 0.2 25))",
  gradient2: "linear-gradient(135deg, oklch(0.3 0.08 270), oklch(0.15 0.02 270))",
  gradientCard: "linear-gradient(180deg, oklch(0.22 0.03 38 / 0.4), oklch(0.18 0.018 270))",
};

const FONTS = {
  display: "var(--ocd-tweak-font-display)",
  body: "var(--ocd-tweak-font-body)",
};

/* ─── MOCK DATA ─── */
const LIVE_STATIONS = [
  { id: 1, name: "Chanting Prime", freq: "FM 98.5", genre: "Pop & Hits", listeners: "12.4K", color: "oklch(0.55 0.2 38)", isLive: true },
  { id: 2, name: "Chanting Urbano", freq: "FM 101.2", genre: "Reggaetón & Trap", listeners: "8.7K", color: "oklch(0.5 0.22 300)", isLive: true },
  { id: 3, name: "Chanting Clásica", freq: "FM 89.9", genre: "Rock & Indie", listeners: "5.2K", color: "oklch(0.5 0.18 155)", isLive: false },
  { id: 4, name: "Chanting Noche", freq: "FM 104.7", genre: "Electrónica & Deep", listeners: "3.1K", color: "oklch(0.45 0.2 270)", isLive: true },
  { id: 5, name: "Chanting Baile", freq: "FM 96.3", genre: "Salsa & Bachata", listeners: "9.8K", color: "oklch(0.6 0.2 55)", isLive: true },
];

const NEWS_ITEMS = [
  { id: 1, category: "Música", title: "Bad Bunny anuncia gira mundial 2025 con fechas en Latinoamérica", time: "Hace 2h", hot: true, image: "🎤" },
  { id: 2, category: "Cultura", title: "Festival de Cine de Cannes premia a directora argentina por segunda vez", time: "Hace 4h", hot: false, image: "🎬" },
  { id: 3, category: "Tendencias", title: "El nuevo álbum de Rosalía rompe récords en Spotify con 200M reproducciones", time: "Hace 5h", hot: true, image: "🎵" },
  { id: 4, category: "Deportes", title: "La Liga MX confirma expansión a 20 equipos para la temporada 2026", time: "Hace 6h", hot: false, image: "⚽" },
  { id: 5, category: "Tecnología", title: "Apple presenta los AirPods Studio con audio espacial de nueva generación", time: "Hace 7h", hot: false, image: "🎧" },
  { id: 6, category: "Música", title: "Shakira y Karol G confirman colaboración inesperada en nuevo single", time: "Hace 8h", hot: true, image: "🎶" },
  { id: 7, category: "Entretenimiento", title: "Netflix anuncia nueva serie basada en la vida de Selena Quintanilla", time: "Hace 10h", hot: false, image: "📺" },
];

const PODCASTS = [
  { id: 1, name: "El Micrófono", host: "Carlos Mendoza", episodes: 148, desc: "Conversaciones profundas con los artistas del momento", color: "oklch(0.55 0.18 38)" },
  { id: 2, name: "Noche de Podcast", host: "Ana Sofía Reyes", episodes: 92, desc: "Historias que salen después de la medianoche", color: "oklch(0.45 0.2 270)" },
  { id: 3, name: "Ritmo y Alma", host: "DJ Memo", episodes: 210, desc: "Detrás de los beats que mueven al mundo", color: "oklch(0.5 0.22 155)" },
  { id: 4, name: "Chanting Deportes", host: "Roberto Garza", episodes: 305, desc: "Análisis y debate del deporte latino", color: "oklch(0.6 0.2 55)" },
];

const SCHEDULE = [
  { time: "06:00", show: "Buenos Días Chanting", host: "María López", active: false },
  { time: "10:00", show: "El Show de la Mañana", host: "Pedro y Lucía", active: false },
  { time: "14:00", show: "Tarde Libre", host: "Diego Alonso", active: true },
  { time: "18:00", show: "Hora Rush", host: "Valentina Cruz", active: false },
  { time: "21:00", show: "Chanting Noche Live", host: "Elenco Completo", active: false },
];

/* ─── ICONS (inline SVG) ─── */
const Icons = {
  home: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? COLORS.accent : COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  radio: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? COLORS.accent : COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2" />
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      <path d="M7.76 16.24a6 6 0 0 1 0-8.49" />
      <path d="M4.93 19.07a10 10 0 0 1 0-14.14" />
    </svg>
  ),
  news: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? COLORS.accent : COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8" />
      <path d="M15 18h-5" />
      <path d="M10 6h8v4h-8z" />
    </svg>
  ),
  podcast: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? COLORS.accent : COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  ),
  profile: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? COLORS.accent : COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  play: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={COLORS.text} stroke="none">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  ),
  pause: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={COLORS.text} stroke="none">
      <rect x="6" y="4" width="4" height="16" />
      <rect x="14" y="4" width="4" height="16" />
    </svg>
  ),
  skipBack: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="19 20 9 12 19 4 19 20" />
      <line x1="5" y1="19" x2="5" y2="5" />
    </svg>
  ),
  skipFwd: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 4 15 12 5 20 5 4" />
      <line x1="19" y1="5" x2="19" y2="19" />
    </svg>
  ),
  volume: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  ),
  heart: (filled) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? COLORS.danger : "none"} stroke={filled ? COLORS.danger : COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  signal: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={COLORS.danger} stroke="none">
      <circle cx="12" cy="12" r="5" />
    </svg>
  ),
  users: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  chevronRight: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={COLORS.muted} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  search: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  bell: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  clock: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={COLORS.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  headphones: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={COLORS.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  ),
};

/* ─── COMPONENTS ─── */

function GrainOverlay() {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none",
      opacity: 0.035,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
    }} />
  );
}

function Header() {
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 16px",
      background: "var(--ocd-tweak-bg-base)",
      borderBottom: `1px solid ${COLORS.border}`,
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: COLORS.gradient1,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONTS.display, fontWeight: 800, fontSize: 16, color: "#fff",
          letterSpacing: "-0.02em",
        }}>CS</div>
        <div>
          <div style={{
            fontFamily: FONTS.display, fontWeight: 700, fontSize: 17,
            color: COLORS.text, letterSpacing: "-0.02em", lineHeight: 1.1,
          }}>Chanting</div>
          <div style={{
            fontFamily: FONTS.body, fontWeight: 400, fontSize: 11,
            color: COLORS.muted, letterSpacing: "0.06em", textTransform: "uppercase",
          }}>Studios</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button className="touch-target" style={{ background: "none", border: "none", cursor: "pointer", padding: 6 }}>
          {Icons.search}
        </button>
        <button className="touch-target" style={{ background: "none", border: "none", cursor: "pointer", padding: 6, position: "relative" }}>
          {Icons.bell}
          <span style={{
            position: "absolute", top: 4, right: 4, width: 8, height: 8,
            borderRadius: "50%", background: COLORS.danger,
          }} />
        </button>
      </div>
    </header>
  );
}

function LiveBanner() {
  return (
    <div style={{
      margin: "16px 16px 0",
      padding: "20px",
      borderRadius: 16,
      background: `linear-gradient(135deg, oklch(0.45 0.22 38), oklch(0.35 0.2 25))`,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: -20, right: -20, width: 120, height: 120,
        borderRadius: "50%", background: "oklch(1 0 0 / 0.08)",
      }} />
      <div style={{
        position: "absolute", bottom: -30, left: -10, width: 80, height: 80,
        borderRadius: "50%", background: "oklch(1 0 0 / 0.05)",
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 6, marginBottom: 10,
        }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            background: "oklch(1 0 0 / 0.18)", padding: "4px 10px", borderRadius: 20,
            fontFamily: FONTS.body, fontWeight: 600, fontSize: 11, color: "#fff",
            letterSpacing: "0.04em", textTransform: "uppercase",
          }}>
            {Icons.signal} EN VIVO
          </span>
          <span style={{
            fontFamily: FONTS.body, fontSize: 12, color: "oklch(1 0 0 / 0.6)",
          }}>12,400 escuchando</span>
        </div>
        <h2 style={{
          fontFamily: FONTS.display, fontWeight: 700, fontSize: 24,
          color: "#fff", margin: "0 0 4px", letterSpacing: "-0.02em", lineHeight: 1.15,
        }}>Chanting Prime</h2>
        <p style={{
          fontFamily: FONTS.body, fontSize: 14, color: "oklch(1 0 0 / 0.7)", margin: 0,
        }}>Pop & Hits · FM 98.5</p>
      </div>
    </div>
  );
}

function SectionHeader({ title, action }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "20px 16px 10px",
    }}>
      <h3 style={{
        fontFamily: FONTS.display, fontWeight: 700, fontSize: 20,
        color: COLORS.text, margin: 0, letterSpacing: "-0.01em",
      }}>{title}</h3>
      {action && (
        <button style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: FONTS.body, fontSize: 13, color: COLORS.accent,
          fontWeight: 600, padding: "8px 4px",
          display: "flex", alignItems: "center", gap: 4,
        }}>
          {action} {Icons.chevronRight}
        </button>
      )}
    </div>
  );
}

function StationCard({ station, onPlay }) {
  return (
    <button
      onClick={() => onPlay(station)}
      style={{
        flex: "0 0 260px", borderRadius: 14, overflow: "hidden",
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        cursor: "pointer", textAlign: "left",
        transition: "transform 0.15s, border-color 0.15s",
        padding: 0,
      }}
      onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.97)"}
      onMouseUp={(e) => e.currentTarget.style.transform = ""}
      onMouseLeave={(e) => e.currentTarget.style.transform = ""}
    >
      <div style={{
        height: 90, background: `linear-gradient(135deg, ${station.color}, oklch(0.2 0.05 270))`,
        display: "flex", alignItems: "flex-end", padding: "12px 14px",
        position: "relative",
      }}>
        {station.isLive && (
          <span style={{
            position: "absolute", top: 10, right: 10,
            display: "flex", alignItems: "center", gap: 4,
            background: "oklch(1 0 0 / 0.2)", padding: "3px 8px", borderRadius: 10,
            fontFamily: FONTS.body, fontSize: 10, fontWeight: 600, color: "#fff",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.danger }} />
            LIVE
          </span>
        )}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
        }}>
          {Icons.headphones}
          <span style={{
            fontFamily: FONTS.body, fontSize: 12, color: "oklch(1 0 0 / 0.8)",
          }}>{station.listeners}</span>
        </div>
      </div>
      <div style={{ padding: "12px 14px" }}>
        <div style={{
          fontFamily: FONTS.display, fontWeight: 700, fontSize: 15,
          color: COLORS.text, marginBottom: 2, letterSpacing: "-0.01em",
        }}>{station.name}</div>
        <div style={{
          fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted,
        }}>{station.genre} · {station.freq}</div>
      </div>
    </button>
  );
}

function StationsCarousel({ onPlay }) {
  const scrollRef = useRef(null);
  return (
    <div style={{ position: "relative" }}>
      <div
        ref={scrollRef}
        style={{
          display: "flex", gap: 12, overflowX: "auto",
          padding: "4px 16px 16px",
          scrollbarWidth: "none", msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {LIVE_STATIONS.map(s => <StationCard key={s.id} station={s} onPlay={onPlay} />)}
      </div>
    </div>
  );
}

function NewsCard({ item }) {
  return (
    <button style={{
      display: "flex", gap: 12, alignItems: "flex-start",
      padding: "14px 16px",
      background: "none", border: "none", borderBottom: `1px solid ${COLORS.border}`,
      cursor: "pointer", width: "100%", textAlign: "left",
      transition: "background 0.15s",
    }}
    onMouseDown={(e) => e.currentTarget.style.background = COLORS.surface}
    onMouseUp={(e) => e.currentTarget.style.background = "none"}
    onMouseLeave={(e) => e.currentTarget.style.background = "none"}
    >
      <div style={{
        width: 52, height: 52, borderRadius: 12, flexShrink: 0,
        background: COLORS.gradient2,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 24,
      }}>{item.image}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
          <span style={{
            fontFamily: FONTS.body, fontSize: 11, fontWeight: 600,
            color: item.hot ? COLORS.accent : COLORS.muted,
            textTransform: "uppercase", letterSpacing: "0.04em",
          }}>{item.category}</span>
          {item.hot && (
            <span style={{
              fontFamily: FONTS.body, fontSize: 9, fontWeight: 700,
              color: COLORS.danger, background: "oklch(0.65 0.2 25 / 0.15)",
              padding: "1px 6px", borderRadius: 6,
            }}>HOT</span>
          )}
          <span style={{ display: "flex", alignItems: "center", gap: 3, marginLeft: "auto" }}>
            {Icons.clock}
            <span style={{ fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted }}>{item.time}</span>
          </span>
        </div>
        <div style={{
          fontFamily: FONTS.body, fontSize: 14, fontWeight: 500, color: COLORS.text,
          lineHeight: 1.35, overflow: "hidden", textOverflow: "ellipsis",
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
        }}>{item.title}</div>
      </div>
    </button>
  );
}

function PodcastCard({ podcast }) {
  return (
    <button style={{
      flex: "0 0 160px", borderRadius: 14, overflow: "hidden",
      background: COLORS.card, border: `1px solid ${COLORS.border}`,
      cursor: "pointer", textAlign: "left", padding: 0,
      transition: "transform 0.15s",
    }}
    onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.97)"}
    onMouseUp={(e) => e.currentTarget.style.transform = ""}
    onMouseLeave={(e) => e.currentTarget.style.transform = ""}
    >
      <div style={{
        height: 100,
        background: `linear-gradient(135deg, ${podcast.color}, oklch(0.18 0.03 270))`,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative",
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 14,
          background: "oklch(1 0 0 / 0.12)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {Icons.headphones}
        </div>
      </div>
      <div style={{ padding: "12px 12px 14px" }}>
        <div style={{
          fontFamily: FONTS.display, fontWeight: 700, fontSize: 14,
          color: COLORS.text, marginBottom: 2, letterSpacing: "-0.01em",
        }}>{podcast.name}</div>
        <div style={{
          fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted, marginBottom: 4,
        }}>{podcast.host}</div>
        <div style={{
          fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted,
          overflow: "hidden", textOverflow: "ellipsis",
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
        }}>{podcast.desc}</div>
        <div style={{
          fontFamily: FONTS.body, fontSize: 10, color: COLORS.accent, marginTop: 6, fontWeight: 600,
        }}>{podcast.episodes} episodios</div>
      </div>
    </button>
  );
}

function PodcastsCarousel() {
  return (
    <div>
      <div style={{
        display: "flex", gap: 12, overflowX: "auto",
        padding: "4px 16px 16px",
        scrollbarWidth: "none",
      }}>
        {PODCASTS.map(p => <PodcastCard key={p.id} podcast={p} />)}
      </div>
    </div>
  );
}

function ScheduleItem({ item }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 14,
      padding: "12px 16px",
      borderBottom: `1px solid ${COLORS.border}`,
      background: item.active ? "oklch(0.78 0.16 38 / 0.06)" : "transparent",
    }}>
      <div style={{
        fontFamily: FONTS.body, fontSize: 14, fontWeight: 700,
        color: item.active ? COLORS.accent : COLORS.muted,
        width: 50, flexShrink: 0, fontVariantNumeric: "tabular-nums",
      }}>{item.time}</div>
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: FONTS.body, fontSize: 14, fontWeight: 600,
          color: item.active ? COLORS.text : "oklch(0.75 0.01 270)",
        }}>{item.show}</div>
        <div style={{
          fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted,
        }}>{item.host}</div>
      </div>
      {item.active && (
        <span style={{
          display: "flex", alignItems: "center", gap: 4,
          background: "oklch(0.78 0.16 38 / 0.12)", padding: "4px 10px", borderRadius: 8,
          fontFamily: FONTS.body, fontSize: 11, fontWeight: 600, color: COLORS.accent,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: "50%", background: COLORS.danger,
            animation: "pulse 1.5s ease-in-out infinite",
          }} />
          AHORA
        </span>
      )}
    </div>
  );
}

function MiniPlayer({ station, isPlaying, onToggle }) {
  if (!station) return null;
  return (
    <div style={{
      position: "fixed", bottom: 56, left: 0, right: 0, zIndex: 90,
      background: COLORS.surface,
      borderTop: `1px solid ${COLORS.border}`,
      padding: "10px 16px",
      display: "flex", alignItems: "center", gap: 12,
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
        background: `linear-gradient(135deg, ${station.color}, oklch(0.25 0.05 270))`,
        display: "flex", alignItems: "center", justifyContent: "center",
        animation: isPlaying ? "pulse 2s ease-in-out infinite" : "none",
      }}>
        {Icons.headphones}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: FONTS.body, fontSize: 13, fontWeight: 600,
          color: COLORS.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        }}>{station.name}</div>
        <div style={{
          fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted,
        }}>{station.genre}</div>
      </div>
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <button
          className="touch-target"
          onClick={onToggle}
          style={{
            width: 44, height: 44, borderRadius: "50%",
            background: COLORS.accent, border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "transform 0.15s",
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.9)"}
          onMouseUp={(e) => e.currentTarget.style.transform = ""}
        >
          {isPlaying ? Icons.pause : Icons.play}
        </button>
      </div>
    </div>
  );
}

function BottomNav({ active, onChange }) {
  const tabs = [
    { key: "home", label: "Inicio", icon: Icons.home },
    { key: "live", label: "En Vivo", icon: Icons.radio },
    { key: "news", label: "Noticias", icon: Icons.news },
    { key: "podcasts", label: "Podcasts", icon: Icons.podcast },
    { key: "profile", label: "Perfil", icon: Icons.profile },
  ];
  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
      height: 56, paddingBottom: "env(safe-area-inset-bottom, 0px)",
      background: COLORS.surface,
      borderTop: `1px solid ${COLORS.border}`,
      display: "flex", alignItems: "center", justifyContent: "space-around",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
    }}>
      {tabs.map(tab => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className="touch-target"
          style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            background: "none", border: "none", cursor: "pointer",
            padding: "4px 12px", minWidth: 56,
            transition: "opacity 0.15s",
          }}
        >
          {tab.icon(active === tab.key)}
          <span style={{
            fontFamily: FONTS.body, fontSize: 10, fontWeight: active === tab.key ? 600 : 400,
            color: active === tab.key ? COLORS.accent : COLORS.muted,
            letterSpacing: "0.02em",
          }}>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ─── PAGES ─── */
function HomePage({ onPlay }) {
  return (
    <div>
      <LiveBanner />
      <SectionHeader title="Estaciones en vivo" action="Ver todas" />
      <StationsCarousel onPlay={onPlay} />
      <SectionHeader title="Últimas noticias" action="Ver todas" />
      <div>
        {NEWS_ITEMS.slice(0, 4).map(item => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
      <SectionHeader title="Podcasts populares" action="Explorar" />
      <PodcastsCarousel />
      <div style={{ height: 24 }} />
    </div>
  );
}

function LivePage({ onPlay, currentStation }) {
  return (
    <div>
      <SectionHeader title="Estaciones en vivo" />
      <div style={{ padding: "0 16px" }}>
        <p style={{
          fontFamily: FONTS.body, fontSize: 13, color: COLORS.muted,
          margin: "0 0 16px", lineHeight: 1.5,
        }}>Selecciona una estación para empezar a escuchar en vivo.</p>
      </div>
      <div>
        {LIVE_STATIONS.map(station => (
          <button
            key={station.id}
            onClick={() => onPlay(station)}
            style={{
              display: "flex", alignItems: "center", gap: 14,
              width: "100%", padding: "14px 16px", background: "none", border: "none",
              borderBottom: `1px solid ${COLORS.border}`,
              cursor: "pointer", textAlign: "left",
              background: currentStation?.id === station.id ? "oklch(0.78 0.16 38 / 0.06)" : "transparent",
            }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: 12, flexShrink: 0,
              background: `linear-gradient(135deg, ${station.color}, oklch(0.2 0.05 270))`,
              display: "flex", alignItems: "center", justifyContent: "center",
              animation: currentStation?.id === station.id ? "pulse 2s ease-in-out infinite" : "none",
            }}>
              {Icons.headphones}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  fontFamily: FONTS.display, fontWeight: 700, fontSize: 15,
                  color: COLORS.text, letterSpacing: "-0.01em",
                }}>{station.name}</span>
                {station.isLive && (
                  <span style={{
                    display: "flex", alignItems: "center", gap: 3,
                    fontFamily: FONTS.body, fontSize: 9, fontWeight: 600,
                    color: "#fff", background: "oklch(1 0 0 / 0.15)",
                    padding: "2px 6px", borderRadius: 6,
                  }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: COLORS.danger }} />
                    LIVE
                  </span>
                )}
              </div>
              <div style={{
                fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted, marginTop: 2,
              }}>{station.genre} · {station.freq}</div>
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: 4,
            }}>
              {Icons.users}
              <span style={{
                fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted,
              }}>{station.listeners}</span>
            </div>
          </button>
        ))}
      </div>
      <SectionHeader title="Programación de hoy" />
      <div>
        {SCHEDULE.map((item, i) => <ScheduleItem key={i} item={item} />)}
      </div>
      <div style={{ height: 24 }} />
    </div>
  );
}

function NewsPage() {
  const [filter, setFilter] = useState("Todas");
  const filters = ["Todas", "Música", "Cultura", "Tendencias", "Deportes", "Tecnología"];
  const filtered = filter === "Todas" ? NEWS_ITEMS : NEWS_ITEMS.filter(n => n.category === filter);

  return (
    <div>
      <div style={{
        display: "flex", gap: 8, overflowX: "auto",
        padding: "8px 16px 4px", scrollbarWidth: "none",
      }}>
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              flex: "0 0 auto", padding: "8px 16px", borderRadius: 20,
              fontFamily: FONTS.body, fontSize: 13, fontWeight: 500,
              background: filter === f ? COLORS.accent : COLORS.card,
              color: filter === f ? "#fff" : COLORS.muted,
              border: `1px solid ${filter === f ? "transparent" : COLORS.border}`,
              cursor: "pointer", whiteSpace: "nowrap",
              transition: "all 0.15s",
            }}
          >{f}</button>
        ))}
      </div>
      <div>
        {filtered.map(item => <NewsCard key={item.id} item={item} />)}
      </div>
      <div style={{ height: 24 }} />
    </div>
  );
}

function PodcastsPage() {
  return (
    <div>
      <SectionHeader title="Podcasts populares" />
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12,
        padding: "4px 16px 16px",
      }}>
        {PODCASTS.map(podcast => (
          <button key={podcast.id} style={{
            borderRadius: 14, overflow: "hidden",
            background: COLORS.card, border: `1px solid ${COLORS.border}`,
            cursor: "pointer", textAlign: "left", padding: 0,
            transition: "transform 0.15s",
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.97)"}
          onMouseUp={(e) => e.currentTarget.style.transform = ""}
          onMouseLeave={(e) => e.currentTarget.style.transform = ""}
          >
            <div style={{
              height: 80,
              background: `linear-gradient(135deg, ${podcast.color}, oklch(0.18 0.03 270))`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: "oklch(1 0 0 / 0.12)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>{Icons.headphones}</div>
            </div>
            <div style={{ padding: "10px 12px 14px" }}>
              <div style={{
                fontFamily: FONTS.display, fontWeight: 700, fontSize: 14,
                color: COLORS.text, marginBottom: 2, letterSpacing: "-0.01em",
              }}>{podcast.name}</div>
              <div style={{
                fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted, marginBottom: 6,
              }}>{podcast.host}</div>
              <div style={{
                fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted,
                overflow: "hidden", textOverflow: "ellipsis",
                display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
              }}>{podcast.desc}</div>
              <div style={{
                fontFamily: FONTS.body, fontSize: 10, fontWeight: 600,
                color: COLORS.accent, marginTop: 6,
              }}>{podcast.episodes} episodios</div>
            </div>
          </button>
        ))}
      </div>

      <SectionHeader title="Próximos episodios" />
      <div style={{ padding: "0 16px 16px" }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            display: "flex", gap: 12, alignItems: "center",
            padding: "12px 0", borderBottom: `1px solid ${COLORS.border}`,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 10, flexShrink: 0,
              background: COLORS.gradient2,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20,
            }}>{["🎙️", "🌙", "🎵"][i - 1]}</div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: FONTS.body, fontSize: 14, fontWeight: 600,
                color: COLORS.text,
              }}>{["El Micrófono EP149", "Noche de Podcast EP93", "Ritmo y Alma EP211"][i - 1]}</div>
              <div style={{
                fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted,
              }}>{["Mañana, 10:00 AM", "Hoy, 10:00 PM", "Viernes, 8:00 PM"][i - 1]}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ height: 24 }} />
    </div>
  );
}

function ProfilePage() {
  return (
    <div>
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "28px 16px 20px",
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          background: COLORS.gradient1,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONTS.display, fontWeight: 700, fontSize: 28, color: "#fff",
          marginBottom: 12,
        }}>CS</div>
        <div style={{
          fontFamily: FONTS.display, fontWeight: 700, fontSize: 20,
          color: COLORS.text, letterSpacing: "-0.01em",
        }}>Chanting Studios</div>
        <div style={{
          fontFamily: FONTS.body, fontSize: 13, color: COLORS.muted, marginTop: 2,
        }}>Tu cuenta premium</div>
      </div>

      <div style={{
        margin: "0 16px", padding: "16px",
        borderRadius: 14, background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
      }}>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {[
            { val: "148", label: "Escuchados" },
            { val: "12", label: "Favoritos" },
            { val: "3", label: "Siguiendo" },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: FONTS.display, fontWeight: 700, fontSize: 22,
                color: COLORS.accent,
              }}>{stat.val}</div>
              <div style={{
                fontFamily: FONTS.body, fontSize: 11, color: COLORS.muted,
                marginTop: 2,
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 16px 8px" }}>
        {[
          { icon: "🎵", label: "Mis favoritos", desc: "Estaciones y episodios guardados" },
          { icon: "⏱️", label: "Historial", desc: "Últimas reproducciones" },
          { icon: "🔔", label: "Notificaciones", desc: "Alertas de estreno y contenido" },
          { icon: "⚙️", label: "Configuración", desc: "Cuenta, audio, datos" },
          { icon: "❓", label: "Ayuda", desc: "Preguntas frecuentes y soporte" },
        ].map((item, i) => (
          <button key={i} style={{
            display: "flex", alignItems: "center", gap: 14,
            width: "100%", padding: "14px 0", background: "none", border: "none",
            borderBottom: `1px solid ${COLORS.border}`, cursor: "pointer", textAlign: "left",
          }}>
            <span style={{
              width: 40, height: 40, borderRadius: 10,
              background: COLORS.card,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, flexShrink: 0,
            }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: FONTS.body, fontSize: 15, fontWeight: 600, color: COLORS.text,
              }}>{item.label}</div>
              <div style={{
                fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted,
              }}>{item.desc}</div>
            </div>
            {Icons.chevronRight}
          </button>
        ))}
      </div>
      <div style={{ height: 24 }} />
    </div>
  );
}

/* ─── APP ─── */
function App() {
  const [page, setPage] = useState("home");
  const [currentStation, setCurrentStation] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = (station) => {
    if (currentStation?.id === station.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentStation(station);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const pageStyle = {
    minHeight: "100vh",
    background: COLORS.bg,
    fontFamily: FONTS.body,
    color: COLORS.text,
    paddingBottom: currentStation ? 120 : 56,
  };

  return (
    <div style={pageStyle}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        body { max-width: 390px; margin: 0 auto; min-height: 100vh; background: var(--ocd-tweak-bg-base); }
        button { font-family: inherit; }
        div::-webkit-scrollbar { display: none; }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
        @media (min-width: 391px) {
          body { border-left: 1px solid oklch(0.2 0.01 270); border-right: 1px solid oklch(0.2 0.01 270); }
        }
      `}</style>
      <GrainOverlay />
      <Header />
      <main style={{
        animation: "fadeUp 0.4s ease-out",
        paddingBottom: 16,
      }}>
        {page === "home" && <HomePage onPlay={handlePlay} />}
        {page === "live" && <LivePage onPlay={handlePlay} currentStation={currentStation} />}
        {page === "news" && <NewsPage />}
        {page === "podcasts" && <PodcastsPage />}
        {page === "profile" && <ProfilePage />}
      </main>
      <MiniPlayer station={currentStation} isPlaying={isPlaying} onToggle={togglePlay} />
      <BottomNav active={page} onChange={setPage} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
