import { useState, useEffect } from 'react';
import {
  Wallet, Flame, TrendingUp, Zap, Coins, Trophy, Shield, Dice5, Spade,
  Rocket, CircleDot, Lock, ChevronRight, Activity, Target, Award, X,
  Copy, Check, ArrowUpRight, Cherry, AlertTriangle, Sparkles, ArrowLeft,
  Construction, BookOpen, PlayCircle
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function Pyre() {
  // Navigation
  const [page, setPage] = useState('home');
  const nav = (p) => {
    setPage(p);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Wallet
  const [walletOpen, setWalletOpen] = useState(false);
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState({ sol: 0, pyre: 0 });
  const [copied, setCopied] = useState(false);

  // Live data
  const [price, setPrice] = useState(0.0427);
  const [priceChange] = useState(12.4);
  const [burned, setBurned] = useState(42_183_402);
  const [volume24h, setVolume24h] = useState(2_143_221);
  const [liveBets, setLiveBets] = useState([]);

  // Staking
  const [stakeAmount, setStakeAmount] = useState(50000);
  const [stakeDuration, setStakeDuration] = useState(90);

  // Coin flip
  const [flipChoice, setFlipChoice] = useState(null);
  const [flipAmount, setFlipAmount] = useState(0.1);
  const [flipResult, setFlipResult] = useState(null);
  const [flipping, setFlipping] = useState(false);
  const [flipHistory, setFlipHistory] = useState([]);

  // Slots
  const SLOT_SYMBOLS = [
    { char: 'P',  name: 'PYRE',    color: '#DC1FFF', payout: 50 },
    { char: '◎',  name: 'SOL',     color: '#14F195', payout: 25 },
    { char: '7',  name: 'SEVEN',   color: '#FFD700', payout: 15 },
    { char: '♦',  name: 'DIAMOND', color: '#00C2FF', payout: 8  },
    { char: '★',  name: 'STAR',    color: '#9945FF', payout: 5  },
    { char: '⚡', name: 'BOLT',    color: '#FFAD5C', payout: 3  },
  ];
  const [slotReels, setSlotReels] = useState([5, 4, 3]);
  const [slotDisplay, setSlotDisplay] = useState([5, 4, 3]);
  const [slotSpinning, setSlotSpinning] = useState(false);
  const [slotBet, setSlotBet] = useState(0.1);
  const [slotResult, setSlotResult] = useState(null);
  const [slotHistory, setSlotHistory] = useState([]);

  // Dice
  const [diceTarget, setDiceTarget] = useState(50);
  const [diceDir, setDiceDir] = useState('under');
  const [diceBet, setDiceBet] = useState(0.1);
  const [diceRoll, setDiceRoll] = useState(null);
  const [diceRolling, setDiceRolling] = useState(false);
  const [diceHistory, setDiceHistory] = useState([]);

  // Crash
  const [crashMult, setCrashMult] = useState(1.00);
  const [crashState, setCrashState] = useState('idle'); // idle | rising | crashed | cashed
  const [crashBet, setCrashBet] = useState(0.1);
  const [crashTarget, setCrashTarget] = useState(null);
  const [crashCashout, setCrashCashout] = useState(null);
  const [crashHistory, setCrashHistory] = useState([1.23, 2.45, 1.12, 5.67, 1.04, 15.23, 1.88, 2.10, 3.45, 1.51]);

  // ===== EFFECTS =====
  useEffect(() => {
    const games = ['DICE', 'FLIP', 'CRASH', 'SLOTS', 'BLACKJACK', 'ROULETTE'];
    const mk = () => ({
      id: Math.random(),
      user: '0x' + Math.random().toString(16).slice(2, 6).toUpperCase() + '...' + Math.random().toString(16).slice(2, 6).toUpperCase(),
      game: games[Math.floor(Math.random() * games.length)],
      wager: (Math.random() * 50).toFixed(2),
      mult: (Math.random() * 18 + 1).toFixed(2),
      win: Math.random() > 0.45,
      token: Math.random() > 0.5 ? 'SOL' : 'PYRE',
    });
    setLiveBets(Array.from({ length: 8 }).map(mk));

    const tick = setInterval(() => {
      setLiveBets(prev => [mk(), ...prev].slice(0, 8));
      setBurned(b => b + Math.floor(Math.random() * 180));
      setVolume24h(v => v + Math.floor(Math.random() * 400));
      setPrice(p => Math.max(0.001, p + (Math.random() - 0.48) * 0.0008));
    }, 2400);
    return () => clearInterval(tick);
  }, []);

  // Slot reel spin animation
  useEffect(() => {
    if (!slotSpinning) return;
    const interval = setInterval(() => {
      setSlotDisplay([
        Math.floor(Math.random() * SLOT_SYMBOLS.length),
        Math.floor(Math.random() * SLOT_SYMBOLS.length),
        Math.floor(Math.random() * SLOT_SYMBOLS.length),
      ]);
    }, 70);
    return () => clearInterval(interval);
  }, [slotSpinning]);

  // Crash multiplier ticker
  useEffect(() => {
    if (crashState !== 'rising' || crashTarget === null) return;
    const interval = setInterval(() => {
      setCrashMult(m => {
        const next = m * 1.008;
        if (next >= crashTarget) {
          setCrashState('crashed');
          setCrashHistory(h => [+crashTarget.toFixed(2), ...h].slice(0, 12));
          return +crashTarget.toFixed(2);
        }
        return +next.toFixed(2);
      });
    }, 100);
    return () => clearInterval(interval);
  }, [crashState, crashTarget]);

  // ===== ACTIONS =====
  const connect = () => {
    setAddress(Math.random().toString(36).slice(2, 6) + Math.random().toString(36).slice(2, 6) + '...' + Math.random().toString(36).slice(2, 6));
    setBalance({ sol: +(Math.random() * 12 + 2).toFixed(3), pyre: Math.floor(Math.random() * 80000 + 5000) });
    setConnected(true);
    setWalletOpen(false);
  };

  const copyAddr = () => { setCopied(true); setTimeout(() => setCopied(false), 1500); };

  const doFlip = () => {
    if (!flipChoice || flipping) return;
    setFlipping(true);
    setFlipResult(null);
    setTimeout(() => {
      const outcome = Math.random() > 0.5 ? 'heads' : 'tails';
      const won = outcome === flipChoice;
      setFlipResult({ outcome, won });
      setFlipHistory(h => [{ won, id: Math.random() }, ...h].slice(0, 12));
      if (connected) setBalance(b => ({ ...b, sol: +(b.sol + (won ? flipAmount * 0.98 : -flipAmount)).toFixed(3) }));
      setFlipping(false);
    }, 1400);
  };

  const spinSlots = () => {
    if (slotSpinning) return;
    setSlotResult(null);
    setSlotSpinning(true);

    const weighted = () => {
      const r = Math.random();
      if (r < 0.01) return 0;   // 1% PYRE
      if (r < 0.04) return 1;   // 3% SOL
      if (r < 0.10) return 2;   // 6% 777
      if (r < 0.22) return 3;   // 12% diamond
      if (r < 0.45) return 4;   // 23% star
      return 5;                  // 55% bolt
    };
    const final = [weighted(), weighted(), weighted()];

    setTimeout(() => {
      setSlotReels(final);
      setSlotDisplay(final);
      setSlotSpinning(false);
      const [a, b, c] = final;
      let mult = 0;
      let matchType = 'No match';
      if (a === b && b === c) {
        mult = SLOT_SYMBOLS[a].payout;
        matchType = `Triple ${SLOT_SYMBOLS[a].name}`;
      } else if (a === b || b === c || a === c) {
        mult = 1.5;
        matchType = 'Pair';
      }
      const win = +(slotBet * mult).toFixed(3);
      const net = +(win - slotBet).toFixed(3);
      setSlotResult({ mult, win, net, matchType, winning: mult > 0 });
      setSlotHistory(h => [{ win: mult > 0, mult, id: Math.random() }, ...h].slice(0, 12));
      if (connected) setBalance(b => ({ ...b, sol: +(b.sol + net).toFixed(3) }));
    }, 2400);
  };

  const rollDice = () => {
    if (diceRolling) return;
    setDiceRolling(true);
    setDiceRoll(null);
    setTimeout(() => {
      const roll = +(Math.random() * 100).toFixed(2);
      const won = diceDir === 'under' ? roll < diceTarget : roll > diceTarget;
      const winChance = diceDir === 'under' ? diceTarget : 100 - diceTarget;
      const mult = winChance > 0 ? +(99 / winChance).toFixed(2) : 0;
      const payout = won ? +(diceBet * mult).toFixed(3) : 0;
      const net = +(payout - diceBet).toFixed(3);
      setDiceRoll({ roll, won, mult, payout, net });
      setDiceHistory(h => [{ roll, won, id: Math.random() }, ...h].slice(0, 12));
      if (connected) setBalance(b => ({ ...b, sol: +(b.sol + net).toFixed(3) }));
      setDiceRolling(false);
    }, 900);
  };

  const startCrash = () => {
    if (crashState === 'rising') return;
    const r = Math.random();
    let target;
    if (r < 0.5) target = 1 + Math.random() * 1.5;
    else if (r < 0.85) target = 2.5 + Math.random() * 4;
    else target = 6.5 + Math.random() * 20;
    setCrashTarget(target);
    setCrashMult(1.00);
    setCrashCashout(null);
    setCrashState('rising');
  };

  const cashOut = () => {
    if (crashState !== 'rising') return;
    setCrashCashout(crashMult);
    setCrashState('cashed');
    setCrashHistory(h => [+crashMult.toFixed(2), ...h].slice(0, 12));
    if (connected) {
      const net = +(crashBet * crashMult - crashBet).toFixed(3);
      setBalance(b => ({ ...b, sol: +(b.sol + net).toFixed(3) }));
    }
  };

  // ===== COMPUTED =====
  const apy = stakeDuration <= 30 ? 18 : stakeDuration <= 90 ? 42 : stakeDuration <= 180 ? 78 : 124;
  const rakebackBoost = stakeAmount >= 500_000 ? 25 : stakeAmount >= 100_000 ? 18 : stakeAmount >= 25_000 ? 12 : stakeAmount >= 5_000 ? 6 : 2;
  const vipTier = stakeAmount >= 500_000 ? 'INFERNO' : stakeAmount >= 100_000 ? 'BLAZE' : stakeAmount >= 25_000 ? 'EMBER' : stakeAmount >= 5_000 ? 'SPARK' : 'KINDLING';
  const earned = Math.floor((stakeAmount * apy / 100) * (stakeDuration / 365));
  const revenueShare = Math.floor(earned * 0.38);
  const emissionsRewards = earned - revenueShare;

  const tokenomics = [
    { name: 'Play-to-Earn Rewards', value: 40, color: '#9945FF' },
    { name: 'Liquidity (Locked 2Y)', value: 20, color: '#DC1FFF' },
    { name: 'Team (3Y vest, 1Y cliff)', value: 15, color: '#6B2FD9' },
    { name: 'Ecosystem & Partners', value: 10, color: '#14F195' },
    { name: 'Public Sale', value: 10, color: '#00C2FF' },
    { name: 'Early Player Airdrop', value: 5, color: '#FFFFFF' },
  ];

  const games = [
    { id: 'slots',     icon: Cherry,     name: 'PLASMA SLOTS', edge: '2.4%', mult: 'up to 50×',    color: '#DC1FFF', tag: 'HOT' },
    { id: 'coinflip',  icon: CircleDot,  name: 'COIN FLIP',    edge: '2.0%', mult: '1.98×',         color: '#9945FF', tag: 'CLASSIC' },
    { id: 'dice',      icon: Dice5,      name: 'DICE',         edge: '1.0%', mult: 'up to 99×',    color: '#14F195', tag: 'LOW EDGE' },
    { id: 'crash',     icon: Rocket,     name: 'CRASH',        edge: '1.0%', mult: 'up to 1000×',  color: '#00C2FF', tag: 'HOT' },
    { id: 'blackjack', icon: Spade,      name: 'BLACKJACK',    edge: '0.5%', mult: '2×/3×/Push',    color: '#FFAD5C', tag: 'SOON' },
    { id: 'roulette',  icon: CircleDot,  name: 'ROULETTE',     edge: '2.7%', mult: 'up to 35×',    color: '#FF5C8A', tag: 'SOON' },
  ];

  // ===== RENDER HELPERS =====
  const BackBtn = () => (
    <button onClick={() => nav('home')} className="mono text-xs uppercase tracking-widest text-[#E0D6F5] hover:text-[#FFFFFF] flex items-center gap-2 mb-6 transition">
      <ArrowLeft size={14} /> Back to Home
    </button>
  );

  const isGamePage = ['slots', 'coinflip', 'dice', 'crash', 'blackjack', 'roulette'].includes(page);

  return (
    <div className="min-h-screen text-[#FFFFFF] relative" style={{ fontFamily: "'Manrope', sans-serif", background: '#0a0418' }}>
      {/* Ambient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(153,69,255,0.4) 0%, transparent 60%)', filter: 'blur(80px)' }} />
        <div className="absolute top-[40%] -right-40 w-[700px] h-[700px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(220,31,255,0.3) 0%, transparent 60%)', filter: 'blur(100px)' }} />
        <div className="absolute bottom-0 left-[20%] w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(20,241,149,0.15) 0%, transparent 60%)', filter: 'blur(90px)' }} />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=JetBrains+Mono:wght@400;600;700&family=Manrope:wght@300;400;500;600;700&display=swap');

        * { color: inherit; }
        body, html { color: #FFFFFF; }
        a { color: inherit; text-decoration: none; }
        button { color: inherit; }
        input, select, textarea { color: #FFFFFF; }

        .display { font-family: 'Syne', sans-serif; letter-spacing: -0.02em; color: #FFFFFF; }
        .mono { font-family: 'JetBrains Mono', monospace; }

        .sol-gradient {
          background: linear-gradient(135deg, #9945FF 0%, #DC1FFF 50%, #14F195 100%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        }
        .sol-gradient-bg { background: linear-gradient(135deg, #9945FF 0%, #DC1FFF 100%); }

        .glass {
          background: rgba(255,255,255,0.04); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(153,69,255,0.18);
        }
        .glass-strong {
          background: rgba(153,69,255,0.08); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(153,69,255,0.28);
        }

        .grid-bg {
          background-image:
            linear-gradient(rgba(153,69,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(153,69,255,0.08) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        @keyframes scroll-x { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .ticker-scroll { animation: scroll-x 60s linear infinite; }

        @keyframes plasma-flicker {
          0%, 100% { filter: brightness(1) drop-shadow(0 0 8px #9945FF); }
          50% { filter: brightness(1.3) drop-shadow(0 0 16px #DC1FFF); }
        }
        .plasma { animation: plasma-flicker 3s ease-in-out infinite; }

        @keyframes float-up {
          0%, 100% { opacity: 0.4; transform: translateY(0) scale(1); }
          50% { opacity: 1; transform: translateY(-10px) scale(1.2); }
        }
        .spark { animation: float-up 2.4s ease-in-out infinite; }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(153,69,255,0.6), 0 0 40px rgba(220,31,255,0.3); }
          50% { box-shadow: 0 0 0 10px rgba(153,69,255,0), 0 0 60px rgba(220,31,255,0.5); }
        }
        .pulse-glow { animation: pulse-glow 2.2s ease-out infinite; }

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fade-up 0.5s ease-out; }

        @keyframes spin-fast { to { transform: rotate(360deg); } }
        .coin-flipping { animation: spin-fast 0.4s linear infinite; }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .shimmer-text {
          background: linear-gradient(90deg, #9945FF 0%, #DC1FFF 25%, #14F195 50%, #DC1FFF 75%, #9945FF 100%);
          background-size: 200% auto;
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
          animation: shimmer 6s linear infinite;
        }

        @keyframes reel-shake {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .reel-spin { animation: reel-shake 0.1s linear infinite; }

        @keyframes big-win {
          0%, 100% { transform: scale(1); text-shadow: 0 0 20px currentColor; }
          50% { transform: scale(1.08); text-shadow: 0 0 40px currentColor, 0 0 60px currentColor; }
        }
        .big-win { animation: big-win 0.6s ease-in-out infinite; }

        input[type="range"] { -webkit-appearance: none; background: transparent; }
        input[type="range"]::-webkit-slider-runnable-track {
          height: 3px; border-radius: 2px;
          background: linear-gradient(90deg, #9945FF, #DC1FFF, #14F195);
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none; appearance: none;
          height: 20px; width: 20px; border-radius: 50%;
          background: linear-gradient(135deg, #9945FF, #DC1FFF);
          border: 2px solid #FFFFFF;
          box-shadow: 0 0 16px rgba(153,69,255,0.8);
          margin-top: -9px; cursor: pointer;
        }
        input[type="range"]::-moz-range-track {
          height: 3px; border-radius: 2px;
          background: linear-gradient(90deg, #9945FF, #DC1FFF, #14F195);
        }
        input[type="range"]::-moz-range-thumb {
          height: 20px; width: 20px; border-radius: 50%;
          background: linear-gradient(135deg, #9945FF, #DC1FFF);
          border: 2px solid #FFFFFF;
          box-shadow: 0 0 16px rgba(153,69,255,0.8); cursor: pointer;
        }
      `}</style>

      {/* ============ TICKER ============ */}
      <div className="border-b border-[#9945FF]/20 bg-[#0a0418]/80 backdrop-blur-xl overflow-hidden relative z-20">
        <div className="flex ticker-scroll whitespace-nowrap py-2.5 mono text-xs">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0">
              {[
                ['$PYRE', `$${price.toFixed(4)}`, `▲ +${priceChange}%`, true],
                ['24H VOL', `${(volume24h / 1_000_000).toFixed(2)}M SOL`, '', true],
                ['BURNED', `${(burned / 1_000_000).toFixed(2)}M PYRE`, '✦', true],
                ['STAKED', '184.2M (46.1%)', '', true],
                ['NEXT BURN', '03:42:19', '◎', true],
                ['ACTIVE', '3,421 players', '', true],
                ['HOUSE EDGE', '1.2%', '', true],
                ['TVL', '$8.4M', '▲ +3.2%', true],
              ].map(([k, v, s, pos], j) => (
                <div key={j} className="flex items-center gap-2 px-6">
                  <span className="text-[#C5B8E5]">{k}</span>
                  <span className="text-[#FFFFFF] font-bold">{v}</span>
                  {s && <span className={pos ? 'text-[#14F195]' : 'text-[#DC1FFF]'}>{s}</span>}
                  <span className="text-[#9945FF]/40">◆</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ NAV ============ */}
      <nav className="border-b border-[#9945FF]/15 bg-[#0a0418]/70 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <button onClick={() => nav('home')} className="flex items-center gap-2">
              <div className="relative">
                <div className="absolute inset-0 sol-gradient-bg rounded-lg blur-md opacity-60" />
                <div className="relative w-9 h-9 sol-gradient-bg rounded-lg flex items-center justify-center">
                  <Flame size={18} className="text-[#FFFFFF]" fill="white" />
                </div>
              </div>
              <span className="display text-2xl font-extrabold tracking-tight text-[#FFFFFF]">PYRE</span>
              <span className="mono text-[9px] text-[#DC1FFF] bg-[#9945FF]/15 border border-[#9945FF]/40 px-1.5 py-0.5 rounded -ml-1">SOL</span>
            </button>
            <div className="hidden md:flex items-center gap-7 mono text-xs uppercase tracking-wider">
              {[
                ['Games', 'games'], ['Stake', 'stake'], ['Tokenomics', 'tokenomics'],
                ['Leaderboard', 'leaderboard'], ['Docs', 'docs'],
              ].map(([label, p]) => (
                <button key={p} onClick={() => nav(p)} className={`transition ${page === p || (p === 'games' && isGamePage) ? 'text-[#DC1FFF]' : 'text-[#E0D6F5] hover:text-[#DC1FFF]'}`}>
                  {label}{p === 'docs' ? ' ↗' : ''}
                </button>
              ))}
            </div>
          </div>

          {connected ? (
            <div className="flex items-center gap-3">
              <div className="mono text-xs hidden sm:flex items-center gap-3 glass px-3 py-2 rounded-lg">
                <span className="text-[#C5B8E5]">SOL</span>
                <span className="text-[#FFFFFF] font-bold">{balance.sol.toFixed(3)}</span>
                <span className="text-[#9945FF]/50">|</span>
                <span className="sol-gradient font-bold">PYRE</span>
                <span className="text-[#FFFFFF] font-bold">{balance.pyre.toLocaleString()}</span>
              </div>
              <button onClick={copyAddr} className="mono text-xs glass-strong px-3 py-2 rounded-lg flex items-center gap-2 text-[#FFFFFF] hover:border-[#DC1FFF]/60 transition">
                <div className="w-2 h-2 bg-[#14F195] rounded-full shadow-[0_0_8px_#14F195]" />
                {address}
                {copied ? <Check size={12} className="text-[#14F195]" /> : <Copy size={12} />}
              </button>
            </div>
          ) : (
            <button onClick={() => setWalletOpen(true)} className="mono text-xs font-bold uppercase tracking-wider sol-gradient-bg text-[#FFFFFF] px-5 py-3 rounded-lg flex items-center gap-2 hover:opacity-90 transition pulse-glow">
              <Wallet size={14} />
              Connect Wallet
            </button>
          )}
        </div>
      </nav>

      {/* ============ HOME PAGE ============ */}
      {page === 'home' && (
        <>
          {/* HERO */}
          <section className="relative overflow-hidden border-b border-[#9945FF]/15">
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="absolute spark" style={{
                  left: `${(i * 37) % 100}%`,
                  bottom: `${(i * 17) % 80}%`,
                  animationDelay: `${(i * 0.25) % 3}s`,
                  animationDuration: `${2 + (i % 4)}s`,
                }}>
                  <div className="w-1 h-1 rounded-full" style={{
                    background: i % 3 === 0 ? '#14F195' : i % 3 === 1 ? '#DC1FFF' : '#9945FF',
                    boxShadow: `0 0 10px ${i % 3 === 0 ? '#14F195' : i % 3 === 1 ? '#DC1FFF' : '#9945FF'}`,
                  }} />
                </div>
              ))}
            </div>

            <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24 relative">
              <div className="grid md:grid-cols-12 gap-10 items-end">
                <div className="md:col-span-8">
                  <div className="mono text-xs text-[#DC1FFF] mb-4 flex items-center gap-2 uppercase tracking-widest">
                    <span className="w-6 h-px sol-gradient-bg" />
                    Onchain Casino · Solana · Provably Fair
                  </div>
                  <h1 className="display font-extrabold leading-[0.88] text-5xl sm:text-7xl md:text-[7.5rem] text-[#FFFFFF]">
                    THE HOUSE<br />
                    <span className="shimmer-text italic" style={{ fontFamily: "'Syne', serif" }}>BURNS</span><br />
                    WITH YOU.
                  </h1>
                  <p className="text-[#E8DEFF] text-lg md:text-xl mt-6 max-w-xl leading-relaxed">
                    Every bet fuels the pyre. 50% of the house edge buys back and burns <span className="mono sol-gradient font-bold">$PYRE</span> — so when degens win, holders win too.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 mt-8">
                    <button onClick={() => nav('games')} className="mono text-sm font-bold uppercase tracking-wider sol-gradient-bg text-[#FFFFFF] px-7 py-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition">
                      Play Games
                      <ArrowUpRight size={16} />
                    </button>
                    <button onClick={() => nav('tokenomics')} className="mono text-sm font-bold uppercase tracking-wider glass text-[#FFFFFF] px-7 py-4 rounded-lg flex items-center gap-2 hover:border-[#DC1FFF]/50 transition">
                      Read The Paper
                    </button>
                  </div>
                </div>

                <div className="md:col-span-4">
                  <div className="glass-strong rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 sol-gradient-bg opacity-20 blur-3xl" />
                    <div className="absolute top-0 right-0 mono text-[10px] text-[#DC1FFF] px-2 py-1 border-l border-b border-[#9945FF]/30 rounded-bl">LIVE</div>
                    <div className="flex items-center gap-2 mono text-xs text-[#DC1FFF] uppercase tracking-wider relative">
                      <Flame size={14} className="plasma" fill="#DC1FFF" />
                      Total Burned
                    </div>
                    <div className="display text-4xl md:text-5xl font-extrabold mt-3 sol-gradient tabular-nums relative">
                      {burned.toLocaleString()}
                    </div>
                    <div className="mono text-xs text-[#C5B8E5] mt-1 relative">$PYRE · forever gone</div>
                    <div className="h-px bg-gradient-to-r from-transparent via-[#9945FF]/40 to-transparent my-5" />
                    <div className="grid grid-cols-2 gap-4 mono text-xs relative">
                      <div>
                        <div className="text-[#C5B8E5] uppercase text-[10px]">Burn Rate</div>
                        <div className="text-[#FFFFFF] text-sm font-bold mt-1">+284k / day</div>
                      </div>
                      <div>
                        <div className="text-[#C5B8E5] uppercase text-[10px]">Next Burn</div>
                        <div className="text-[#14F195] text-sm font-bold mt-1">03:42:19</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-16">
                {[
                  ['Total Wagered', '42.1M SOL', Activity, '#9945FF'],
                  ['Games Played', '8.4M+', Target, '#DC1FFF'],
                  ['Paid to Players', '41.6M SOL', Coins, '#14F195'],
                  ['Holders', '18,421', Shield, '#00C2FF'],
                ].map(([label, val, Icon, color], i) => (
                  <div key={i} className="glass rounded-xl p-5 relative overflow-hidden group hover:border-[#DC1FFF]/30 transition">
                    <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition" style={{ background: color }} />
                    <Icon size={16} className="mb-2 relative" style={{ color }} />
                    <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] relative">{label}</div>
                    <div className="display text-2xl font-extrabold mt-1 relative text-[#FFFFFF]">{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FEATURED GAMES */}
          <section className="max-w-[1400px] mx-auto px-6 py-20 border-b border-[#9945FF]/15 relative">
            <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Featured Games</div>
                <h2 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">Pick Your Poison.</h2>
              </div>
              <button onClick={() => nav('games')} className="mono text-xs uppercase tracking-widest text-[#DC1FFF] hover:text-[#FFFFFF] flex items-center gap-1">
                View All Games <ChevronRight size={14} />
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-3">
              {games.slice(0, 3).map((g, i) => (
                <button key={i} onClick={() => nav(g.id)} className="glass rounded-xl p-6 relative group hover:border-[#DC1FFF]/40 transition text-left overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-15 blur-3xl group-hover:opacity-30 transition" style={{ background: g.color }} />
                  <div className="absolute top-3 right-3 mono text-[9px] sol-gradient-bg text-[#FFFFFF] px-1.5 py-0.5 rounded uppercase font-bold">{g.tag}</div>
                  <g.icon size={40} style={{ color: g.color }} className="mb-4 group-hover:scale-110 transition relative" strokeWidth={1.2} />
                  <div className="display text-3xl font-extrabold relative text-[#FFFFFF]">{g.name}</div>
                  <div className="mono text-xs text-[#C5B8E5] mt-3 flex items-center gap-4 relative">
                    <span>EDGE <span className="text-[#FFFFFF] font-bold">{g.edge}</span></span>
                    <span>PAYOUT <span className="sol-gradient font-bold">{g.mult}</span></span>
                  </div>
                  <div className="mt-4 mono text-xs text-[#DC1FFF] flex items-center gap-1 relative">
                    Play Now <ChevronRight size={12} />
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* LIVE BETS */}
          <section className="max-w-[1400px] mx-auto px-6 py-16 border-b border-[#9945FF]/15 relative">
            <div className="flex items-end justify-between mb-8">
              <div>
                <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Live Feed</div>
                <h2 className="display text-4xl md:text-5xl font-extrabold text-[#FFFFFF]">Watch The Pit.</h2>
              </div>
              <div className="mono text-xs text-[#E8DEFF] hidden md:flex items-center gap-2">
                <div className="w-2 h-2 bg-[#14F195] rounded-full animate-pulse shadow-[0_0_8px_#14F195]" />
                Streaming on-chain events
              </div>
            </div>

            <div className="glass rounded-xl overflow-hidden">
              <div className="grid grid-cols-6 gap-4 mono text-[10px] uppercase tracking-widest text-[#C5B8E5] px-5 py-3 border-b border-[#9945FF]/15">
                <div>Player</div><div>Game</div><div>Token</div><div>Wager</div><div>Mult</div><div className="text-right">Payout</div>
              </div>
              {liveBets.map(b => (
                <div key={b.id} className="grid grid-cols-6 gap-4 mono text-xs px-5 py-3 border-b border-[#9945FF]/10 fade-up hover:bg-[#9945FF]/5">
                  <div className="text-[#E8DEFF] truncate">{b.user}</div>
                  <div className="text-[#FFFFFF] font-bold">{b.game}</div>
                  <div className={b.token === 'PYRE' ? 'sol-gradient font-bold' : 'text-[#E8DEFF]'}>{b.token}</div>
                  <div className="text-[#E8DEFF]">{b.wager}</div>
                  <div className="text-[#DC1FFF]">{b.mult}×</div>
                  <div className={`text-right font-bold ${b.win ? 'text-[#14F195]' : 'text-[#DC1FFF]'}`}>
                    {b.win ? '+' : '−'}{(b.wager * (b.win ? parseFloat(b.mult) - 1 : 1)).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="max-w-[1400px] mx-auto px-6 py-20 relative">
            <div className="glass-strong rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 sol-gradient-bg opacity-20 blur-3xl" />
              <div className="relative">
                <Flame size={48} className="plasma mx-auto mb-6" fill="#DC1FFF" style={{ color: '#DC1FFF' }} />
                <h2 className="display text-4xl md:text-6xl font-extrabold text-[#FFFFFF]">Ready to <span className="shimmer-text italic">burn</span>?</h2>
                <p className="text-[#E8DEFF] text-lg mt-4 max-w-xl mx-auto">Connect your Solana wallet and start playing in 30 seconds. No KYC. No BS.</p>
                <div className="flex flex-wrap items-center gap-3 mt-8 justify-center">
                  <button onClick={() => !connected && setWalletOpen(true)} className="mono text-sm font-bold uppercase tracking-wider sol-gradient-bg text-[#FFFFFF] px-7 py-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition">
                    {connected ? 'Enter The Pit' : 'Connect Wallet'}
                    <ArrowUpRight size={16} />
                  </button>
                  <button onClick={() => nav('stake')} className="mono text-sm font-bold uppercase tracking-wider glass text-[#FFFFFF] px-7 py-4 rounded-lg hover:border-[#DC1FFF]/50 transition">
                    Stake $PYRE
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ============ GAMES PAGE ============ */}
      {page === 'games' && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="mb-10">
            <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">All Games</div>
            <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">The Casino Floor.</h1>
            <p className="text-[#E8DEFF] mt-3 max-w-xl">Six games. All provably fair. All on-chain. House edge capped at <span className="text-[#14F195] font-bold">1.2%</span>.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            {games.map((g, i) => (
              <button
                key={i}
                onClick={() => nav(g.id)}
                className="glass rounded-xl p-6 relative group hover:border-[#DC1FFF]/40 transition text-left overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-15 blur-3xl group-hover:opacity-30 transition" style={{ background: g.color }} />
                <div className={`absolute top-3 right-3 mono text-[9px] px-1.5 py-0.5 rounded uppercase font-bold ${
                  g.tag === 'SOON' ? 'bg-[#9945FF]/20 text-[#C5B8E5]' :
                  g.tag === 'HOT' ? 'bg-[#DC1FFF]/20 text-[#DC1FFF]' :
                  'bg-[#14F195]/20 text-[#14F195]'
                }`}>{g.tag}</div>
                <g.icon size={48} style={{ color: g.color }} className="mb-4 group-hover:scale-110 transition relative" strokeWidth={1.2} />
                <div className="display text-3xl font-extrabold relative text-[#FFFFFF]">{g.name}</div>
                <div className="mono text-xs text-[#C5B8E5] mt-3 flex items-center gap-4 relative">
                  <span>EDGE <span className="text-[#FFFFFF] font-bold">{g.edge}</span></span>
                  <span>MAX <span className="sol-gradient font-bold">{g.mult}</span></span>
                </div>
                <div className="mt-5 mono text-xs flex items-center justify-between relative">
                  <span className="text-[#DC1FFF] flex items-center gap-1 font-bold">
                    {g.tag === 'SOON' ? 'Coming Soon' : 'Play Now'}
                    <ChevronRight size={12} />
                  </span>
                  <PlayCircle size={14} className="text-[#C5B8E5]" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ============ SLOTS GAME ============ */}
      {page === 'slots' && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="mb-8">
            <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Slots</div>
            <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">Plasma <span className="shimmer-text italic">Slots</span>.</h1>
            <p className="text-[#E8DEFF] mt-2">Three reels. Match symbols. Burn supply. Triple PYRE hits the 50× jackpot.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            {/* MACHINE */}
            <div className="md:col-span-2 glass-strong rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute -top-20 -left-20 w-80 h-80 sol-gradient-bg opacity-15 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: '#14F195' }} />

              <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] mb-1 relative">Plasma Fortune</div>
              <div className="mono text-xs text-[#DC1FFF] flex items-center gap-2 relative">
                <div className="w-2 h-2 bg-[#DC1FFF] rounded-full animate-pulse" />
                On-chain · Provably Fair · Seed 0x8f3...
              </div>

              {/* REELS */}
              <div className="grid grid-cols-3 gap-3 mt-8 relative">
                {slotDisplay.map((idx, i) => {
                  const sym = SLOT_SYMBOLS[idx];
                  const isWin = slotResult?.winning && slotReels[0] === slotReels[1] && slotReels[1] === slotReels[2];
                  return (
                    <div key={i} className="relative">
                      <div
                        className={`aspect-square rounded-2xl flex items-center justify-center border-2 overflow-hidden relative ${slotSpinning ? 'reel-spin' : ''}`}
                        style={{
                          background: `radial-gradient(circle at center, ${sym.color}20, rgba(10,4,24,0.9))`,
                          borderColor: slotSpinning ? '#DC1FFF' : isWin ? sym.color : '#9945FF40',
                          boxShadow: !slotSpinning && isWin ? `0 0 60px ${sym.color}, inset 0 0 40px ${sym.color}40` : 'inset 0 0 20px rgba(153,69,255,0.2)',
                        }}
                      >
                        <div className="absolute inset-0 grid-bg opacity-20" />
                        <span
                          className={`display text-7xl md:text-8xl font-extrabold relative ${!slotSpinning && isWin ? 'big-win' : ''}`}
                          style={{ color: sym.color, textShadow: `0 0 30px ${sym.color}` }}
                        >
                          {sym.char}
                        </span>
                      </div>
                      {!slotSpinning && (
                        <div className="text-center mono text-[10px] mt-2 uppercase tracking-widest" style={{ color: sym.color }}>
                          {sym.name}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* RESULT */}
              <div className="mt-6 text-center relative min-h-[60px]">
                {slotSpinning ? (
                  <div className="mono text-sm text-[#DC1FFF] uppercase tracking-widest animate-pulse">Spinning...</div>
                ) : slotResult ? (
                  <div>
                    <div className={`display text-3xl font-extrabold ${slotResult.winning ? 'sol-gradient' : 'text-[#C5B8E5]'}`}>
                      {slotResult.winning ? `${slotResult.matchType} · ${slotResult.mult}×` : 'No Match'}
                    </div>
                    <div className={`mono text-sm mt-1 ${slotResult.winning ? 'text-[#14F195]' : 'text-[#DC1FFF]'}`}>
                      {slotResult.winning ? `+${slotResult.net.toFixed(3)} SOL` : `−${slotBet.toFixed(3)} SOL`}
                    </div>
                  </div>
                ) : (
                  <div className="mono text-sm text-[#C5B8E5] uppercase tracking-widest">Ready to spin</div>
                )}
              </div>

              {/* HISTORY */}
              {slotHistory.length > 0 && (
                <div className="flex gap-1 flex-wrap mt-4 justify-center relative">
                  {slotHistory.map(h => (
                    <div key={h.id} className={`h-6 px-2 rounded flex items-center justify-center mono text-[10px] font-bold ${h.win ? 'bg-[#14F195]/20 text-[#14F195] border border-[#14F195]/40' : 'bg-[#DC1FFF]/20 text-[#DC1FFF] border border-[#DC1FFF]/40'}`}>
                      {h.win ? `${h.mult}×` : 'L'}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CONTROLS + PAYTABLE */}
            <div className="space-y-3">
              <div className="glass-strong rounded-2xl p-6">
                <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] mb-3">Your Bet</div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="display text-3xl font-extrabold sol-gradient tabular-nums">{slotBet.toFixed(3)}</span>
                  <span className="mono text-sm text-[#C5B8E5]">SOL</span>
                </div>
                <input type="range" min="0.01" max="5" step="0.01" value={slotBet} onChange={e => setSlotBet(parseFloat(e.target.value))} className="w-full" disabled={slotSpinning} />
                <div className="grid grid-cols-4 gap-1 mt-3">
                  {[0.1, 0.5, 1, 2].map(v => (
                    <button key={v} onClick={() => !slotSpinning && setSlotBet(v)} disabled={slotSpinning} className="mono text-[10px] py-1 rounded glass hover:border-[#DC1FFF]/50 transition text-[#FFFFFF]">{v}</button>
                  ))}
                </div>
                <button onClick={spinSlots} disabled={slotSpinning} className={`w-full mt-5 mono text-sm font-bold uppercase tracking-widest py-4 rounded-lg transition ${slotSpinning ? 'glass text-[#C5B8E5] cursor-not-allowed' : 'sol-gradient-bg text-[#FFFFFF] hover:opacity-90'}`}>
                  {slotSpinning ? 'Spinning...' : 'SPIN'}
                </button>
              </div>

              <div className="glass-strong rounded-2xl p-6">
                <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] mb-3">Paytable (3 of a kind)</div>
                <div className="space-y-2">
                  {SLOT_SYMBOLS.map((s, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="display text-2xl font-extrabold" style={{ color: s.color, textShadow: `0 0 10px ${s.color}` }}>{s.char}</span>
                        <span className="mono text-xs text-[#E8DEFF]">{s.name}</span>
                      </div>
                      <span className="mono text-xs font-bold sol-gradient">{s.payout}×</span>
                    </div>
                  ))}
                  <div className="h-px bg-[#9945FF]/20 my-2" />
                  <div className="flex items-center justify-between">
                    <span className="mono text-xs text-[#E8DEFF]">Any pair</span>
                    <span className="mono text-xs font-bold text-[#FFFFFF]">1.5×</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============ COIN FLIP ============ */}
      {page === 'coinflip' && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="mb-8">
            <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Coin Flip</div>
            <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">Heads. Tails. <span className="shimmer-text italic">Ash</span>.</h1>
            <p className="text-[#E8DEFF] mt-2">50/50 flip. 1.98× payout. No drama, just vibes.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="glass-strong rounded-2xl p-8 flex flex-col items-center justify-center min-h-[420px] relative overflow-hidden">
              <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full opacity-15 blur-3xl" style={{ background: '#9945FF' }} />
              <div
                className={`w-48 h-48 rounded-full border-4 flex items-center justify-center text-6xl font-extrabold display relative ${flipping ? 'coin-flipping' : ''}`}
                style={{
                  background: flipping
                    ? 'linear-gradient(135deg, #9945FF, #DC1FFF, #14F195)'
                    : flipResult?.won
                      ? 'radial-gradient(circle, rgba(20,241,149,0.3), #0a0418)'
                      : flipResult
                        ? 'radial-gradient(circle, rgba(220,31,255,0.3), #0a0418)'
                        : 'radial-gradient(circle, rgba(153,69,255,0.2), #0a0418)',
                  borderColor: flipping ? '#DC1FFF' : flipResult?.won ? '#14F195' : flipResult ? '#DC1FFF' : '#9945FF',
                  color: '#FFFFFF',
                  boxShadow: flipResult?.won ? '0 0 60px #14F195' : flipResult ? '0 0 60px #DC1FFF' : '0 0 40px rgba(153,69,255,0.5)',
                }}
              >
                {flipping ? '?' : flipResult ? (flipResult.outcome === 'heads' ? 'H' : 'T') : 'PYRE'}
              </div>
              <div className="mono text-sm mt-6 h-5">
                {flipResult && (
                  <span className={flipResult.won ? 'text-[#14F195]' : 'text-[#DC1FFF]'}>
                    {flipResult.won ? `WON ${(flipAmount * 0.98).toFixed(3)} SOL` : `LOST ${flipAmount.toFixed(3)} SOL`} · {flipResult.outcome.toUpperCase()}
                  </span>
                )}
              </div>
              {flipHistory.length > 0 && (
                <div className="flex gap-1 flex-wrap mt-4 justify-center max-w-xs">
                  {flipHistory.map(h => (
                    <div key={h.id} className={`w-6 h-6 rounded flex items-center justify-center mono text-[10px] font-bold ${h.won ? 'bg-[#14F195]/20 text-[#14F195] border border-[#14F195]/40' : 'bg-[#DC1FFF]/20 text-[#DC1FFF] border border-[#DC1FFF]/40'}`}>
                      {h.won ? 'W' : 'L'}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="glass-strong rounded-2xl p-8 space-y-5">
              <div>
                <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] mb-2">Your Pick</div>
                <div className="grid grid-cols-2 gap-2">
                  {['heads', 'tails'].map(s => (
                    <button key={s} onClick={() => setFlipChoice(s)} className={`mono text-sm uppercase font-bold py-4 rounded-lg border transition ${flipChoice === s ? 'sol-gradient-bg text-[#FFFFFF] border-transparent' : 'glass text-[#FFFFFF] hover:border-[#DC1FFF]/50'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5]">Wager (SOL)</div>
                  <div className="mono text-sm sol-gradient font-bold">{flipAmount.toFixed(3)}</div>
                </div>
                <input type="range" min="0.01" max="5" step="0.01" value={flipAmount} onChange={e => setFlipAmount(parseFloat(e.target.value))} className="w-full" />
                <div className="grid grid-cols-4 gap-1 mt-2">
                  {[0.1, 0.5, 1, 2].map(v => (
                    <button key={v} onClick={() => setFlipAmount(v)} className="mono text-[10px] py-1 rounded glass hover:border-[#DC1FFF]/50 transition text-[#FFFFFF]">{v}</button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mono text-xs">
                <div className="glass rounded-lg p-3">
                  <div className="text-[#C5B8E5] text-[10px] uppercase">Multiplier</div>
                  <div className="text-[#FFFFFF] font-bold text-lg mt-1">1.98×</div>
                </div>
                <div className="glass rounded-lg p-3">
                  <div className="text-[#C5B8E5] text-[10px] uppercase">Win Payout</div>
                  <div className="text-[#14F195] font-bold text-lg mt-1">{(flipAmount * 1.98).toFixed(3)}</div>
                </div>
              </div>

              <button onClick={doFlip} disabled={!flipChoice || flipping} className={`w-full mono text-sm font-bold uppercase tracking-wider py-4 rounded-lg transition ${!flipChoice || flipping ? 'glass text-[#C5B8E5] cursor-not-allowed' : 'sol-gradient-bg text-[#FFFFFF] hover:opacity-90'}`}>
                {flipping ? 'Flipping...' : 'FLIP'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ============ DICE GAME ============ */}
      {page === 'dice' && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="mb-8">
            <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Dice</div>
            <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">Roll The <span className="shimmer-text italic">Bones</span>.</h1>
            <p className="text-[#E8DEFF] mt-2">Pick a target. Choose over or under. 1.0% house edge — the lowest on Solana.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            <div className="md:col-span-2 glass-strong rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-15 blur-3xl" style={{ background: '#14F195' }} />

              <div
                className="text-center relative"
                style={{ minHeight: '200px' }}
              >
                <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] mb-2">Last Roll</div>
                <div
                  className={`display text-9xl font-extrabold tabular-nums ${diceRolling ? 'animate-pulse' : ''}`}
                  style={{
                    color: diceRoll ? (diceRoll.won ? '#14F195' : '#DC1FFF') : '#FFFFFF',
                    textShadow: diceRoll ? `0 0 40px ${diceRoll.won ? '#14F195' : '#DC1FFF'}` : '0 0 20px #9945FF',
                  }}
                >
                  {diceRolling ? '??' : diceRoll ? diceRoll.roll.toFixed(2) : '--'}
                </div>
                {diceRoll && !diceRolling && (
                  <div className={`mono text-sm mt-2 ${diceRoll.won ? 'text-[#14F195]' : 'text-[#DC1FFF]'}`}>
                    {diceRoll.won ? `WON ${diceRoll.net.toFixed(3)} SOL @ ${diceRoll.mult}×` : `LOST ${diceBet.toFixed(3)} SOL`}
                  </div>
                )}
              </div>

              {/* slider visualization */}
              <div className="mt-8 relative">
                <div className="relative h-3 rounded-full overflow-hidden" style={{
                  background: diceDir === 'under'
                    ? `linear-gradient(90deg, #14F195 0%, #14F195 ${diceTarget}%, #DC1FFF ${diceTarget}%, #DC1FFF 100%)`
                    : `linear-gradient(90deg, #DC1FFF 0%, #DC1FFF ${diceTarget}%, #14F195 ${diceTarget}%, #14F195 100%)`
                }} />
                <div className="absolute -top-1 w-1 h-5" style={{ left: `${diceTarget}%`, background: '#FFFFFF', boxShadow: '0 0 10px #FFFFFF', transform: 'translateX(-50%)' }} />
                <div className="flex justify-between mono text-[10px] text-[#C5B8E5] mt-3">
                  <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
                </div>
              </div>

              <div className="mt-5 relative">
                <div className="flex justify-between items-center mb-2">
                  <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5]">Target</div>
                  <div className="mono text-sm sol-gradient font-bold">{diceTarget}</div>
                </div>
                <input type="range" min="2" max="98" step="1" value={diceTarget} onChange={e => setDiceTarget(parseInt(e.target.value))} className="w-full" disabled={diceRolling} />
              </div>

              {diceHistory.length > 0 && (
                <div className="flex gap-1 flex-wrap mt-6 relative">
                  {diceHistory.map(h => (
                    <div key={h.id} className={`h-6 px-2 rounded flex items-center justify-center mono text-[10px] font-bold ${h.won ? 'bg-[#14F195]/20 text-[#14F195] border border-[#14F195]/40' : 'bg-[#DC1FFF]/20 text-[#DC1FFF] border border-[#DC1FFF]/40'}`}>
                      {h.roll.toFixed(1)}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="glass-strong rounded-2xl p-6 space-y-4">
              <div>
                <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] mb-2">Direction</div>
                <div className="grid grid-cols-2 gap-2">
                  {['under', 'over'].map(d => (
                    <button key={d} onClick={() => setDiceDir(d)} className={`mono text-xs uppercase font-bold py-3 rounded-lg border transition ${diceDir === d ? 'sol-gradient-bg text-[#FFFFFF] border-transparent' : 'glass text-[#FFFFFF] hover:border-[#DC1FFF]/50'}`}>
                      Roll {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5]">Wager (SOL)</div>
                  <div className="mono text-sm sol-gradient font-bold">{diceBet.toFixed(3)}</div>
                </div>
                <input type="range" min="0.01" max="5" step="0.01" value={diceBet} onChange={e => setDiceBet(parseFloat(e.target.value))} className="w-full" disabled={diceRolling} />
              </div>

              <div className="glass rounded-lg p-3 space-y-2">
                <div className="flex justify-between mono text-xs">
                  <span className="text-[#C5B8E5]">Win Chance</span>
                  <span className="text-[#14F195] font-bold">{(diceDir === 'under' ? diceTarget : 100 - diceTarget).toFixed(2)}%</span>
                </div>
                <div className="flex justify-between mono text-xs">
                  <span className="text-[#C5B8E5]">Multiplier</span>
                  <span className="text-[#FFFFFF] font-bold">{(99 / (diceDir === 'under' ? diceTarget : 100 - diceTarget)).toFixed(2)}×</span>
                </div>
                <div className="flex justify-between mono text-xs">
                  <span className="text-[#C5B8E5]">Potential Win</span>
                  <span className="sol-gradient font-bold">{(diceBet * 99 / (diceDir === 'under' ? diceTarget : 100 - diceTarget)).toFixed(3)} SOL</span>
                </div>
              </div>

              <button onClick={rollDice} disabled={diceRolling} className={`w-full mono text-sm font-bold uppercase tracking-wider py-4 rounded-lg transition ${diceRolling ? 'glass text-[#C5B8E5] cursor-not-allowed' : 'sol-gradient-bg text-[#FFFFFF] hover:opacity-90'}`}>
                {diceRolling ? 'Rolling...' : 'ROLL DICE'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ============ CRASH GAME ============ */}
      {page === 'crash' && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="mb-8">
            <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Crash</div>
            <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">Ride The <span className="shimmer-text italic">Rocket</span>.</h1>
            <p className="text-[#E8DEFF] mt-2">Multiplier rises. Cash out before it crashes. Greed kills.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            <div className="md:col-span-2 glass-strong rounded-2xl p-8 min-h-[420px] flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: crashState === 'crashed' ? '#DC1FFF' : '#14F195' }} />
              <div className="absolute inset-0 grid-bg opacity-20" />

              <div className="relative text-center">
                {crashState === 'idle' && (
                  <div className="mono text-sm text-[#C5B8E5] uppercase tracking-widest">Place your bet to start</div>
                )}
                {(crashState === 'rising' || crashState === 'cashed' || crashState === 'crashed') && (
                  <>
                    <div className="mono text-xs uppercase tracking-widest mb-2" style={{ color: crashState === 'crashed' ? '#DC1FFF' : '#14F195' }}>
                      {crashState === 'crashed' ? 'CRASHED AT' : crashState === 'cashed' ? 'CASHED OUT @' : 'CURRENT MULTIPLIER'}
                    </div>
                    <div
                      className="display font-extrabold tabular-nums"
                      style={{
                        fontSize: 'clamp(4rem, 12vw, 10rem)',
                        color: crashState === 'crashed' ? '#DC1FFF' : crashState === 'cashed' ? '#14F195' : '#FFFFFF',
                        textShadow: `0 0 60px ${crashState === 'crashed' ? '#DC1FFF' : '#14F195'}`,
                      }}
                    >
                      {(crashState === 'cashed' ? crashCashout : crashMult).toFixed(2)}×
                    </div>
                    {crashState === 'cashed' && connected && (
                      <div className="mono text-lg text-[#14F195] mt-2">+{((crashBet * crashCashout) - crashBet).toFixed(3)} SOL</div>
                    )}
                  </>
                )}
              </div>

              <div className="mt-8 flex gap-1 flex-wrap justify-center relative max-w-lg">
                {crashHistory.map((h, i) => (
                  <div key={i} className={`h-6 px-2 rounded flex items-center justify-center mono text-[10px] font-bold ${h < 2 ? 'bg-[#DC1FFF]/20 text-[#DC1FFF] border border-[#DC1FFF]/40' : h < 5 ? 'bg-[#9945FF]/20 text-[#9945FF] border border-[#9945FF]/40' : 'bg-[#14F195]/20 text-[#14F195] border border-[#14F195]/40'}`}>
                    {h.toFixed(2)}×
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-6 space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5]">Wager (SOL)</div>
                  <div className="mono text-sm sol-gradient font-bold">{crashBet.toFixed(3)}</div>
                </div>
                <input type="range" min="0.01" max="5" step="0.01" value={crashBet} onChange={e => setCrashBet(parseFloat(e.target.value))} className="w-full" disabled={crashState === 'rising'} />
                <div className="grid grid-cols-4 gap-1 mt-2">
                  {[0.1, 0.5, 1, 2].map(v => (
                    <button key={v} onClick={() => crashState !== 'rising' && setCrashBet(v)} disabled={crashState === 'rising'} className="mono text-[10px] py-1 rounded glass hover:border-[#DC1FFF]/50 transition text-[#FFFFFF]">{v}</button>
                  ))}
                </div>
              </div>

              <div className="glass rounded-lg p-3 space-y-2">
                <div className="flex justify-between mono text-xs">
                  <span className="text-[#C5B8E5]">Potential Win</span>
                  <span className="text-[#14F195] font-bold">{(crashBet * crashMult).toFixed(3)} SOL</span>
                </div>
                <div className="flex justify-between mono text-xs">
                  <span className="text-[#C5B8E5]">Profit</span>
                  <span className="sol-gradient font-bold">+{((crashBet * crashMult) - crashBet).toFixed(3)} SOL</span>
                </div>
              </div>

              {crashState === 'rising' ? (
                <button onClick={cashOut} className="w-full mono text-sm font-bold uppercase tracking-wider py-4 rounded-lg transition bg-[#14F195] text-[#0a0418] hover:opacity-90">
                  CASH OUT @ {crashMult.toFixed(2)}×
                </button>
              ) : (
                <button onClick={startCrash} className="w-full mono text-sm font-bold uppercase tracking-wider py-4 rounded-lg transition sol-gradient-bg text-[#FFFFFF] hover:opacity-90">
                  {crashState === 'crashed' ? 'PLAY AGAIN' : crashState === 'cashed' ? 'PLAY AGAIN' : 'START'}
                </button>
              )}

              <div className="mono text-[10px] text-[#C5B8E5] text-center leading-relaxed">
                Each round generates a random crash point on-chain. Cash out anytime before it crashes to lock in your multiplier.
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============ COMING SOON (BLACKJACK / ROULETTE / DOCS) ============ */}
      {['blackjack', 'roulette', 'docs'].includes(page) && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="glass-strong rounded-2xl p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 sol-gradient-bg opacity-20 blur-3xl" />
            <div className="relative">
              {page === 'docs' ? (
                <BookOpen size={64} className="mx-auto mb-6 text-[#DC1FFF]" strokeWidth={1.2} />
              ) : (
                <Construction size={64} className="mx-auto mb-6 text-[#DC1FFF]" strokeWidth={1.2} />
              )}
              <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-3">
                {page === 'docs' ? 'Docs' : 'Coming Soon'}
              </div>
              <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">
                {page === 'blackjack' ? 'BLACKJACK' : page === 'roulette' ? 'ROULETTE' : 'DOCUMENTATION'}
              </h1>
              <p className="text-[#E8DEFF] mt-4 max-w-lg mx-auto text-lg">
                {page === 'docs'
                  ? 'Full technical documentation, tokenomics deep-dive, smart contract addresses, and audit reports — coming ahead of mainnet launch.'
                  : `${page === 'blackjack' ? 'Live dealer blackjack' : 'European roulette'} is shipping in Q3 2026. Connect your wallet to be notified at launch.`}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                <button onClick={() => nav('games')} className="mono text-sm font-bold uppercase tracking-wider sol-gradient-bg text-[#FFFFFF] px-6 py-3 rounded-lg hover:opacity-90 transition">
                  Browse Live Games
                </button>
                <button onClick={() => nav('home')} className="mono text-sm font-bold uppercase tracking-wider glass text-[#FFFFFF] px-6 py-3 rounded-lg hover:border-[#DC1FFF]/50 transition">
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============ STAKE PAGE ============ */}
      {page === 'stake' && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="mb-10">
            <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Fuel The Fire</div>
            <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">Stake. Earn. <span className="shimmer-text italic">Burn</span>.</h1>
            <p className="text-[#E8DEFF] mt-3 max-w-xl">Lock $PYRE to earn yield from both emissions and real house revenue (paid in SOL). Longer locks = higher APY.</p>
          </div>

          <div className="grid md:grid-cols-12 gap-3">
            <div className="md:col-span-7 glass-strong rounded-2xl p-8 space-y-8 relative overflow-hidden">
              <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full opacity-10 blur-3xl" style={{ background: '#9945FF' }} />
              <div className="relative">
                <div className="flex justify-between items-baseline mb-3">
                  <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5]">Stake Amount ($PYRE)</div>
                  <div className="mono text-xl font-bold sol-gradient tabular-nums">{stakeAmount.toLocaleString()}</div>
                </div>
                <input type="range" min="1000" max="1000000" step="1000" value={stakeAmount} onChange={e => setStakeAmount(parseInt(e.target.value))} className="w-full" />
                <div className="flex justify-between mono text-[10px] text-[#C5B8E5] mt-2">
                  <span>1k</span><span>100k</span><span>500k</span><span>1M</span>
                </div>
              </div>

              <div className="relative">
                <div className="flex justify-between items-baseline mb-3">
                  <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5]">Lock Duration</div>
                  <div className="mono text-xl font-bold sol-gradient tabular-nums">{stakeDuration} days</div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[30, 90, 180, 365].map(d => (
                    <button key={d} onClick={() => setStakeDuration(d)} className={`mono text-xs py-3 rounded-lg border transition ${stakeDuration === d ? 'sol-gradient-bg text-[#FFFFFF] border-transparent font-bold' : 'glass text-[#FFFFFF] hover:border-[#DC1FFF]/50'}`}>
                      {d}d
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass rounded-xl p-5 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 sol-gradient-bg opacity-20 blur-2xl" />
                <div className="flex items-center gap-2 mono text-xs text-[#DC1FFF] uppercase tracking-widest relative">
                  <Trophy size={14} />
                  Your Tier
                </div>
                <div className="display text-4xl font-extrabold mt-2 shimmer-text relative">{vipTier}</div>
                <div className="mono text-xs text-[#E8DEFF] mt-1 relative">{rakebackBoost}% Rakeback · Priority Support · Private Tables</div>
              </div>

              <button onClick={() => !connected && setWalletOpen(true)} className="w-full mono text-sm font-bold uppercase tracking-wider sol-gradient-bg text-[#FFFFFF] py-4 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2">
                <Lock size={14} />
                {connected ? `Stake ${stakeAmount.toLocaleString()} $PYRE` : 'Connect to Stake'}
              </button>
            </div>

            <div className="md:col-span-5 glass-strong rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full opacity-15 blur-3xl" style={{ background: '#DC1FFF' }} />
              <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] relative">Projected Return</div>
              <div className="flex items-baseline gap-2 mt-2 relative">
                <div className="display text-6xl font-extrabold sol-gradient">{apy}</div>
                <div className="mono text-xl text-[#E8DEFF]">% APY</div>
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-[#9945FF]/40 to-transparent my-6 relative" />
              <div className="space-y-4 relative">
                <div>
                  <div className="mono text-[10px] text-[#C5B8E5] uppercase">PYRE Emissions</div>
                  <div className="mono text-xl font-bold text-[#DC1FFF]">+{emissionsRewards.toLocaleString()} PYRE</div>
                </div>
                <div>
                  <div className="mono text-[10px] text-[#C5B8E5] uppercase">SOL Revenue Share</div>
                  <div className="mono text-xl font-bold text-[#14F195]">~{(revenueShare * price).toFixed(2)} SOL</div>
                </div>
                <div>
                  <div className="mono text-[10px] text-[#C5B8E5] uppercase">Rakeback on Losses</div>
                  <div className="mono text-xl font-bold text-[#00C2FF]">{rakebackBoost}%</div>
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-[#9945FF]/40 to-transparent my-6 relative" />
              <div className="mono text-[10px] text-[#C5B8E5] uppercase mb-2 relative">Total Estimated Earnings</div>
              <div className="display text-3xl font-extrabold sol-gradient relative">~${(earned * price * 1.38).toFixed(0)}</div>
              <div className="mono text-[10px] text-[#E8DEFF] mt-1 relative">
                Assuming current PYRE price · revenue share varies with house performance
              </div>
            </div>
          </div>

          {/* VIP LADDER */}
          <div className="mt-10">
            <h2 className="display text-3xl font-extrabold text-[#FFFFFF] mb-6">VIP Ladder</h2>
            <div className="grid md:grid-cols-5 gap-3">
              {[
                { name: 'KINDLING', stake: '< 5k', rake: '2%', color: '#C5B8E5' },
                { name: 'SPARK', stake: '5k+', rake: '6%', color: '#00C2FF' },
                { name: 'EMBER', stake: '25k+', rake: '12%', color: '#9945FF' },
                { name: 'BLAZE', stake: '100k+', rake: '18%', color: '#DC1FFF' },
                { name: 'INFERNO', stake: '500k+', rake: '25%', color: '#14F195' },
              ].map((t, i) => (
                <div key={i} className="glass rounded-xl p-6 relative overflow-hidden group hover:border-[#DC1FFF]/30 transition">
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-15 blur-3xl group-hover:opacity-30 transition" style={{ background: t.color }} />
                  <div className="absolute top-3 right-3 mono text-[10px] text-[#C5B8E5]">TIER {i + 1}</div>
                  <Flame size={24} style={{ color: t.color }} className={i >= 2 ? 'plasma' : ''} fill={i >= 2 ? t.color : 'none'} />
                  <div className="display text-xl font-extrabold mt-4 relative" style={{ color: t.color }}>{t.name}</div>
                  <div className="mono text-xs text-[#E8DEFF] mt-4 relative">Stake <span className="text-[#FFFFFF] font-bold">{t.stake}</span> PYRE</div>
                  <div className="mono text-xs text-[#E8DEFF] mt-1 relative">Rakeback <span className="text-[#FFFFFF] font-bold">{t.rake}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ TOKENOMICS PAGE ============ */}
      {page === 'tokenomics' && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="mb-10">
            <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Tokenomics</div>
            <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">$PYRE Is Built<br/>To <span className="shimmer-text italic">Burn</span>.</h1>
            <p className="text-[#E8DEFF] text-lg mt-5 max-w-2xl leading-relaxed">
              Aligned incentives across four groups: <span className="text-[#FFFFFF] font-bold">players</span>, <span className="text-[#FFFFFF] font-bold">stakers</span>, <span className="text-[#FFFFFF] font-bold">holders</span>, and the <span className="text-[#FFFFFF] font-bold">house</span>. Revenue flows back; supply flows out.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-3">
            <div className="md:col-span-5 glass-strong rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-60 h-60 sol-gradient-bg opacity-15 blur-3xl" />
              <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] relative">Supply · 1,000,000,000</div>
              <div className="display text-3xl font-extrabold mt-1 relative text-[#FFFFFF]">Distribution</div>
              <div className="relative h-64 mt-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={tokenomics} dataKey="value" cx="50%" cy="50%" innerRadius={55} outerRadius={95} paddingAngle={2}>
                      {tokenomics.map((d, i) => <Cell key={i} fill={d.color} stroke="none" />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <div className="mono text-[10px] text-[#C5B8E5] uppercase">Max Supply</div>
                  <div className="display text-2xl font-extrabold sol-gradient">1B</div>
                </div>
              </div>
              <div className="space-y-2 mt-4 relative">
                {tokenomics.map((t, i) => (
                  <div key={i} className="flex items-center justify-between mono text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-sm" style={{ background: t.color }} />
                      <span className="text-[#E8DEFF]">{t.name}</span>
                    </div>
                    <span className="text-[#FFFFFF] font-bold">{t.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7 glass-strong rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-10 blur-3xl" style={{ background: '#14F195' }} />
              <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] relative">House Revenue</div>
              <div className="display text-3xl font-extrabold mt-1 relative text-[#FFFFFF]">Where Every Dollar Goes</div>
              <div className="mt-8 space-y-5 relative">
                {[
                  { pct: 50, label: 'Buyback & Burn $PYRE', sub: 'Permanent supply reduction, daily', color: '#9945FF', icon: Flame },
                  { pct: 30, label: 'Staker Revenue Share', sub: 'Paid in SOL, claimable weekly', color: '#DC1FFF', icon: Coins },
                  { pct: 15, label: 'Treasury & Dev', sub: 'Audits, new games, liquidity backstop', color: '#00C2FF', icon: Shield },
                  { pct: 5, label: 'Player Rakeback Pool', sub: 'Tier-based refunds on net losses', color: '#14F195', icon: Award },
                ].map((r, i) => (
                  <div key={i} className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-7 md:col-span-6">
                      <div className="flex items-center gap-3">
                        <r.icon size={18} style={{ color: r.color }} />
                        <div>
                          <div className="mono text-sm font-bold text-[#FFFFFF]">{r.label}</div>
                          <div className="mono text-[10px] text-[#E8DEFF]">{r.sub}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-3 md:col-span-4">
                      <div className="h-1.5 bg-[#9945FF]/15 rounded-full relative overflow-hidden">
                        <div className="absolute top-0 left-0 h-full rounded-full" style={{ width: `${r.pct}%`, background: `linear-gradient(90deg, ${r.color}, ${r.color}aa)` }} />
                      </div>
                    </div>
                    <div className="col-span-2 mono text-right">
                      <span className="display text-2xl font-extrabold" style={{ color: r.color }}>{r.pct}</span>
                      <span className="mono text-xs text-[#C5B8E5]">%</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-[#9945FF]/40 to-transparent my-8 relative" />
              <div className="grid grid-cols-3 gap-3 relative">
                {[['1%', 'Burn on every PYRE bet'], ['0.3%', 'LP fee → treasury'], ['0', 'Team unlock in Y1']].map(([n, l], i) => (
                  <div key={i} className="glass rounded-lg p-3">
                    <div className="display text-2xl font-extrabold sol-gradient">{n}</div>
                    <div className="mono text-[10px] text-[#E8DEFF] uppercase mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-3 mt-3">
            {[
              { icon: Zap, title: 'Pay with $PYRE', desc: '+5% deposit bonus vs SOL', color: '#9945FF' },
              { icon: TrendingUp, title: 'Stake for Yield', desc: 'Up to 124% APY + SOL revenue share', color: '#DC1FFF' },
              { icon: Trophy, title: 'VIP Tier Access', desc: 'Rakeback up to 25%, private tables', color: '#14F195' },
              { icon: Shield, title: 'Governance', desc: 'Vote on new games, house edge, burns', color: '#00C2FF' },
            ].map((u, i) => (
              <div key={i} className="glass rounded-xl p-6 relative overflow-hidden group hover:border-[#DC1FFF]/30 transition">
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition" style={{ background: u.color }} />
                <u.icon size={20} style={{ color: u.color }} className="relative" />
                <div className="display text-lg font-extrabold mt-3 relative text-[#FFFFFF]">{u.title}</div>
                <div className="mono text-xs text-[#E8DEFF] mt-1 leading-relaxed relative">{u.desc}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============ LEADERBOARD PAGE ============ */}
      {page === 'leaderboard' && (
        <section className="max-w-[1400px] mx-auto px-6 py-14 relative min-h-[80vh]">
          <BackBtn />
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <div className="mono text-xs sol-gradient font-bold uppercase tracking-widest mb-2">Hall of Flames</div>
              <h1 className="display text-5xl md:text-6xl font-extrabold text-[#FFFFFF]">Weekly Leaderboard.</h1>
              <p className="text-[#E8DEFF] mt-3 max-w-xl">Top wagerers this week split the prize pool. Resets every Monday at 00:00 UTC.</p>
            </div>
            <div className="glass-strong rounded-lg px-5 py-3 mono text-xs">
              <span className="text-[#C5B8E5] uppercase">Prize pool</span> <span className="sol-gradient font-bold text-base ml-2">1,200 SOL</span>
            </div>
          </div>

          <div className="glass rounded-xl overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 mono text-[10px] uppercase tracking-widest text-[#C5B8E5] px-5 py-3 border-b border-[#9945FF]/20">
              <div className="col-span-1">Rank</div>
              <div className="col-span-4">Player</div>
              <div className="col-span-3">Wagered</div>
              <div className="col-span-2">Tier</div>
              <div className="col-span-2 text-right">Prize</div>
            </div>
            {[
              { rank: 1, user: '0xB34F...92A1', wagered: 8420.5, prize: '400 SOL', tier: 'INFERNO' },
              { rank: 2, user: 'degenking.sol', wagered: 6190.8, prize: '240 SOL', tier: 'INFERNO' },
              { rank: 3, user: '0x221A...D4C0', wagered: 5012.2, prize: '160 SOL', tier: 'BLAZE' },
              { rank: 4, user: 'pyromaniac.sol', wagered: 3890.1, prize: '100 SOL', tier: 'BLAZE' },
              { rank: 5, user: '0x88FF...1190', wagered: 3204.7, prize: '70 SOL', tier: 'BLAZE' },
              { rank: 6, user: 'ashfall.sol', wagered: 2441.3, prize: '50 SOL', tier: 'EMBER' },
              { rank: 7, user: '0xA11B...4420', wagered: 2108.0, prize: '40 SOL', tier: 'EMBER' },
              { rank: 8, user: 'hellfire.sol', wagered: 1823.9, prize: '30 SOL', tier: 'EMBER' },
              { rank: 9, user: '0x7712...8A3B', wagered: 1642.1, prize: '25 SOL', tier: 'SPARK' },
              { rank: 10, user: 'phoenixdrop.sol', wagered: 1401.7, prize: '20 SOL', tier: 'SPARK' },
            ].map((p, i) => (
              <div key={i} className={`grid grid-cols-12 gap-4 items-center px-5 py-4 border-b border-[#9945FF]/10 mono text-sm ${i < 3 ? 'bg-gradient-to-r from-[#9945FF]/10 to-transparent' : ''}`}>
                <div className="col-span-1">
                  <span className={`display text-2xl font-extrabold ${p.rank === 1 ? 'shimmer-text' : p.rank === 2 ? 'text-[#DC1FFF]' : p.rank === 3 ? 'text-[#9945FF]' : 'text-[#C5B8E5]'}`}>{p.rank}</span>
                </div>
                <div className="col-span-4 text-[#FFFFFF]">{p.user}</div>
                <div className="col-span-3 text-[#E8DEFF]"><span className="text-[#FFFFFF] font-bold">{p.wagered.toLocaleString()}</span> SOL</div>
                <div className="col-span-2">
                  <span className="text-[10px] uppercase tracking-widest border border-[#9945FF]/40 bg-[#9945FF]/10 sol-gradient font-bold px-2 py-0.5 rounded">{p.tier}</span>
                </div>
                <div className="col-span-2 text-right text-[#14F195] font-bold">{p.prize}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============ FOOTER ============ */}
      <footer className="max-w-[1400px] mx-auto px-6 py-12 relative border-t border-[#9945FF]/15 mt-10">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 sol-gradient-bg rounded-lg flex items-center justify-center">
                <Flame size={16} className="text-[#FFFFFF]" fill="white" />
              </div>
              <span className="display text-xl font-extrabold text-[#FFFFFF]">PYRE</span>
            </div>
            <p className="mono text-xs text-[#E8DEFF] leading-relaxed">
              Provably fair on-chain casino. Built on Solana. Fueled by burns.
            </p>
            <div className="flex items-center gap-2 mt-4 mono text-[10px] text-[#C5B8E5]">
              <span>Powered by</span>
              <span className="sol-gradient font-bold uppercase">Solana</span>
            </div>
          </div>
          {[
            { title: 'Platform', items: [['Games', 'games'], ['Stake', 'stake'], ['Leaderboard', 'leaderboard']] },
            { title: 'Token', items: [['Tokenomics', 'tokenomics'], ['Docs', 'docs']] },
            { title: 'Community', items: [['Discord', 'docs'], ['X / Twitter', 'docs'], ['Telegram', 'docs'], ['GitHub', 'docs']] },
          ].map((col, i) => (
            <div key={i}>
              <div className="mono text-[10px] uppercase tracking-widest text-[#C5B8E5] mb-3">{col.title}</div>
              <div className="space-y-2">
                {col.items.map(([label, target], j) => (
                  <button key={j} onClick={() => nav(target)} className="block mono text-xs text-[#E8DEFF] hover:text-[#DC1FFF] transition">{label}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="glass rounded-xl p-4 mb-6 flex items-start gap-3" style={{ borderColor: 'rgba(220,31,255,0.3)' }}>
          <AlertTriangle size={16} className="text-[#DC1FFF] shrink-0 mt-0.5" />
          <div className="mono text-[11px] text-[#E8DEFF] leading-relaxed">
            <span className="text-[#DC1FFF] font-bold uppercase">Responsible Play.</span> 18+ only. Gambling involves risk — never wager more than you can afford to lose. Restricted in some jurisdictions. Self-exclusion, deposit limits, and cool-off tools available in settings. If gambling is a problem for you, help is available at begambleaware.org.
          </div>
        </div>

        <div className="pt-6 border-t border-[#9945FF]/15 flex flex-wrap items-center justify-between gap-4">
          <div className="mono text-[10px] text-[#C5B8E5]">
            © 2026 PYRE PROTOCOL · Audited by OtterSec · Smart contracts on Solana mainnet
          </div>
          <div className="mono text-[10px] text-[#C5B8E5] flex gap-5">
            <span className="hover:text-[#DC1FFF] cursor-pointer">Terms</span>
            <span className="hover:text-[#DC1FFF] cursor-pointer">Privacy</span>
            <span className="hover:text-[#DC1FFF] cursor-pointer">Fairness</span>
          </div>
        </div>
      </footer>

      {/* ============ WALLET MODAL ============ */}
      {walletOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md fade-up" onClick={() => setWalletOpen(false)}>
          <div className="glass-strong rounded-2xl max-w-md w-full overflow-hidden relative" onClick={e => e.stopPropagation()}>
            <div className="absolute -top-20 -right-20 w-40 h-40 sol-gradient-bg opacity-30 blur-3xl" />
            <div className="flex items-center justify-between p-5 border-b border-[#9945FF]/20 relative">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sol-gradient-bg rounded-md flex items-center justify-center">
                  <Flame size={14} className="text-[#FFFFFF]" fill="white" />
                </div>
                <span className="display font-extrabold text-lg text-[#FFFFFF]">Connect Wallet</span>
              </div>
              <button onClick={() => setWalletOpen(false)}><X size={18} className="text-[#C5B8E5] hover:text-[#FFFFFF]" /></button>
            </div>
            <div className="p-5 space-y-2 relative">
              {[
                { name: 'Phantom', detail: 'Most popular', color: '#AB9FF2' },
                { name: 'Solflare', detail: 'Recommended', color: '#FFAD5C' },
                { name: 'Backpack', detail: '', color: '#E33E3F' },
                { name: 'Glow', detail: '', color: '#9945FF' },
              ].map((w, i) => (
                <button key={i} onClick={connect} className="w-full flex items-center justify-between glass rounded-lg p-4 hover:border-[#DC1FFF]/50 hover:bg-[#9945FF]/10 transition">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-[#FFFFFF] display" style={{ background: w.color, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
                      {w.name[0]}
                    </div>
                    <div className="text-left">
                      <div className="mono text-sm font-bold text-[#FFFFFF]">{w.name}</div>
                      {w.detail && <div className="mono text-[10px] text-[#E8DEFF]">{w.detail}</div>}
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-[#C5B8E5]" />
                </button>
              ))}
            </div>
            <div className="p-5 border-t border-[#9945FF]/20 mono text-[10px] text-[#E8DEFF] leading-relaxed relative">
              By connecting, you agree to the PYRE Terms of Service and confirm you are 18+ and not located in a restricted jurisdiction. This is a demo — no real funds are at risk.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
