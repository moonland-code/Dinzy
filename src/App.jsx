import React from "react";
import { useState, useEffect, useRef } from "react";

// ─── HeroUI v3.1.0 design tokens (indigo/primary theme) ───────────────────
// Tailwind utility classes mirror HeroUI's CSS variable system.
// In a real project: npm i @heroui/react @heroui/styles then wrap with
// <HeroUIProvider theme="dark"> — no extra Provider needed in v3.

const games = [
  { id: 1, title: "Shadow Realm",  genre: "RPG",      rating: 4.8, players: "12K", hot: true,  emoji: "⚔️"  },
  { id: 2, title: "Void Racers",   genre: "Racing",   rating: 4.5, players: "8K",  hot: false, emoji: "🏎️"  },
  { id: 3, title: "Neon Strike",   genre: "Shooter",  rating: 4.7, players: "21K", hot: true,  emoji: "🔫"  },
  { id: 4, title: "Crystal Quest", genre: "Puzzle",   rating: 4.3, players: "5K",  hot: false, emoji: "💎"  },
  { id: 5, title: "Titan Wars",    genre: "Strategy", rating: 4.9, players: "33K", hot: true,  emoji: "🛡️"  },
  { id: 6, title: "Deep Abyss",    genre: "Horror",   rating: 4.6, players: "9K",  hot: false, emoji: "👾"  },
];

const NAV = ["Home", "Games", "Tournaments", "Leaderboard", "Store"];

const FEATURES = [
  { icon: "🏆", title: "Epic Tournaments",   desc: "Daily and weekly tournaments with massive prize pools. Compete against top players worldwide." },
  { icon: "⚡", title: "Lightning Fast",      desc: "Zero lag, ultra-low latency servers ensuring the smoothest gaming experience possible." },
  { icon: "🔒", title: "Secure & Fair",       desc: "Advanced anti-cheat systems and end-to-end encryption keep your account and data safe." },
  { icon: "🌍", title: "Global Community",    desc: "Connect with 248K+ players from every corner of the world. Make friends, rivals, and legends." },
];

