import React, { useState } from 'react';
import WhereDoesTheTimeGo from './components/WhereDoesTheTimeGo';
import HowDoesTheSongGo from './components/HowDoesTheSongGo';
import ThemeToggle from './components/ThemeToggle';
import { CassetteIcon } from './components/Icons';

type GameMode = 'home' | 'time' | 'song';

const App: React.FC = () => {
  const [view, setView] = useState<GameMode>('home');

  if (view === 'time') {
    return <WhereDoesTheTimeGo onBack={() => setView('home')} />;
  }
  if (view === 'song') {
    return <HowDoesTheSongGo onBack={() => setView('home')} />;
  }
  return <Home onPick={setView} />;
};

interface HomeProps {
  onPick: (mode: GameMode) => void;
}

const Home: React.FC<HomeProps> = ({ onPick }) => (
  <div className="min-h-screen bg-bg text-fg flex flex-col font-mono">
    {/* Top bar */}
    <header className="border-b border-border px-4 py-3 flex justify-between items-center shrink-0">
      <span className="text-xs font-bold tracking-[0.25em]">DEADGUESS</span>
      <ThemeToggle />
    </header>

    {/* Hero + game list */}
    <main className="flex-1 flex flex-col items-center px-4 py-10 md:py-16 max-w-md mx-auto w-full">
      <div className="flex flex-col items-center gap-5 mb-10 md:mb-14">
        <CassetteIcon className="w-24 h-[3.84rem] md:w-32 md:h-[5.12rem] text-fg" />
        <div className="flex flex-col items-center gap-3">
          <h1 className="text-3xl md:text-4xl font-bold tracking-[0.18em] leading-none">
            DEADGUESS
          </h1>
          <div className="h-px w-32 bg-border" aria-hidden />
          <p className="text-[10px] md:text-[11px] text-muted-2 tracking-[0.25em] uppercase">
            Grateful Dead Archive Game
          </p>
        </div>
      </div>

      <div className="w-full flex flex-col gap-5">

        {/* Primary game — full card */}
        <button
          onClick={() => onPick('time')}
          className="w-full border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors text-left group"
        >
          <div className="border-b border-border px-4 py-3 flex items-center justify-between">
            <span className="text-[10px] text-muted-2 group-hover:text-bg/60 group-active:text-bg/60 tracking-[0.3em] uppercase transition-colors">Guess the Year · 5 Rounds</span>
            <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80">▸</span>
          </div>
          <div className="px-4 py-5 flex flex-col gap-3">
            <div className="text-base md:text-lg font-bold tracking-wide leading-snug">WHERE DOES THE TIME GO?</div>
            <p className="text-sm text-muted group-hover:text-bg/70 group-active:text-bg/70 transition-colors leading-relaxed">
              Listen to a real Grateful Dead concert recording pulled from the Archive.org tape vault. Slide the dial to guess what year the show was played. The closer you are, the more points you score. Five rounds — how well do you know the Dead?
            </p>
          </div>
        </button>

        <div className="flex items-center gap-3 text-[9px] text-muted-2 tracking-[0.3em] uppercase select-none" aria-hidden>
          <div className="h-px flex-1 bg-border" />
          <span>also try</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Secondary game — compact */}
        <button
          onClick={() => onPick('song')}
          className="w-full border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors text-left flex items-center gap-4 px-4 py-4 group"
        >
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold tracking-wide">HOW DOES THE SONG GO?</div>
            <div className="mt-1 text-[11px] text-muted group-hover:text-bg/70 group-active:text-bg/70 transition-colors">
              Hear the tuning. Name the song that follows. Build a streak.
            </div>
          </div>
          <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80 shrink-0">▸</span>
        </button>

      </div>
    </main>

    <footer className="border-t border-border px-4 py-4 text-[10px] text-muted-2 text-center tracking-[0.15em] uppercase shrink-0 leading-relaxed">
      A game by Tom Wright-Piersanti. Powered by the countless Deadheads who taped and archived shows over the decades. Audio via Archive.org.
    </footer>
  </div>
);

export default App;
