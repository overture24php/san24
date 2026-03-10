import { useState, useEffect, useRef, useCallback } from 'react';
import { LevelUpModal } from './LevelUpModal';

const PLAYER_IMAGE =
  'https://res.cloudinary.com/dhkethrmc/image/upload/f_auto,q_auto/v1773158206/Gemini_Generated_Image_ofv1xsofv1xsofv1_rkfx9a.png';
const ENEMY_IMAGE =
  'https://res.cloudinary.com/dhkethrmc/image/upload/f_auto,q_auto/v1772969641/WhatsApp_Image_2026-03-08_at_02.45.48_vzprxp.jpg';

type Phase = 'WAIT_ATTACK' | 'ANIMATING' | 'WAIT_SKILL' | 'WAIT_ULTIMATE' | 'VICTORY';

interface DmgNum {
  id: number;
  value: string;
  color: string;
  size: 'sm' | 'md' | 'lg' | 'xl';
  offsetX: number;
}

interface LogLine {
  id: number;
  text: string;
  type: 'system' | 'player' | 'enemy' | 'info' | 'warning';
}

interface Props {
  onComplete: () => void;
}

let _dmgId = 0;
let _logId = 0;

// ── Utility ───────────────────────────────────────────────────────────────────
function dmgFontSize(size: DmgNum['size']) {
  if (size === 'sm') return '0.95rem';
  if (size === 'md') return '1.35rem';
  if (size === 'lg') return '1.9rem';
  return '2.6rem';
}

// ── HP/MP Bar ─────────────────────────────────────────────────────────────────
function HPBar({ value, max, color, glow }: { value: number; max: number; color: string; glow: string }) {
  const pct = Math.max(0, (value / max) * 100);
  const danger = pct <= 10;
  return (
    <div
      style={{
        height: 7,
        background: 'rgba(0,0,0,0.6)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 2,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: danger
            ? 'linear-gradient(90deg, #7f1d1d, #ef4444)'
            : `linear-gradient(90deg, ${color}77, ${color})`,
          boxShadow: `0 0 6px ${glow}`,
          transition: 'width 0.6s ease',
          animation: danger ? 'hpBarPulse 0.8s ease-in-out infinite' : 'none',
          borderRadius: 2,
        }}
      />
    </div>
  );
}

// ── Character Frame ───────────────────────────────────────────────────────────
interface FrameProps {
  src: string;
  flip?: boolean;
  isPlayer?: boolean;
  frameAnim?: string;
  damages?: DmgNum[];
  defeated?: boolean;
}

