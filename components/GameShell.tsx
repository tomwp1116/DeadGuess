import React from 'react';
import { Home } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface Props {
  onBack: () => void;
  headerStats?: React.ReactNode;
  mainClassName?: string;
  children: React.ReactNode;
}

const GameShell: React.FC<Props> = ({
  onBack,
  headerStats,
  mainClassName = 'max-w-5xl mx-auto w-full p-2',
  children,
}) => (
  <div className="flex flex-col h-full relative">
    <header className="relative z-10 px-4 py-3 flex justify-between items-center bg-bg border-b border-border shrink-0">
      <button
        onClick={onBack}
        className="flex items-center gap-2 transition-colors text-muted hover:text-fg"
      >
        <Home className="w-4 h-4" />
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.25em]">DEADGUESS</span>
      </button>
      <div className="flex items-center gap-3">
        {headerStats}
        <ThemeToggle />
      </div>
    </header>

    <main className={`relative z-10 flex-1 flex flex-col overflow-hidden ${mainClassName}`}>
      {children}
    </main>
  </div>
);

export default GameShell;
