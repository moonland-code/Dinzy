import React from "react";
import { useState, useEffect } from "react";

const games = [
  { id: 1, title: "Shadow Realm",  genre: "RPG",      rating: 4.8, players: "12K", hot: true,  emoji: "⚔️" },
  { id: 2, title: "Void Racers",   genre: "Racing",   rating: 4.5, players: "8K",  hot: false, emoji: "🏎️" },
  { id: 3, title: "Neon Strike",   genre: "Shooter",  rating: 4.7, players: "21K", hot: true,  emoji: "🔫" },
  { id: 4, title: "Crystal Quest", genre: "Puzzle",   rating: 4.3, players: "5K",  hot: false, emoji: "💎" },
  { id: 5, title: "Titan Wars",    genre: "Strategy", rating: 4.9, players: "33K", hot: true,  emoji: "🛡️" },
  { id: 6, title: "Deep Abyss",    genre: "Horror",   rating: 4.6, players: "9K",  hot: false, emoji: "👾" },
];

const NAV = ["Home", "Games", "Tournaments", "Leaderboard", "Store"];

const FEATURES = [
  { icon: "🏆", title: "Epic Tournaments",  desc: "Daily and weekly tournaments with massive prize pools. Compete against top players worldwide." },
  { icon: "⚡", title: "Lightning Fast",     desc: "Zero lag, ultra-low latency servers ensuring the smoothest gaming experience possible." },
  { icon: "🔒", title: "Secure & Fair",      desc: "Advanced anti-cheat systems and end-to-end encryption keep your account and data safe." },
  { icon: "🌍", title: "Global Community",   desc: "Connect with 248K+ players from every corner of the world. Make friends, rivals, and legends." },
];

// ── Button ────────────────────────────────────────────────────────────────
function Button({ children, variant = "primary", size = "md", className = "", ...props }) {
  const base = "inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 active:scale-95";
  const sizes = { sm: "px-4 py-1.5 text-sm", md: "px-5 py-2 text-sm", lg: "px-7 py-3 text-base" };
  const variants = {
    primary:   "bg-indigo-600 hover:bg-indigo-500 text-white",
    outline:   "border border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white bg-transparent",
    ghost:     "text-indigo-400 hover:bg-gray-800 bg-transparent",
    secondary: "bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700",
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

// ── Chip ──────────────────────────────────────────────────────────────────
function Chip({ children, color = "default", size = "sm" }) {
  const colors = {
    default: "bg-gray-800 text-gray-300 border border-gray-700",
    primary: "bg-indigo-900 text-indigo-300 border border-indigo-700",
    danger:  "bg-red-900 text-red-300 border border-red-700",
  };
  const sizes = { sm: "text-xs px-2.5 py-0.5", md: "text-sm px-3 py-1" };
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${colors[color]} ${sizes[size]}`}>
      {children}
    </span>
  );
}

// ── Card (HeroUI v3.1.0 compound pattern) ────────────────────────────────
function Card({ children, className = "", ...props }) {
  return (
    <div className={` border border-gray-800 rounded-2xl overflow-hidden ${className}`} {...props}>
      {children}
    </div>
  );
}
Card.Header      = ({ children, className = "" }) => <div className={`px-5 pt-5 ${className}`}>{children}</div>;
Card.Title       = ({ children, className = "" }) => <h3 className={`text-base font-semibold text-gray-100 ${className}`}>{children}</h3>;
Card.Description = ({ children, className = "" }) => <p className={`text-sm text-gray-400 mt-0.5 ${className}`}>{children}</p>;
Card.Content     = ({ children, className = "" }) => <div className={`px-5 py-4 ${className}`}>{children}</div>;
Card.Footer      = ({ children, className = "" }) => <div className={`px-5 py-3 border-t border-gray-800 ${className}`}>{children}</div>;

// ── Badge ─────────────────────────────────────────────────────────────────
function Badge({ children, color = "default" }) {
  const colors = {
    default: "bg-gray-800 text-gray-300",
    primary: "bg-indigo-900 text-indigo-300",
    danger:  "bg-red-900 text-red-300",
  };
  return (
    <span className={`text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${colors[color]}`}>
      {children}
    </span>
  );
}

// ── Avatar ────────────────────────────────────────────────────────────────
function Avatar({ initials }) {
  return (
    <div className="w-9 h-9 rounded-full  border border-indigo-700 flex items-center justify-center text-xs font-bold text-indigo-300">
      {initials}
    </div>
  );
}

// ── Separator ─────────────────────────────────────────────────────────────
function Separator({ className = "" }) {
  return <div className={`h-px  ${className}`} />;
}

// ── Stars ─────────────────────────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`text-xs ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-700"}`}>★</span>
      ))}
      <span className="text-gray-500 text-xs ml-1">{rating}</span>
    </div>
  );
}

