import { useState, useEffect } from 'react';

export function GameOverScreen() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    setTimeout(() => setPhase(1), 300);
    setTimeout(() => setPhase(2), 1200);
    setTimeout(() => setPhase(3), 2000);
    setTimeout(() => setPhase(4), 2800);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #0a0f20 0%, #050810 50%, #020408 100%)',
        fontFamily: "'Cinzel', serif",
      }}
    >
      {/* Floating light particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: Math.random() * 4 + 1,
            height: Math.random() * 4 + 1,
            left: `${Math.random() * 100}%`,
            bottom: `${Math.random() * 30}%`,
            background: i % 3 === 0 ? '#d4af37' : i % 3 === 1 ? '#60a5fa' : '#ffffff',
            opacity: 0.3 + Math.random() * 0.3,
            animation: `floatParticle ${6 + Math.random() * 8}s linear ${Math.random() * 6}s infinite`,
            '--x-end': `${(Math.random() - 0.5) * 100}px`,
          } as React.CSSProperties}
        />
      ))}

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Level indicator */}
      <div
        style={{
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? 'translateY(0)' : 'translateY(-20px)',
          transition: 'all 0.8s ease',
          color: '#5a4020',
          fontSize: 'clamp(0.7rem, 2vw, 1rem)',
          letterSpacing: '0.5em',
          marginBottom: 8,
          textTransform: 'uppercase',
        }}
      >
        ✦ Level 23 ✦
      </div>

      {/* GAME OVER text */}
      <div
        style={{
          opacity: phase >= 2 ? 1 : 0,
          transition: 'opacity 1s ease',
        }}
      >
        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 'clamp(2.5rem, 10vw, 6rem)',
            color: '#d4af37',
            textShadow: '0 0 30px #d4af3799, 0 0 60px #d4af3744',
            letterSpacing: phase >= 2 ? '0.15em' : '0.5em',
            transition: 'letter-spacing 0.8s ease',
            lineHeight: 1,
            textAlign: 'center',
          }}
        >
          GAME OVER
        </div>
      </div>

      {/* Decorative line */}
      <div
        style={{
          opacity: phase >= 3 ? 1 : 0,
          width: phase >= 3 ? 'min(400px, 80vw)' : 0,
          height: 1,
          background: 'linear-gradient(90deg, transparent, #d4af37, transparent)',
          margin: '20px 0',
          transition: 'all 0.8s ease',
        }}
      />

      {/* Message */}
      <div
        className="text-center px-6"
        style={{
          opacity: phase >= 3 ? 1 : 0,
          transform: phase >= 3 ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease',
          maxWidth: 520,
        }}
      >
        <div
          style={{
            fontSize: 'clamp(0.9rem, 2.5vw, 1.3rem)',
            color: '#c8b89a',
            letterSpacing: '0.08em',
            lineHeight: 1.7,
          }}
        >
          Semoga Hal Baik Mengikuti
        </div>
        <div
          style={{
            fontSize: 'clamp(0.9rem, 2.5vw, 1.3rem)',
            color: '#c8b89a',
            letterSpacing: '0.08em',
            lineHeight: 1.7,
          }}
        >
          dan Hal Buruk Tertinggal
        </div>
      </div>

      {/* Sub message */}
      <div
        className="text-center px-6 mt-6"
        style={{
          opacity: phase >= 4 ? 1 : 0,
          transform: phase >= 4 ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.8s ease',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '12px 28px',
            border: '1px solid rgba(212,175,55,0.3)',
            background: 'rgba(212,175,55,0.06)',
            color: '#d4af37',
            fontSize: 'clamp(0.7rem, 1.8vw, 0.9rem)',
            letterSpacing: '0.1em',
            lineHeight: 1.7,
            textAlign: 'center',
          }}
        >
          <div style={{ marginBottom: 4 }}>🎂 Selamat Ulang Tahun ke-24, Sania Kristanti 🎂</div>
          <div style={{ color: '#9a7a50', fontSize: '0.75em' }}>
            Petualanganmu masih sangat panjang. Teruslah melangkah maju! ⚔️
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div
        className="absolute bottom-8 w-full text-center"
        style={{
          opacity: phase >= 4 ? 0.4 : 0,
          transition: 'opacity 1s ease 0.5s',
          color: '#3a2a10',
          fontSize: '0.6rem',
          letterSpacing: '0.3em',
        }}
      >
        ✦ ─────────── END ─────────── ✦
      </div>
    </div>
  );
}