// ─── HeroUI v3.1.0 Button (primary / outline variants) ───────────────────
function Button({ children, variant = "primary", size = "md", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center font-semibold tracking-wide rounded-xl transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 active:scale-[0.97]";
  const sizes = { sm: "px-4 py-1.5 text-sm", md: "px-6 py-2.5 text-sm", lg: "px-8 py-3 text-base" };
  const variants = {
    primary:  "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/40",
    outline:  "border border-indigo-500 text-indigo-300 hover:bg-indigo-500/10 bg-transparent",
    ghost:    "text-indigo-300 hover:bg-indigo-500/10 bg-transparent",
    danger:   "bg-red-600 hover:bg-red-500 text-white",
    secondary:"bg-indigo-900/40 text-indigo-200 hover:bg-indigo-900/60 border border-indigo-800/50",
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

// ─── HeroUI v3.1.0 Chip ───────────────────────────────────────────────────
function Chip({ children, color = "default", variant = "solid", size = "sm" }) {
  const colors = {
    default: "bg-zinc-800 text-zinc-300 border-zinc-700",
    primary: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    danger:  "bg-red-500/20 text-red-300 border-red-500/30",
    success: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    warning: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  };
  const sizes = { sm: "text-xs px-2 py-0.5", md: "text-sm px-3 py-1" };
  return (
    <span className={`inline-flex items-center rounded-full border font-medium tracking-wide ${colors[color]} ${sizes[size]}`}>
      {children}
    </span>
  );
}

// ─── HeroUI v3.1.0 Card (compound: Card.Header / Card.Content / Card.Footer)
function Card({ children, variant = "default", className = "", ...props }) {
  const variants = {
    default:     "bg-zinc-900/80 border border-zinc-800/60",
    secondary:   "bg-zinc-800/60 border border-zinc-700/50",
    tertiary:    "bg-indigo-950/40 border border-indigo-800/30",
    transparent: "bg-transparent border border-zinc-800/30",
    outlined:    "bg-transparent border-2 border-indigo-600/60",
  };
  return (
    <div className={`rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300 ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
}
Card.Header  = ({ children, className = "" }) => <div className={`px-5 pt-5 pb-0 ${className}`}>{children}</div>;
Card.Title   = ({ children, className = "" }) => <h3 className={`text-base font-semibold text-zinc-100 ${className}`}>{children}</h3>;
Card.Description = ({ children, className = "" }) => <p className={`text-sm text-zinc-400 mt-0.5 ${className}`}>{children}</p>;
Card.Content = ({ children, className = "" }) => <div className={`px-5 py-4 ${className}`}>{children}</div>;
Card.Footer  = ({ children, className = "" }) => <div className={`px-5 py-4 border-t border-zinc-800/50 ${className}`}>{children}</div>;

// ─── HeroUI v3.1.0 Badge ──────────────────────────────────────────────────
function Badge({ children, color = "primary" }) {
  const colors = {
    primary: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
    danger:  "bg-red-500/20 text-red-300 border border-red-500/30",
    warning: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  };
  return (
    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${colors[color]}`}>
      {children}
    </span>
  );
}

// ─── HeroUI v3.1.0 Avatar ─────────────────────────────────────────────────
function Avatar({ initials, color = "indigo", size = "md" }) {
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-12 h-12 text-base" };
  return (
    <div className={`${sizes[size]} rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center font-bold text-indigo-300`}>
      {initials}
    </div>
  );
}

// ─── HeroUI v3.1.0 Separator ──────────────────────────────────────────────
function Separator({ className = "" }) {
  return <div className={`h-px bg-gradient-to-r from-transparent via-indigo-800/50 to-transparent ${className}`} />;
}

// ─── animated counter ─────────────────────────────────────────────────────
function useCounter(target, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * ease));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return val;
}

// ─── star rating ──────────────────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= Math.floor(rating) ? "text-amber-400 text-xs" : "text-zinc-600 text-xs"}>★</span>
      ))}
      <span className="text-zinc-500 text-xs ml-1">{rating}</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);

  const players     = useCounter(248000);
  const gamesCount  = useCounter(1200);
  const tournaments = useCounter(340);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen bg-[#08060f] text-white overflow-x-hidden"
      style={{ fontFamily: "'Rajdhani', sans-serif" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@300;400;500;600;700&display=swap');
        .font-orbitron { font-family: 'Orbitron', sans-serif; }
        @keyframes floatY  { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-12px)} }
        @keyframes scanX   { 0%{transform:translateX(-100%)}   100%{transform:translateX(200%)} }
        @keyframes pulse-r { 0%{box-shadow:0 0 0 0 rgba(99,102,241,.45)} 70%{box-shadow:0 0 0 18px rgba(99,102,241,0)} 100%{box-shadow:0 0 0 0 rgba(99,102,241,0)} }
        @keyframes fadeUp  { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        .float-anim   { animation: floatY 4s ease-in-out infinite }
        .scan-anim    { animation: scanX 3s linear infinite }
        .pulse-anim   { animation: pulse-r 2.5s infinite }
        .fade-up      { animation: fadeUp .7s ease both }
        .fade-up-d1   { animation: fadeUp .7s .1s ease both }
        .fade-up-d2   { animation: fadeUp .7s .2s ease both }
        .fade-up-d3   { animation: fadeUp .7s .3s ease both }
        .grid-bg {
          background-image:
            linear-gradient(rgba(99,102,241,.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,.07) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: linear-gradient(to bottom, transparent, rgba(0,0,0,.6) 25%, rgba(0,0,0,.6) 75%, transparent);
        }
        .card-hover:hover { border-color: rgba(99,102,241,.55) !important; transform: translateY(-5px); box-shadow: 0 16px 40px -12px rgba(99,102,241,.25); }
        .nav-item { position:relative; }
        .nav-item::after { content:''; position:absolute; bottom:-4px; left:0; width:0; height:2px; background:#6366f1; transition:width .25s; border-radius:2px; }
        .nav-item:hover::after, .nav-item.active::after { width:100%; }
        ::-webkit-scrollbar { width:6px; }
        ::-webkit-scrollbar-track { background: #0f0d1a; }
        ::-webkit-scrollbar-thumb { background: #3730a3; border-radius:3px; }
      `}</style>

      {/* ── NAVBAR (HeroUI Navbar pattern) ─────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 h-16 px-6 flex items-center justify-between transition-all duration-300 ${scrolled ? "bg-[#08060f]/90 backdrop-blur-xl border-b border-indigo-900/40 shadow-lg shadow-indigo-950/30" : "bg-transparent"}`}>
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-900/50"
            style={{ clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)" }} />
          <span className="font-orbitron text-xl font-black tracking-[3px] text-white">DINZY</span>
        </div>

        {/* Nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV.map(n => (
            <li key={n}
              className={`nav-item text-sm font-semibold tracking-widest uppercase cursor-pointer transition-colors duration-200 ${activeNav === n ? "text-indigo-300 active" : "text-zinc-400 hover:text-zinc-200"}`}
              onClick={() => setActiveNav(n)}
            >
              {n}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">Log in</Button>
          <Button variant="primary" size="sm">Sign Up Free</Button>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center pt-16 pb-24 px-6 overflow-hidden">
        {/* Backgrounds */}
        <div className="grid-bg absolute inset-0 pointer-events-none" />
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-violet-700/8 blur-3xl pointer-events-none" />

        {/* Corner brackets */}
        {[
          "top-20 left-8 border-t-2 border-l-2",
          "top-20 right-8 border-t-2 border-r-2",
          "bottom-8 left-8 border-b-2 border-l-2",
          "bottom-8 right-8 border-b-2 border-r-2",
        ].map((c, i) => (
          <div key={i} className={`absolute w-12 h-12 border-indigo-600/50 ${c}`} />
        ))}

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Floating icon */}
          <div className="float-anim text-7xl mb-8 select-none">🎮</div>

          {/* HeroUI Chip — accent variant */}
          <div className="fade-up flex justify-center mb-6">
            <Chip color="primary" size="md">✦ The Ultimate Gaming Platform ✦</Chip>
          </div>

          {/* Headline */}
          <h1 className="font-orbitron fade-up-d1 text-5xl md:text-7xl font-black leading-[1.04] tracking-tight mb-6">
            <span className="block text-zinc-100">PLAY WITHOUT</span>
            <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300 bg-clip-text text-transparent">
              LIMITS
            </span>
          </h1>

          <p className="fade-up-d2 text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto mb-10">
            Compete in thousands of games, climb the global leaderboard, and claim your place among the legends of Dinzy.
          </p>

          {/* HeroUI ButtonGroup pattern */}
          <div className="fade-up-d3 flex flex-wrap gap-4 justify-center mb-16">
            <Button variant="primary" size="lg">▶ Play Now</Button>
            <Button variant="outline" size="lg">Browse Games →</Button>
          </div>

          {/* Stats row */}
          <div className="fade-up-d3 flex flex-wrap gap-10 justify-center">
            {[
              { label: "Active Players", value: players >= 1000 ? `${Math.round(players / 1000)}K+` : players },
              { label: "Games Available",  value: `${gamesCount}+` },
              { label: "Tournaments",      value: tournaments },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <div className="font-orbitron text-3xl font-black text-indigo-300">{value}</div>
                <div className="text-xs text-zinc-500 tracking-[2px] uppercase mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* ── GAMES SECTION ──────────────────────────────────────────────── */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-0.5 bg-indigo-500" />
              <h2 className="font-orbitron text-3xl font-bold text-zinc-100">Hot Games</h2>
            </div>
            <p className="text-zinc-500 text-sm">Top trending games this week</p>
          </div>
          <Button variant="outline" size="sm">View All →</Button>
        </div>

        {/* HeroUI Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {games.map(game => (
            <div key={game.id} className="card-hover transition-all duration-300 cursor-pointer">
              <Card variant="tertiary" className="h-full">
                <Card.Header className="flex items-start justify-between">
                  <span className="text-4xl">{game.emoji}</span>
                  <div className="flex gap-2 flex-wrap justify-end">
                    {game.hot && <Badge color="danger">🔥 Hot</Badge>}
                    <Chip color="primary">{game.genre}</Chip>
                  </div>
                </Card.Header>
                <Card.Content>
                  <Card.Title className="font-orbitron text-base mb-1">{game.title}</Card.Title>
                </Card.Content>
                <Card.Footer className="flex items-center justify-between">
                  <Stars rating={game.rating} />
                  <span className="text-xs text-zinc-500">👥 {game.players}</span>
                </Card.Footer>
              </Card>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* ── FEATURES SECTION ───────────────────────────────────────────── */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-orbitron text-3xl font-bold text-zinc-100 mb-3">Why Choose Dinzy?</h2>
          <p className="text-zinc-500 max-w-md mx-auto text-sm leading-relaxed">
            Built for gamers, by gamers. Everything you need in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURES.map(f => (
            <Card key={f.title} variant="default" className="group hover:border-indigo-700/50 transition-all duration-300">
              <Card.Content className="flex items-start gap-4 py-5">
                <div className="w-11 h-11 rounded-xl bg-indigo-600/15 border border-indigo-600/30 flex items-center justify-center text-xl shrink-0 group-hover:bg-indigo-600/25 transition-colors">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-orbitron text-sm font-bold text-zinc-100 mb-1.5">{f.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      {/* ── LEADERBOARD PREVIEW ────────────────────────────────────────── */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <Card variant="tertiary" className="overflow-hidden">
          <div className="relative p-8">
            {/* scan line */}
            <div className="scan-anim absolute top-0 left-0 right-0 h-full w-1/3 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent pointer-events-none" />

            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-6 h-0.5 bg-indigo-500" />
                  <h2 className="font-orbitron text-2xl font-bold text-zinc-100">Top Players</h2>
                </div>
                <p className="text-zinc-500 text-sm">Global leaderboard · Updated live</p>
              </div>
              <Chip color="primary" size="md">🔴 LIVE</Chip>
            </div>

            <div className="space-y-3">
              {[
                { rank: 1, name: "VoidMaster",   score: "128,400", badge: "👑", wins: 340 },
                { rank: 2, name: "ShadowBlade",  score: "114,200", badge: "🥈", wins: 298 },
                { rank: 3, name: "NeonPhoenix",  score: "102,900", badge: "🥉", wins: 271 },
                { rank: 4, name: "TitanSlayer",  score: "98,750",  badge: "🔥", wins: 245 },
                { rank: 5, name: "CrystalKing",  score: "91,300",  badge: "⚡", wins: 219 },
              ].map((p, i) => (
                <div
                  key={p.rank}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors duration-200 hover:bg-indigo-600/10 ${i === 0 ? "bg-indigo-600/15 border border-indigo-500/25" : "bg-zinc-900/50"}`}
                >
                  <span className="font-orbitron text-sm font-bold w-6 text-center text-zinc-500">
                    {p.rank}
                  </span>
                  <span className="text-xl">{p.badge}</span>
                  <Avatar initials={p.name.slice(0, 2).toUpperCase()} />
                  <div className="flex-1 min-w-0">
                    <div className="font-orbitron text-sm font-semibold text-zinc-100 truncate">{p.name}</div>
                    <div className="text-xs text-zinc-500">{p.wins} wins</div>
                  </div>
                  <div className="font-orbitron text-sm font-bold text-indigo-300 shrink-0">{p.score}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <Button variant="outline" size="md">View Full Leaderboard</Button>
            </div>
          </div>
        </Card>
      </section>

      <Separator />

      {/* ── CTA BANNER ─────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Card variant="outlined" className="relative overflow-hidden">
            {/* ambient glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/8 via-transparent to-violet-600/8 pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

            <Card.Content className="py-14 text-center relative z-10">
              <div className="pulse-anim w-20 h-20 rounded-full bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-4xl mx-auto mb-8">
                🚀
              </div>
              <h2 className="font-orbitron text-4xl font-black text-zinc-100 mb-4 leading-tight">
                Ready to Dominate?
              </h2>
              <p className="text-zinc-400 text-base mb-10 max-w-md mx-auto leading-relaxed">
                Create your free account and start playing in under 60 seconds. No credit card required.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button variant="primary" size="lg">Create Free Account</Button>
                <Button variant="secondary" size="lg">▶ Watch Trailer</Button>
              </div>
            </Card.Content>
          </Card>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-zinc-900/80 pt-14 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg"
                  style={{ clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)" }} />
                <span className="font-orbitron text-base font-black tracking-[2px] text-white">DINZY</span>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                The ultimate gaming platform for champions worldwide.
              </p>
              <div className="flex gap-3 mt-5">
                {["𝕏", "💬", "📺", "🎮"].map((s, i) => (
                  <div key={i} className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-sm hover:border-indigo-700/60 hover:bg-indigo-900/20 transition-colors cursor-pointer">
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              { title: "Games",        links: ["Browse All", "New Releases", "Top Rated", "Coming Soon"] },
              { title: "Compete",      links: ["Tournaments", "Leaderboard", "Ranked Play", "Prizes"] },
              { title: "Company",      links: ["About Us", "Careers", "Press", "Contact"] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-orbitron text-xs font-bold text-indigo-400 uppercase tracking-[2px] mb-5">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map(l => (
                    <li key={l}>
                      <span className="text-zinc-500 text-sm hover:text-indigo-300 transition-colors cursor-pointer">{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Separator className="mb-6" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-zinc-700 text-xs">© 2026 Dinzy. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Cookies"].map(l => (
                <span key={l} className="text-zinc-700 text-xs hover:text-indigo-400 transition-colors cursor-pointer">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}