// ── Counter hook ──────────────────────────────────────────────────────────
function useCounter(target, duration = 1600) {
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

// ═════════════════════════════════════════════════════════════════════════
export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [scrolled, setScrolled]   = useState(false);

  const players     = useCounter(248000);
  const gamesCount  = useCounter(1200);
  const tournaments = useCounter(340);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen text-gray-100">

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="text-6xl mb-6">🎮</div>

          <div className="flex justify-center mb-5">
            <Chip color="primary" size="md">✦ The Ultimate Gaming Platform ✦</Chip>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-tight mb-5">
            Play Without <span className="text-indigo-400">Limits</span>
          </h1>

          <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed mb-10">
            Compete in thousands of games, climb the global leaderboard, and claim your place among the legends of Dinzy.
          </p>

          <div className="flex flex-wrap gap-3 justify-center mb-16">
            <Button variant="primary" size="lg">▶ Play Now</Button>
            <Button variant="outline" size="lg">Browse Games →</Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 justify-center">
            {[
              { label: "Active Players",  value: players >= 1000 ? `${Math.round(players / 1000)}K+` : players },
              { label: "Games Available", value: `${gamesCount}+` },
              { label: "Tournaments",     value: tournaments },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-black text-indigo-400">{value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* ── GAMES ───────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-100">Hot Games</h2>
            <p className="text-sm text-gray-500 mt-1">Top trending games this week</p>
          </div>
          <Button variant="outline" size="sm">View All →</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map(game => (
            <Card key={game.id} className="hover:border-indigo-700 hover:-translate-y-1 transition-all duration-200 cursor-pointer backdrop-blur-sm bg-black/20">
              <Card.Header className="flex items-start justify-between pb-2">
                <span className="text-4xl">{game.emoji}</span>
                <div className="flex gap-2 flex-wrap justify-end">
                  {game.hot && <Badge color="danger">🔥 Hot</Badge>}
                  <Chip color="primary">{game.genre}</Chip>
                </div>
              </Card.Header>
              <Card.Content className="pt-1">
                <Card.Title className="mb-0.5">{game.title}</Card.Title>
              </Card.Content>
              <Card.Footer className="flex items-center justify-between">
                <Stars rating={game.rating} />
                <span className="text-xs text-gray-500">👥 {game.players}</span>
              </Card.Footer>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* ── FEATURES ────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-2">Why Choose Dinzy?</h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">Built for gamers, by gamers. Everything you need in one place.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURES.map(f => (
            <Card key={f.title} className="hover:border-indigo-700 transition-colors duration-200 backdrop-blur-sm bg-black/20 cursor-pointer">
              <Card.Content className="flex items-start gap-4 py-5">
                <div className="w-11 h-11 rounded-xl  border border-indigo-700 flex items-center justify-center text-xl shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-100 mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* ── LEADERBOARD ─────────────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-4xl mx-auto backdrop-blur-sm bg-black/20 border border-gray-800 rounded-2xl">
        <Card>
          <Card.Content className="p-8">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-xl font-bold text-gray-100">Top Players</h2>
                <p className="text-sm text-gray-500 mt-0.5">Global leaderboard · Updated live</p>
              </div>
              <Chip color="danger" size="md">🔴 LIVE</Chip>
            </div>

            <div className="space-y-2">
              {[
                { rank: 1, name: "VoidMaster",  score: "128,400", badge: "👑", wins: 340 },
                { rank: 2, name: "ShadowBlade", score: "114,200", badge: "🥈", wins: 298 },
                { rank: 3, name: "NeonPhoenix", score: "102,900", badge: "🥉", wins: 271 },
                { rank: 4, name: "TitanSlayer", score: "98,750",  badge: "🔥", wins: 245 },
                { rank: 5, name: "CrystalKing", score: "91,300",  badge: "⚡", wins: 219 },
              ].map((p, i) => (
                <div
                  key={p.rank}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors hover:bg-gray-800 ${i === 0 ? "border border-indigo-800" : ""}`}
                >
                  <span className="text-sm font-bold text-gray-600 w-5 text-center">{p.rank}</span>
                  <span className="text-lg">{p.badge}</span>
                  <Avatar initials={p.name.slice(0, 2).toUpperCase()} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-100 truncate">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.wins} wins</div>
                  </div>
                  <div className="text-sm font-bold text-indigo-400 shrink-0">{p.score}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <Button variant="outline" size="md">View Full Leaderboard</Button>
            </div>
          </Card.Content>
        </Card>
      </section>

      <Separator />

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-5xl mb-6">🚀</div>
          <h2 className="text-3xl font-black text-white mb-4">Ready to Dominate?</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Create your free account and start playing in under 60 seconds. No credit card required.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="primary" size="lg">Create Free Account</Button>
            <Button variant="secondary" size="lg">▶ Watch Trailer</Button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-800 pt-12 pb-8 px-6 backdrop-blur-sm bg-black/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7  rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-black">D</span>
                </div>
                <span className="font-black tracking-widest text-white">DINZY</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                The ultimate gaming platform for champions worldwide.
              </p>
            </div>

            {[
              { title: "Games",   links: ["Browse All", "New Releases", "Top Rated", "Coming Soon"] },
              { title: "Compete", links: ["Tournaments", "Leaderboard", "Ranked Play", "Prizes"] },
              { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(l => (
                    <li key={l}>
                      <span className="text-sm text-gray-500 hover:text-gray-200 transition-colors cursor-pointer">{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Separator className="mb-6" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-gray-600 text-xs">© 2026 Dinzy. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Cookies"].map(l => (
                <span key={l} className="text-gray-600 text-xs hover:text-gray-300 transition-colors cursor-pointer">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}