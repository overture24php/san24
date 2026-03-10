import { useState, useEffect } from 'react';

interface Props {
  onOpenNewChapter: () => void;
}

const REWARDS = [
  { icon: '🌟', text: '+1 Harapan masa depan lebih baik' },
  { icon: '🎯', text: '+1 Harapan Cita-cita baik tercapai' },
  { icon: '💚', text: '+1 Harapan Diberi kesehatan' },
  { icon: '🤝', text: '+1 Harapan akan selalu dikelilingi orang baik dan pengertian' },
  { icon: '💑', text: '+1 Dipertemukan jodoh yang baik dan penyayang' },
  { icon: '✨', text: '+∞ Kebahagiaan di masa mendatang (Tidak Terbatas)' },
];

export function LevelUpModal({ onOpenNewChapter }: Props) {
  const [visibleRewards, setVisibleRewards] = useState<number[]>([]);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    REWARDS.forEach((_, i) => {
      setTimeout(() => {
        setVisibleRewards(prev => [...prev, i]);
      }, 400 + i * 300);
    });
    setTimeout(() => setShowBtn(true), 400 + REWARDS.length * 300 + 400);
  }, []);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="relative w-full max-w-lg"
        style={{
          background: 'linear-gradient(160deg, #0a0f20 0%, #060c1a 50%, #080e1c 100%)',
          border: '2px solid #d4af37',
          boxShadow: '0 0 30px rgba(212,175,55,0.6), 0 0 80px rgba(212,175,55,0.25), inset 0 0 30px rgba(212,175,55,0.05)',
          animation: 'levelUpIn 0.7s cubic-bezier(0.34,1.56,0.64,1) forwards',
          fontFamily: "'Cinzel', serif",
          padding: 'clamp(20px, 4vw, 36px)',
        }}
      >
        {/* Corner decorations */}
        {[
          { top: -3, left: -3, borderTop: '4px solid #f4d03f', borderLeft: '4px solid #f4d03f' },
          { top: -3, right: -3, borderTop: '4px solid #f4d03f', borderRight: '4px solid #f4d03f' },
          { bottom: -3, left: -3, borderBottom: '4px solid #f4d03f', borderLeft: '4px solid #f4d03f' },
          { bottom: -3, right: -3, borderBottom: '4px solid #f4d03f', borderRight: '4px solid #f4d03f' },
        ].map((s, i) => (
          <div key={i} className="absolute w-5 h-5" style={s as React.CSSProperties} />
        ))}

        {/* Stars decoration */}
        <div className="text-center mb-2" style={{ fontSize: '1.5rem', animation: 'starSpin 3s linear infinite' }}>
          ✦
        </div>

        {/* LEVEL UP Title */}
        <div
          className="text-center mb-1"
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 'clamp(1.4rem, 5vw, 2.5rem)',
            color: '#f4d03f',
            textShadow: '0 0 20px #d4af37, 0 0 40px #d4af37aa',
            animation: 'victoryPulse 1.5s ease-in-out infinite',
            letterSpacing: '0.1em',
          }}
        >
          LEVEL UP!
        </div>

        {/* Level transition */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <div
            style={{
              fontSize: 'clamp(1.2rem, 4vw, 2rem)',
              color: '#60a5fa',
              textShadow: '0 0 10px #3b82f6',
            }}
          >
            Level 23
          </div>
          <div
            style={{
              fontSize: 'clamp(1rem, 3vw, 1.5rem)',
              color: '#d4af37',
              animation: 'pulseGold 1s ease-in-out infinite',
            }}
          >
            →
          </div>
          <div
            style={{
              fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
              color: '#f4d03f',
              textShadow: '0 0 15px #d4af37, 0 0 30px #d4af37aa',
              fontFamily: "'Cinzel Decorative', serif",
            }}
          >
            Level 24
          </div>
        </div>

        {/* Divider */}
        <div
          className="mb-4 text-center"
          style={{ color: '#5a4020', fontSize: '0.7rem', letterSpacing: '0.3em' }}
        >
          ─── HADIAH NAIK LEVEL ───
        </div>

        {/* Rewards List */}
        <div className="space-y-2 mb-5">
          {REWARDS.map((reward, i) => (
            <div
              key={i}
              style={{
                opacity: visibleRewards.includes(i) ? 1 : 0,
                transform: visibleRewards.includes(i) ? 'translateX(0)' : 'translateX(-20px)',
                transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                padding: '8px 12px',
                background: i === REWARDS.length - 1
                  ? 'rgba(212,175,55,0.12)'
                  : 'rgba(255,255,255,0.03)',
                border: i === REWARDS.length - 1
                  ? '1px solid rgba(212,175,55,0.4)'
                  : '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <span style={{ fontSize: '1rem', flexShrink: 0 }}>{reward.icon}</span>
              <span
                style={{
                  color: i === REWARDS.length - 1 ? '#f4d03f' : '#c8b89a',
                  fontSize: 'clamp(0.65rem, 1.8vw, 0.8rem)',
                  lineHeight: 1.4,
                }}
              >
                {reward.text}
              </span>
            </div>
          ))}
        </div>

        {/* Open New Chapter Button */}
        {showBtn && (
          <button
            onClick={onOpenNewChapter}
            className="w-full cursor-pointer"
            style={{
              fontFamily: "'Cinzel', serif",
              padding: '12px 24px',
              fontSize: 'clamp(0.8rem, 2.5vw, 1rem)',
              letterSpacing: '0.1em',
              background: 'linear-gradient(135deg, #92400e, #d4af37, #f4d03f, #d4af37, #92400e)',
              border: '2px solid #d4af37',
              color: '#0a0500',
              boxShadow: '0 0 20px rgba(212,175,55,0.7), 0 4px 15px rgba(0,0,0,0.5)',
              animation: 'fadeInUp 0.5s ease forwards',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.02)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(212,175,55,1), 0 4px 20px rgba(0,0,0,0.5)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(212,175,55,0.7), 0 4px 15px rgba(0,0,0,0.5)';
            }}
          >
            📖 Buka Lembaran Baru
          </button>
        )}
      </div>
    </div>
  );
}