function CharacterFrame({
  src,
  flip = false,
  isPlayer = true,
  frameAnim = '',
  damages = [],
  defeated = false,
}: FrameProps) {
  const C = isPlayer
    ? {
        border: '#3b82f6',
        corner: '#93c5fd',
        gem: '#60a5fa',
        glow1: 'rgba(59,130,246,0.85)',
        glow2: 'rgba(59,130,246,0.38)',
        inner: 'rgba(59,130,246,0.12)',
        bottom: 'rgba(0,4,18,0.75)',
        glowAnim: 'borderGlowPulseBlue 2.8s ease-in-out infinite',
      }
    : {
        border: '#ef4444',
        corner: '#fca5a5',
        gem: '#f87171',
        glow1: 'rgba(239,68,68,0.85)',
        glow2: 'rgba(239,68,68,0.38)',
        inner: 'rgba(239,68,68,0.12)',
        bottom: 'rgba(18,0,0,0.75)',
        glowAnim: 'borderGlowPulseRed 2.8s ease-in-out infinite',
      };

  const idleAnim = isPlayer
    ? 'idleFloat 3.2s ease-in-out infinite'
    : 'idleFloat 3.2s ease-in-out 1.6s infinite';

  const animation = defeated
    ? 'frameDefeat 1.5s ease forwards'
    : frameAnim
    ? frameAnim
    : idleAnim;

  // Frame size — fixed square, consistent for both
  const SZ = 'clamp(130px, 24vw, 188px)';

  return (
    <div
      style={{
        position: 'relative',
        width: SZ,
        height: SZ,
        flexShrink: 0,
        // overflow visible so damage numbers + corner gems show outside
      }}
    >
      {/* ── Floating damage numbers (stay in place while frame animates) ── */}
      {damages.map(d => (
        <div
          key={d.id}
          style={{
            position: 'absolute',
            left: `calc(50% + ${d.offsetX}px)`,
            top: '10%',
            transform: 'translateX(-50%)',
            color: d.color,
            fontSize: dmgFontSize(d.size),
            fontFamily: "'Cinzel Decorative', serif",
            textShadow: `0 0 14px ${d.color}, 0 0 28px ${d.color}88, 2px 2px 0 #000`,
            whiteSpace: 'nowrap',
            animation: 'floatDamage 2.2s ease-out forwards',
            zIndex: 50,
            pointerEvents: 'none',
          }}
        >
          {d.value}
        </div>
      ))}

      {/* ── Animated container — border + image move TOGETHER ── */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          animation,
        }}
      >
        {/* Outer ambient glow layer (no border, just glow) */}
        <div
          style={{
            position: 'absolute',
            inset: -2,
            pointerEvents: 'none',
            zIndex: 0,
            animation: defeated ? 'none' : C.glowAnim,
            borderRadius: 1,
          }}
        />

        {/* Main border box */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            border: `3px solid ${C.border}`,
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        {/* Inner subtle border (inset 5px) */}
        <div
          style={{
            position: 'absolute',
            inset: 7,
            border: `1px solid ${C.border}55`,
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        {/* Image container — overflow hidden clips the photo */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            background: '#010408',
          }}
        >
          <img
            src={src}
            alt="character"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              display: 'block',
              transform: flip ? 'scaleX(-1)' : 'none',
            }}
          />

          {/* Bottom vignette */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '38%',
              background: `linear-gradient(to top, ${C.bottom}, transparent)`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          {/* Edge vignette */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(ellipse at center, transparent 45%, ${C.inner} 100%)`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        </div>

        {/* ── Corner L-pieces (extend outside the main border) ── */}
        {(
          [
            { top: -7, left: -7, borderTop: `3px solid ${C.corner}`, borderLeft: `3px solid ${C.corner}` },
            { top: -7, right: -7, borderTop: `3px solid ${C.corner}`, borderRight: `3px solid ${C.corner}` },
            { bottom: -7, left: -7, borderBottom: `3px solid ${C.corner}`, borderLeft: `3px solid ${C.corner}` },
            { bottom: -7, right: -7, borderBottom: `3px solid ${C.corner}`, borderRight: `3px solid ${C.corner}` },
          ] as React.CSSProperties[]
        ).map((s, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 20,
              height: 20,
              ...s,
              zIndex: 4,
            }}
          />
        ))}

        {/* ── Diamond gems at midpoints of each side ── */}
        {(
          [
            { top: -5,  left: '50%', transform: 'translateX(-50%) rotate(45deg)' },
            { bottom: -5, left: '50%', transform: 'translateX(-50%) rotate(45deg)' },
            { left: -5, top: '50%', transform: 'translateY(-50%) rotate(45deg)' },
            { right: -5, top: '50%', transform: 'translateY(-50%) rotate(45deg)' },
          ] as React.CSSProperties[]
        ).map((s, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 8,
              height: 8,
              background: C.gem,
              boxShadow: `0 0 8px 2px ${C.glow1}`,
              zIndex: 5,
              ...s,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Stats Panels ──────────────────────────────────────────────────────────────
function PlayerStats({
  hp, mp, hasShield,
}: { hp: number; mp: number; hasShield: boolean }) {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(5,10,25,0.97) 0%, rgba(8,16,35,0.97) 100%)',
        border: '1px solid rgba(59,130,246,0.4)',
        boxShadow: '0 0 12px rgba(59,130,246,0.15), inset 0 0 20px rgba(59,130,246,0.04)',
        padding: 'clamp(8px, 1.5vw, 14px)',
        width: '100%',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        <div
          style={{
            width: 6, height: 6,
            background: '#3b82f6',
            boxShadow: '0 0 6px #3b82f6',
            transform: 'rotate(45deg)',
            flexShrink: 0,
          }}
        />
        <span style={{ color: '#60a5fa', fontSize: '0.55rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>
          Player
        </span>
      </div>

      <div style={{ color: '#f4d03f', fontSize: 'clamp(0.65rem, 1.8vw, 0.88rem)', marginBottom: 2, letterSpacing: '0.03em' }}>
        Sania Kristanti
      </div>
      <div style={{ color: '#5a7faa', fontSize: '0.6rem', marginBottom: 8, letterSpacing: '0.05em' }}>
        ⭐ Level 23
      </div>

      {/* HP */}
      <div style={{ marginBottom: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
          <span style={{ fontSize: '0.58rem', color: '#888', fontFamily: "'Cinzel', serif" }}>HP</span>
          <span
            style={{
              fontSize: '0.58rem',
              color: hp <= 1 ? '#ef4444' : '#4ade80',
              fontFamily: "'Cinzel', serif",
            }}
          >
            {hp.toLocaleString()} / 1000
          </span>
        </div>
        <HPBar value={hp} max={1000} color="#22c55e" glow="rgba(34,197,94,0.5)" />
      </div>

      {/* MP */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
          <span style={{ fontSize: '0.58rem', color: '#888', fontFamily: "'Cinzel', serif" }}>MP</span>
          <span style={{ fontSize: '0.58rem', color: '#60a5fa', fontFamily: "'Cinzel', serif" }}>
            {mp.toLocaleString()} / 500
          </span>
        </div>
        <HPBar value={mp} max={500} color="#3b82f6" glow="rgba(59,130,246,0.5)" />
      </div>

      {/* Shield indicator */}
      {hasShield && (
        <div
          style={{
            marginTop: 7,
            padding: '3px 8px',
            background: 'rgba(253,224,71,0.1)',
            border: '1px solid rgba(253,224,71,0.45)',
            color: '#fde047',
            fontSize: '0.58rem',
            textAlign: 'center',
            letterSpacing: '0.1em',
            animation: 'pulseGold 1.1s ease-in-out infinite',
            fontFamily: "'Cinzel', serif",
          }}
        >
          🛡 TEKAD BAJA — AKTIF
        </div>
      )}
    </div>
  );
}

function EnemyStats({ hp }: { hp: number }) {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(25,5,5,0.97) 0%, rgba(18,6,6,0.97) 100%)',
        border: '1px solid rgba(239,68,68,0.4)',
        boxShadow: '0 0 12px rgba(239,68,68,0.15), inset 0 0 20px rgba(239,68,68,0.04)',
        padding: 'clamp(8px, 1.5vw, 14px)',
        width: '100%',
        textAlign: 'right',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 6, marginBottom: 6 }}>
        <span style={{ color: '#f87171', fontSize: '0.55rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>
          Enemy
        </span>
        <div
          style={{
            width: 6, height: 6,
            background: '#ef4444',
            boxShadow: '0 0 6px #ef4444',
            transform: 'rotate(45deg)',
            flexShrink: 0,
          }}
        />
      </div>

      <div style={{ color: '#f4d03f', fontSize: 'clamp(0.58rem, 1.6vw, 0.8rem)', marginBottom: 2, letterSpacing: '0.02em' }}>
        Shadow of Past Regrets
      </div>
      <div style={{ color: '#a05050', fontSize: '0.6rem', marginBottom: 8, letterSpacing: '0.05em' }}>
        💀 Level 999
      </div>

      {/* HP */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
          <span style={{ fontSize: '0.58rem', color: '#888', fontFamily: "'Cinzel', serif" }}>HP</span>
          <span
            style={{
              fontSize: '0.58rem',
              color: hp <= 0 ? '#555' : '#f87171',
              fontFamily: "'Cinzel', serif",
            }}
          >
            {Math.max(0, hp).toLocaleString()} / 99999
          </span>
        </div>
        <HPBar value={Math.max(0, hp)} max={99999} color="#ef4444" glow="rgba(239,68,68,0.5)" />
      </div>
    </div>
  );
}

// ── Main BattleScreen ─────────────────────────────────────────────────────────
export function BattleScreen({ onComplete }: Props) {
  const [phase, setPhase] = useState<Phase>('WAIT_ATTACK');
  const [playerHP, setPlayerHP] = useState(1000);
  const [playerMP, setPlayerMP] = useState(500);
  const [enemyHP, setEnemyHP] = useState(99999);
  const [hasShield, setHasShield] = useState(false);
  const [enemyDefeated, setEnemyDefeated] = useState(false);
  const [showClaim, setShowClaim] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);

  // Frame-level animations (applied to entire CharacterFrame container)
  const [playerFrameAnim, setPlayerFrameAnim] = useState('');
  const [enemyFrameAnim, setEnemyFrameAnim] = useState('');

  // Floating damage numbers
  const [playerDmg, setPlayerDmg] = useState<DmgNum[]>([]);
  const [enemyDmg, setEnemyDmg] = useState<DmgNum[]>([]);

  // Screen flash
  const [screenFlash, setScreenFlash] = useState<'white' | 'red' | 'gold' | null>(null);

  // Battle log
  const [log, setLog] = useState<LogLine[]>([
    { id: ++_logId, text: '[ SYSTEM ] — Battle start! Sebuah pertarungan takdir dimulai...', type: 'system' },
    { id: ++_logId, text: '▶ SISTEM: Gunakan Serangan Biasa untuk memulai!', type: 'system' },
  ]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log]);

  // ── Helpers ──────────────────────────────────────────────────────────────
  const addLog = useCallback((text: string, type: LogLine['type'] = 'info', delay = 0) => {
    setTimeout(() => {
      setLog(prev => [...prev.slice(-20), { id: ++_logId, text, type }]);
    }, delay);
  }, []);

  const spawnDmg = useCallback(
    (target: 'player' | 'enemy', value: string, color: string, size: DmgNum['size'] = 'md', delay = 0) => {
      setTimeout(() => {
        const id = ++_dmgId;
        const offsetX = (Math.random() - 0.5) * 50;
        const entry: DmgNum = { id, value, color, size, offsetX };
        if (target === 'player') setPlayerDmg(prev => [...prev, entry]);
        else setEnemyDmg(prev => [...prev, entry]);
        setTimeout(() => {
          if (target === 'player') setPlayerDmg(prev => prev.filter(d => d.id !== id));
          else setEnemyDmg(prev => prev.filter(d => d.id !== id));
        }, 2400);
      }, delay);
    },
    []
  );

  const flash = useCallback((color: 'white' | 'red' | 'gold', delay = 0) => {
    setTimeout(() => {
      setScreenFlash(color);
      setTimeout(() => setScreenFlash(null), 550);
    }, delay);
  }, []);

  const playFrameAnim = useCallback(
    (target: 'player' | 'enemy', animStr: string, duration: number, delay = 0) => {
      setTimeout(() => {
        if (target === 'player') {
          setPlayerFrameAnim(animStr);
          setTimeout(() => setPlayerFrameAnim(''), duration);
        } else {
          setEnemyFrameAnim(animStr);
          setTimeout(() => setEnemyFrameAnim(''), duration);
        }
      }, delay);
    },
    []
  );

  // ── Step 0: Normal Attack ─────────────────────────────────────────────────
  const handleNormalAttack = () => {
    if (phase !== 'WAIT_ATTACK') return;
    setPhase('ANIMATING');

    addLog('⚔ Sania menggunakan Serangan Biasa!', 'player');
    playFrameAnim('player', 'frameAttack 0.7s ease-in-out', 700);

    spawnDmg('enemy', '1', '#ffe566', 'sm', 500);
    playFrameAnim('enemy', 'frameShake 0.5s ease-in-out', 500, 500);
    setEnemyHP(99998);
    addLog('...Seranganmu hanya memberikan 1 DAMAGE? Ada yang aneh...', 'info', 900);

    addLog('[ ENEMY ] Shadow of Past Regrets menggunakan [Menjatuhkan Tekad]!', 'enemy', 1900);
    playFrameAnim('enemy', 'frameAttackEnemy 0.7s ease-in-out', 700, 1900);

    spawnDmg('player', 'MP HABIS!', '#a78bfa', 'md', 2600);
    playFrameAnim('player', 'frameShake 0.5s ease-in-out', 500, 2600);
    flash('red', 2600);
    setTimeout(() => {
      setPlayerMP(0);
      addLog('Semangatmu goyah... MP terkuras habis menjadi 0!', 'warning', 0);
    }, 2700);

    setTimeout(() => {
      addLog('▶ SISTEM: Tenang! Gunakan Skill [Tekad Baja] untuk memulihkan diri!', 'system');
      setPhase('WAIT_SKILL');
    }, 3900);
  };

  // ── Step 2: Tekad Baja ────────────────────────────────────────────────────
  const handleTekadBaja = () => {
    if (phase !== 'WAIT_SKILL') return;
    setPhase('ANIMATING');

    addLog('💙 Sania menggunakan Skill [Tekad Baja]!', 'player');
    playFrameAnim('player', 'frameSkill 0.9s ease-in-out', 900);

    spawnDmg('player', 'MP PULIH!', '#38bdf8', 'md', 700);
    setTimeout(() => {
      setPlayerMP(500);
      addLog('MP dipulihkan sepenuhnya! (500/500)', 'info', 0);
    }, 750);

    spawnDmg('player', 'SHIELD!', '#fde047', 'sm', 1250);
    setTimeout(() => {
      setHasShield(true);
      addLog('✨ Perlindungan damage fatal aktif! Satu serangan mematikan akan ditahan!', 'info', 0);
    }, 1250);

    flash('red', 2200);
    addLog('💀 Shadow of Past Regrets menggunakan ULTIMATE [Cumulative Regrets]!!', 'enemy', 2200);
    playFrameAnim('enemy', 'frameEnemyUltimate 0.8s ease-in-out', 800, 2200);

    flash('red', 2900);
    flash('white', 3100);
    spawnDmg('player', '99999!!', '#ff3333', 'xl', 3000);
    playFrameAnim('player', 'frameShake 0.6s ease-in-out', 600, 3000);
    setTimeout(() => {
      setPlayerHP(1);
      setHasShield(false);
      addLog('💥 99999 DAMAGE!! Serangan dahsyat menghantam Sania!!', 'warning', 0);
    }, 3100);
    setTimeout(() => {
      addLog('... Tapi TEKAD BAJA menahannya! HP bertahan di 1!!', 'player', 0);
    }, 4100);

    setTimeout(() => {
      addLog('▶ SISTEM: MP penuh! Ini saatnya! Gunakan ULTIMATE [Melangkah Maju]!', 'system');
      setPhase('WAIT_ULTIMATE');
    }, 5300);
  };

  // ── Step 4: Melangkah Maju (Ultimate) ────────────────────────────────────
  const handleMelangkahMaju = () => {
    if (phase !== 'WAIT_ULTIMATE') return;
    setPhase('ANIMATING');

    flash('gold', 0);
    flash('white', 300);
    addLog('⚡ Sania menggunakan ULTIMATE [Melangkah Maju]!!', 'player');
    playFrameAnim('player', 'frameUltimate 1.3s ease-in-out', 1300, 350);

    flash('white', 950);
    spawnDmg('enemy', '999,999!!', '#fde047', 'xl', 950);
    spawnDmg('enemy', 'FATAL!!', '#fb923c', 'lg', 1150);
    playFrameAnim('enemy', 'frameShake 0.7s ease-in-out', 700, 950);
    setTimeout(() => {
      setEnemyHP(0);
      addLog('✨ 999,999 DAMAGE!!! Shadow of Past Regrets hancur berkeping-keping!!', 'player', 0);
    }, 1050);

    setTimeout(() => {
      setEnemyDefeated(true);
      setEnemyFrameAnim('');
      addLog('💀 Shadow of Past Regrets telah dikalahkan!!!', 'enemy', 0);
    }, 2300);

    setTimeout(() => {
      addLog('🌟 Selamat! Kamu telah mengalahkan bayangan masa lalumu, Sania!', 'info', 0);
    }, 3200);

    setTimeout(() => {
      setPhase('VICTORY');
      setShowClaim(true);
    }, 3900);
  };

  // ── Button helpers ────────────────────────────────────────────────────────
  const isHighlighted = (btn: 'attack' | 'skill' | 'ultimate') => {
    if (btn === 'attack') return phase === 'WAIT_ATTACK';
    if (btn === 'skill') return phase === 'WAIT_SKILL';
    if (btn === 'ultimate') return phase === 'WAIT_ULTIMATE';
    return false;
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at top, #0c1422 0%, #050810 55%, #020408 100%)',
        fontFamily: "'Cinzel', serif",
      }}
    >
      {/* Level Up Modal */}
      {showLevelUp && <LevelUpModal onOpenNewChapter={onComplete} />}

      {/* Screen Flash */}
      {screenFlash && (
        <div
          className="fixed inset-0 pointer-events-none z-40"
          style={{
            background:
              screenFlash === 'white'
                ? 'rgba(255,255,255,0.65)'
                : screenFlash === 'red'
                ? 'rgba(220,30,30,0.5)'
                : 'rgba(212,175,55,0.45)',
            animation: 'screenFlash 0.55s ease forwards',
          }}
        />
      )}

      {/* Ambient background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 45%, rgba(59,130,246,0.06) 0%, transparent 42%), radial-gradient(circle at 82% 45%, rgba(239,68,68,0.06) 0%, transparent 42%)',
        }}
      />

      {/* ── Title Bar ── */}
      <div
        className="shrink-0 text-center py-2"
        style={{
          background: 'rgba(0,0,0,0.55)',
          borderBottom: '1px solid rgba(212,175,55,0.2)',
        }}
      >
        <div style={{ color: '#6a5020', fontSize: '0.55rem', letterSpacing: '0.4em' }}>⚔ BATTLE ⚔</div>
        <div
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            color: '#f4d03f',
            fontSize: 'clamp(0.7rem, 2vw, 0.95rem)',
            textShadow: '0 0 12px #d4af37',
            letterSpacing: '0.06em',
          }}
        >
          Shadow of Past Regrets
        </div>
      </div>

      {/* ── Battle Arena ── */}
      <div
        className="shrink-0"
        style={{
          padding: 'clamp(10px, 2vw, 20px) clamp(8px, 3vw, 32px) 0',
        }}
      >
        {/* ── Character Row: Stats + Avatars ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          {/* ── LEFT: Player ── */}
          <div
            style={{
              width: '44%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              gap: 10,
            }}
          >
            <PlayerStats hp={playerHP} mp={playerMP} hasShield={hasShield} />

            {/* Avatar pushed toward center */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <CharacterFrame
                src={PLAYER_IMAGE}
                isPlayer={true}
                frameAnim={playerFrameAnim}
                damages={playerDmg}
              />
            </div>
          </div>

          {/* ── CENTER: VS divider ── */}
          <div
            style={{
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingBottom: 12,
              gap: 4,
            }}
          >
            <div style={{ color: '#3a2a10', fontSize: '0.7rem' }}>⚔</div>
            <div
              style={{
                fontFamily: "'Cinzel Decorative', serif",
                color: '#d4af37',
                fontSize: 'clamp(1.2rem, 3.5vw, 2rem)',
                animation: 'victoryPulse 2.5s ease-in-out infinite',
                lineHeight: 1,
              }}
            >
              VS
            </div>
            <div style={{ color: '#3a2a10', fontSize: '0.7rem' }}>⚔</div>

            {phase === 'VICTORY' && (
              <div
                style={{
                  fontFamily: "'Cinzel Decorative', serif",
                  color: '#f4d03f',
                  fontSize: 'clamp(0.6rem, 1.5vw, 0.8rem)',
                  textShadow: '0 0 12px #d4af37',
                  animation: 'victoryPulse 1.2s ease-in-out infinite',
                  textAlign: 'center',
                  marginTop: 4,
                }}
              >
                VICTORY!
              </div>
            )}
          </div>

          {/* ── RIGHT: Enemy ── */}
          <div
            style={{
              width: '44%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              gap: 10,
            }}
          >
            <EnemyStats hp={enemyHP} />

            {/* Avatar pushed toward center */}
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <CharacterFrame
                src={ENEMY_IMAGE}
                flip={true}
                isPlayer={false}
                frameAnim={enemyFrameAnim}
                damages={enemyDmg}
                defeated={enemyDefeated}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Battle Log ── */}
      <div
        style={{
          flex: 1,
          margin: 'clamp(8px, 1.5vw, 14px) clamp(8px, 3vw, 32px) 0',
          minHeight: 0,
          maxHeight: 'clamp(70px, 18vh, 130px)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          ref={logRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: 'clamp(6px, 1vw, 10px) clamp(8px, 1.5vw, 14px)',
            background: 'rgba(2,4,10,0.94)',
            border: '1px solid rgba(212,175,55,0.28)',
            boxShadow: 'inset 0 0 18px rgba(0,0,0,0.6)',
            scrollBehavior: 'smooth',
          }}
        >
          {log.map((line, i) => (
            <div
              key={line.id}
              style={{
                fontSize: 'clamp(0.58rem, 1.4vw, 0.72rem)',
                lineHeight: 1.55,
                marginBottom: 2,
                fontFamily: "'Cinzel', serif",
                color:
                  line.type === 'system'
                    ? '#f4d03f'
                    : line.type === 'player'
                    ? '#60a5fa'
                    : line.type === 'enemy'
                    ? '#f87171'
                    : line.type === 'warning'
                    ? '#fb923c'
                    : '#9ca3af',
                animation: i === log.length - 1 ? 'typewriter 0.3s ease forwards' : 'none',
              }}
            >
              {line.text}
            </div>
          ))}
        </div>
      </div>

      {/* ── Action Buttons ── */}
      <div
        className="shrink-0"
        style={{
          padding: 'clamp(8px, 1.5vw, 14px) clamp(8px, 3vw, 32px) clamp(10px, 2vw, 18px)',
          background: 'rgba(0,0,0,0.55)',
          borderTop: '1px solid rgba(212,175,55,0.18)',
        }}
      >
        {/* Claim Reward */}
        {showClaim && (
          <div style={{ textAlign: 'center', marginBottom: 10, animation: 'fadeInUp 0.6s ease forwards' }}>
            <button
              onClick={() => setShowLevelUp(true)}
              style={{
                fontFamily: "'Cinzel', serif",
                padding: 'clamp(8px, 1.5vw, 13px) clamp(20px, 5vw, 48px)',
                fontSize: 'clamp(0.75rem, 2vw, 0.98rem)',
                letterSpacing: '0.12em',
                background: 'linear-gradient(135deg, #92400e, #d4af37, #f4d03f, #d4af37, #92400e)',
                border: '2px solid #d4af37',
                color: '#0a0500',
                boxShadow: '0 0 25px rgba(212,175,55,0.85), 0 4px 16px rgba(0,0,0,0.5)',
                cursor: 'pointer',
                animation: 'pulseGold 1.4s ease-in-out infinite',
              }}
            >
              🎁 Claim Hadiah
            </button>
          </div>
        )}

        {/* Skill Buttons */}
        {!showClaim && (
          <div
            style={{
              display: 'flex',
              gap: 'clamp(6px, 2vw, 16px)',
              justifyContent: 'center',
              marginBottom: 6,
            }}
          >
            <ActionBtn
              label="Serangan Biasa"
              desc="100% ATK"
              icon="⚔"
              color="#d4af37"
              highlighted={isHighlighted('attack')}
              disabled={!isHighlighted('attack')}
              onClick={handleNormalAttack}
              arrowText="TEKAN!"
            />
            <ActionBtn
              label="Tekad Baja"
              desc="MP Pulih + Shield"
              icon="💙"
              color="#38bdf8"
              highlighted={isHighlighted('skill')}
              disabled={!isHighlighted('skill')}
              onClick={handleTekadBaja}
              arrowText="TEKAN!"
            />
            <ActionBtn
              label="Melangkah Maju"
              desc="999,999 DMG"
              icon="⚡"
              color="#fde047"
              highlighted={isHighlighted('ultimate')}
              disabled={!isHighlighted('ultimate')}
              onClick={handleMelangkahMaju}
              arrowText="ULTIMATE!"
              isUltimate
            />
          </div>
        )}

        {/* System hint */}
        {!showClaim && (
          <div
            style={{
              textAlign: 'center',
              fontSize: '0.52rem',
              color: '#3a2a10',
              letterSpacing: '0.15em',
              fontFamily: "'Cinzel', serif",
            }}
          >
            {phase === 'WAIT_ATTACK' && '[ SISTEM TUTORIAL: Tekan tombol yang bersinar! ]'}
            {phase === 'WAIT_SKILL' && '[ SISTEM TUTORIAL: Gunakan skill yang ditunjuk! ]'}
            {phase === 'WAIT_ULTIMATE' && '[ SISTEM TUTORIAL: Saatnya melancarkan Ultimate! ]'}
            {phase === 'ANIMATING' && '[ Menunggu giliran... ]'}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Action Button ─────────────────────────────────────────────────────────────
interface ActionBtnProps {
  label: string;
  desc: string;
  icon: string;
  color: string;
  highlighted: boolean;
  disabled: boolean;
  onClick: () => void;
  arrowText?: string;
  isUltimate?: boolean;
}

function hexToRgb(hex: string): string {
  return `${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)}`;
}

function ActionBtn({
  label, desc, icon, color, highlighted, disabled, onClick, arrowText, isUltimate,
}: ActionBtnProps) {
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Guide arrow */}
      {highlighted && (
        <div
          style={{
            position: 'absolute',
            top: -34,
            left: '50%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            animation: 'bounceDown 0.6s ease-in-out infinite',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              color: '#f4d03f',
              fontSize: '0.5rem',
              letterSpacing: '0.1em',
              textShadow: '0 0 8px #d4af37',
              whiteSpace: 'nowrap',
              marginBottom: 1,
              fontFamily: "'Cinzel', serif",
            }}
          >
            {arrowText}
          </span>
          <span style={{ color: '#f4d03f', fontSize: '1rem', textShadow: '0 0 10px #d4af37', lineHeight: 1 }}>▼</span>
        </div>
      )}

      <button
        onClick={!disabled ? onClick : undefined}
        style={{
          fontFamily: "'Cinzel', serif",
          padding: 'clamp(6px, 1.2vw, 11px) clamp(8px, 1.8vw, 16px)',
          fontSize: 'clamp(0.52rem, 1.3vw, 0.7rem)',
          letterSpacing: '0.04em',
          cursor: disabled ? 'not-allowed' : 'pointer',
          position: 'relative',
          border: `1px solid ${disabled ? '#222' : color}`,
          background: disabled
            ? 'rgba(15,15,15,0.7)'
            : highlighted
            ? `rgba(${hexToRgb(color)}, 0.18)`
            : `rgba(${hexToRgb(color)}, 0.07)`,
          color: disabled ? '#333' : highlighted ? color : `${color}88`,
          boxShadow: highlighted
            ? `0 0 14px 4px ${color}99, 0 0 28px ${color}44`
            : 'none',
          transition: 'all 0.2s ease',
          animation: highlighted ? 'pulseGold 1.2s ease-in-out infinite' : 'none',
          minWidth: 'clamp(78px, 20vw, 120px)',
          textAlign: 'center',
        }}
      >
        {/* ULT badge */}
        {isUltimate && !disabled && (
          <div
            style={{
              position: 'absolute',
              top: -1,
              right: -1,
              fontSize: '0.42rem',
              background: color,
              color: '#000',
              padding: '1px 4px',
              letterSpacing: '0.1em',
              fontFamily: "'Cinzel', serif",
            }}
          >
            ULT
          </div>
        )}
        <div style={{ fontSize: '1rem', marginBottom: 2 }}>{icon}</div>
        <div style={{ fontWeight: 600, marginBottom: 1, whiteSpace: 'nowrap' }}>{label}</div>
        <div style={{ fontSize: '0.48rem', opacity: 0.65 }}>{desc}</div>
      </button>
    </div>
  );
}
