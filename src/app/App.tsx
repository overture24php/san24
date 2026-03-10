import { useState } from 'react';
import { IntroScreen } from './components/IntroScreen';
import { BattleScreen } from './components/BattleScreen';
import { GameOverScreen } from './components/GameOverScreen';
import '../styles/fonts.css';
import '../styles/game.css';

type Screen = 'intro' | 'battle' | 'gameover';

export default function App() {
  const [screen, setScreen] = useState<Screen>('intro');

  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Cinzel', serif", background: '#050810' }}
    >
      {screen === 'intro' && <IntroScreen onFight={() => setScreen('battle')} />}
      {screen === 'battle' && <BattleScreen onComplete={() => setScreen('gameover')} />}
      {screen === 'gameover' && <GameOverScreen />}
    </div>
  );
}
