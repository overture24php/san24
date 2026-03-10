import { useState, useEffect } from 'react';

const PLAYER_IMAGE =
  'https://res.cloudinary.com/dhkethrmc/image/upload/f_auto,q_auto/v1773158206/Gemini_Generated_Image_ofv1xsofv1xsofv1_rkfx9a.png';
const ENEMY_IMAGE =
  'https://res.cloudinary.com/dhkethrmc/image/upload/f_auto,q_auto/v1772969641/WhatsApp_Image_2026-03-08_at_02.45.48_vzprxp.jpg';

interface Props {
  onFight: () => void;
}

function StatBar({ label, value, max, color, glowColor }: { label: string; value: number; max: number; color: string; glowColor: string }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="mb-2">
      <div className="flex justify-between mb-1" style={{ fontSize: '0.7rem', color: '#888' }}>
        <span style={{ color: '#aaa', fontFamily: "'Cinzel', serif" }}>{label}</span>
        <span style={{ color: '#ccc', fontFamily: "'Cinzel', serif" }}>{value.toLocaleString()}/{max.toLocaleString()}</span>
      </div>
      <div className="rounded-sm overflow-hidden" style={{ height: 7, background: '#0a0f1e', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div
          className="h-full rounded-sm"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 8px ${glowColor}`,
          }}
        />
      </div>
    </div>
  );
}

export function IntroScreen({ onFight }: Props) {
  const [titleVisible, setTitleVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [btnVisible, setBtnVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setTitleVisible(true), 200);
    setTimeout(() => setCardsVisible(true), 600);
    setTimeout(() => setBtnVisible(true), 1100);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center top, #0d1a30 0%, #060b16 50%, #020508 100%)',
        fontFamily: "'Cinzel', serif",
      }}
    >
      {/* Atmospheric background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 50%, rgba(59,130,246,0.07) 0%, transparent 45%), radial-gradient(circle at 85% 50%, rgba(239,68,68,0.07) 0%, transparent 45%)',
        }}
      />

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute pointer-events-none rounded-full"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left: `${Math.random() * 100}%`,
            bottom: 0,
            background: i % 2 === 0 ? '#d4af37' : '#ffffff',
            opacity: 0.4,
            animation: `floatParticle ${6 + Math.random() * 8}s linear ${Math.random() * 5}s infinite`,
            '--x-end': `${(Math.random() - 0.5) * 80}px`,
          } as React.CSSProperties}
        />
      ))}

      {/* Title */}
      <div
        className="text-center mb-6 md:mb-8"
        style={{
          opacity: titleVisible ? 1 : 0,
          transform: titleVisible ? 'translateY(0)' : 'translateY(-30px)',
          transition: 'all 0.8s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      >
        <div
          style={{
            color: '#d4af37',
            fontSize: '0.65rem',
            letterSpacing: '0.4em',
            marginBottom: 8,
            textTransform: 'uppercase',
            opacity: 0.7,
          }}
        >
          ✦ Fantasy RPG — Birthday Edition ✦
        </div>
        <h1
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 'clamp(1.5rem, 5vw, 3.5rem)',
            color: '#f4d03f',
            textShadow: '0 0 20px #d4af37, 0 0 40px #d4af37aa, 0 0 60px #d4af3766',
            lineHeight: 1.2,
            marginBottom: 4,
          }}
        >
          HAPPY BIRTHDAY
        </h1>
        <h2
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 'clamp(1rem, 3.5vw, 2.2rem)',
            color: '#d4af37',
            textShadow: '0 0 15px #d4af3799',
            letterSpacing: '0.08em',
          }}
        >
          SANIA KRISTANTI
        </h2>
        <div style={{ color: '#7a6040', fontSize: '0.75rem', marginTop: 6, letterSpacing: '0.2em' }}>
          ─── A New Chapter Awaits ───
        </div>
      </div>

      {/* VS Battle Display */}
      <div
        className="flex items-start gap-2 md:gap-8 w-full max-w-4xl mb-6 md:mb-8"
        style={{
          opacity: cardsVisible ? 1 : 0,
          transform: cardsVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.34,1.56,0.64,1) 0.1s',
        }}
      >
        {/* Player Card */}
        <div className="flex-1 flex flex-col items-center">
          {/* Label */}
          <div
            className="mb-2 px-3 py-1 text-xs"
            style={{
              background: 'rgba(59,130,246,0.15)',
              border: '1px solid rgba(59,130,246,0.5)',
              color: '#60a5fa',
              letterSpacing: '0.2em',
            }}
          >
            ◈ PLAYER ◈
          </div>

          {/* Avatar */}
          <div
            className="relative mb-3"
            style={{
              width: 'clamp(120px, 28vw, 180px)',
              height: 'clamp(120px, 28vw, 180px)',
              border: '3px solid #3b82f6',
              animation: 'glowPulseBlue 2.5s ease-in-out infinite',
            }}
          >
            {/* Corner decorations */}
            {[
              { top: -5, left: -5, borderTop: '3px solid #93c5fd', borderLeft: '3px solid #93c5fd' },
              { top: -5, right: -5, borderTop: '3px solid #93c5fd', borderRight: '3px solid #93c5fd' },
              { bottom: -5, left: -5, borderBottom: '3px solid #93c5fd', borderLeft: '3px solid #93c5fd' },
              { bottom: -5, right: -5, borderBottom: '3px solid #93c5fd', borderRight: '3px solid #93c5fd' },
            ].map((s, i) => (
              <div key={i} className="absolute w-4 h-4" style={s as React.CSSProperties} />
            ))}
            <img
              src={PLAYER_IMAGE}
              alt="Sania Kristanti"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
            />
          </div>

          {/* Stats Panel */}
          <div
            className="w-full p-2 md:p-3"
            style={{
              background: 'rgba(8,15,30,0.95)',
              border: '1px solid rgba(59,130,246,0.35)',
              boxShadow: '0 0 12px rgba(59,130,246,0.15)',
            }}
          >
            <div
              className="text-center mb-1"
              style={{ color: '#f4d03f', fontSize: 'clamp(0.7rem, 2vw, 0.95rem)', letterSpacing: '0.05em' }}
            >
              Sania Kristanti
            </div>
            <div className="text-center mb-2" style={{ color: '#7a9dd4', fontSize: '0.7rem' }}>
              ⭐ Level 23
            </div>
            <StatBar label="HP" value={1000} max={1000} color="#22c55e" glowColor="rgba(34,197,94,0.6)" />
            <StatBar label="MP" value={500} max={500} color="#3b82f6" glowColor="rgba(59,130,246,0.6)" />
            <div className="mt-2" style={{ fontSize: '0.65rem', color: '#888', display: 'flex', gap: 8 }}>
              <span style={{ color: '#f4d03f' }}>⚔ ATK: <span style={{ color: '#fbbf24' }}>100</span></span>
            </div>
            <div
              className="mt-2 italic text-center"
              style={{ fontSize: '0.6rem', color: '#7a6040', lineHeight: 1.4, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 6 }}
            >
              * Kalahkan musuh ini untuk naik level!
            </div>
          </div>
        </div>

        {/* VS */}
        <div className="flex flex-col items-center justify-center pt-24 md:pt-32 px-1 md:px-4 shrink-0">
          <div
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              color: '#d4af37',
              animation: 'victoryPulse 2s ease-in-out infinite',
              lineHeight: 1,
            }}
          >
            VS
          </div>
          <div style={{ color: '#5a4020', fontSize: '0.6rem', letterSpacing: '0.3em', marginTop: 4 }}>BATTLE</div>
        </div>

        {/* Enemy Card */}
        <div className="flex-1 flex flex-col items-center">
          {/* Label */}
          <div
            className="mb-2 px-3 py-1 text-xs"
            style={{
              background: 'rgba(239,68,68,0.15)',
              border: '1px solid rgba(239,68,68,0.5)',
              color: '#f87171',
              letterSpacing: '0.2em',
            }}
          >
            ◈ ENEMY ◈
          </div>

          {/* Avatar (flipped to face left) */}
          <div
            className="relative mb-3"
            style={{
              width: 'clamp(120px, 28vw, 180px)',
              height: 'clamp(120px, 28vw, 180px)',
              border: '3px solid #ef4444',
              animation: 'glowPulseRed 2.5s ease-in-out infinite',
            }}
          >
            {[
              { top: -5, left: -5, borderTop: '3px solid #fca5a5', borderLeft: '3px solid #fca5a5' },
              { top: -5, right: -5, borderTop: '3px solid #fca5a5', borderRight: '3px solid #fca5a5' },
              { bottom: -5, left: -5, borderBottom: '3px solid #fca5a5', borderLeft: '3px solid #fca5a5' },
              { bottom: -5, right: -5, borderBottom: '3px solid #fca5a5', borderRight: '3px solid #fca5a5' },
            ].map((s, i) => (
              <div key={i} className="absolute w-4 h-4" style={s as React.CSSProperties} />
            ))}
            <img
              src={ENEMY_IMAGE}
              alt="Shadow of Past Regrets"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                display: 'block',
                transform: 'scaleX(-1)', // flip to face left
              }}
            />
          </div>

          {/* Stats Panel */}
          <div
            className="w-full p-2 md:p-3"
            style={{
              background: 'rgba(8,15,30,0.95)',
              border: '1px solid rgba(239,68,68,0.35)',
              boxShadow: '0 0 12px rgba(239,68,68,0.15)',
            }}
          >
            <div
              className="text-center mb-1"
              style={{ color: '#f4d03f', fontSize: 'clamp(0.65rem, 1.8vw, 0.85rem)', letterSpacing: '0.03em' }}
            >
              Shadow of Past Regrets
            </div>
            <div className="text-center mb-2" style={{ color: '#d47a7a', fontSize: '0.7rem' }}>
              💀 Level 999
            </div>
            <StatBar label="HP" value={99999} max={99999} color="#ef4444" glowColor="rgba(239,68,68,0.6)" />
            <StatBar label="MP" value={99999} max={99999} color="#7c3aed" glowColor="rgba(124,58,237,0.6)" />
            <div className="mt-2" style={{ fontSize: '0.65rem', color: '#888' }}>
              <span style={{ color: '#f87171' }}>⚔ ATK: <span style={{ color: '#fca5a5' }}>9999</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Fight Button */}
      <button
        onClick={onFight}
        className="relative cursor-pointer"
        style={{
          fontFamily: "'Cinzel', serif",
          padding: 'clamp(10px, 2vw, 16px) clamp(20px, 5vw, 48px)',
          fontSize: 'clamp(0.8rem, 2.5vw, 1.1rem)',
          letterSpacing: '0.1em',
          background: 'linear-gradient(135deg, #92400e 0%, #d4af37 40%, #f4d03f 50%, #d4af37 60%, #92400e 100%)',
          border: '2px solid #d4af37',
          color: '#0a0500',
          boxShadow: '0 0 20px rgba(212,175,55,0.7), 0 0 40px rgba(212,175,55,0.35), 0 4px 20px rgba(0,0,0,0.6)',
          opacity: btnVisible ? 1 : 0,
          transform: btnVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
          transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s ease',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.boxShadow =
            '0 0 30px rgba(212,175,55,1), 0 0 60px rgba(212,175,55,0.6), 0 4px 25px rgba(0,0,0,0.6)';
          (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px) scale(1.03)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.boxShadow =
            '0 0 20px rgba(212,175,55,0.7), 0 0 40px rgba(212,175,55,0.35), 0 4px 20px rgba(0,0,0,0.6)';
          (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0) scale(1)';
        }}
      >
        ⚔️ Fight Shadow of Past Regrets ⚔️
      </button>

      <div
        style={{
          marginTop: 12,
          color: '#4a3820',
          fontSize: '0.6rem',
          letterSpacing: '0.2em',
          opacity: btnVisible ? 0.7 : 0,
          transition: 'opacity 0.7s ease 0.2s',
        }}
      >
        — PRESS TO BEGIN YOUR JOURNEY —
      </div>
    </div>
  );
}