import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import AudioPlayer from './AudioPlayer';
import YearSelector from './YearSelector';
import GameShell from './GameShell';
import { fetchRandomTrack } from '../services/archiveService';
import { GameState } from '../types';

interface Props {
  onBack: () => void;
}

const MAX_ROUNDS = 5;

const calculateScore = (guess: number, actual: number): number => {
  const diff = Math.abs(guess - actual);
  if (diff === 0) return 1000;
  if (diff <= 1) return 750;
  if (diff <= 2) return 500;
  if (diff <= 5) return 250;
  if (diff <= 10) return 50;
  return 0;
};

interface HeaderStatProps {
  label: string;
  value: string | number;
  active?: boolean;
}

const HeaderStat: React.FC<HeaderStatProps> = ({ label, value, active }) => (
  <div className="flex flex-col items-center leading-none">
    <span className="text-[8px] text-muted-2 tracking-[0.25em] uppercase mb-1">{label}</span>
    <span className={`text-xs font-bold tracking-wider ${active ? 'text-fg' : ''}`}>{value}</span>
  </div>
);

const WhereDoesTheTimeGo: React.FC<Props> = ({ onBack }) => {
  const [gameState, setGameState] = useState<GameState>({
    currentSong: null,
    status: 'loading',
    score: 0,
    streak: 0,
    round: 1,
    history: []
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number>(1980);
  const [lastRoundPoints, setLastRoundPoints] = useState<number>(0);
  const [animatedScore, setAnimatedScore] = useState(0);

  // Start loading the first track immediately on mount
  useEffect(() => { loadNextTrack(); }, []);

  useEffect(() => {
    if (gameState.score === 0 && gameState.round === 1) {
      setAnimatedScore(0);
      return;
    }
    if (animatedScore !== gameState.score) {
      const startValue = animatedScore;
      const endValue = gameState.score;
      const delay = 800;
      const duration = 600;

      const timer = setTimeout(() => {
        let startTimestamp: number | null = null;
        const step = (timestamp: number) => {
          if (!startTimestamp) startTimestamp = timestamp;
          const progress = Math.min((timestamp - startTimestamp) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(startValue + (endValue - startValue) * ease);
          setAnimatedScore(current);
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setAnimatedScore(endValue);
          }
        };
        requestAnimationFrame(step);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [gameState.score]);

  const startNewGame = useCallback(() => {
    setGameState({
      currentSong: null,
      status: 'loading',
      score: 0,
      streak: 0,
      round: 1,
      history: []
    });
    setLastRoundPoints(0);
    loadNextTrack();
  }, []);

  const nextRound = useCallback(() => {
    if (gameState.round >= MAX_ROUNDS) {
      setGameState(prev => ({ ...prev, status: 'summary' }));
    } else {
      setGameState(prev => ({
        ...prev,
        status: 'loading',
        round: prev.round + 1,
        currentSong: null
      }));
      setLastRoundPoints(0);
      loadNextTrack();
    }
  }, [gameState.round]);

  // Tracks the latest load request; stale responses (StrictMode double-mount,
  // rapid clicks) check this and discard themselves.
  const loadSeq = useRef(0);

  const loadNextTrack = async () => {
    const seq = ++loadSeq.current;
    setIsPlaying(false);
    setSelectedYear(1980);
    try {
      const song = await fetchRandomTrack();
      if (seq !== loadSeq.current) return;
      setGameState(prev => ({
        ...prev,
        currentSong: song,
        status: 'playing'
      }));
    } catch (error) {
      if (seq !== loadSeq.current) return;
      console.error(error);
      setGameState(prev => ({ ...prev, status: 'error' }));
    }
  };

  const handleSubmitGuess = async () => {
    if (!gameState.currentSong) return;
    const points = calculateScore(selectedYear, gameState.currentSong.year);
    const isCorrect = points === 1000;
    setLastRoundPoints(points);

    setGameState(prev => ({
      ...prev,
      status: 'revealed',
      score: prev.score + points,
      streak: isCorrect ? prev.streak + 1 : 0,
      history: [...prev.history, {
        song: prev.currentSong!,
        userGuess: selectedYear,
        correct: isCorrect,
        pointsEarned: points
      }]
    }));
  };

  const handleTogglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const headerStats = (
    <div className="flex items-center gap-3">
      <HeaderStat label="RND" value={`${Math.min(gameState.round, MAX_ROUNDS)}/${MAX_ROUNDS}`} />
      <div className="h-5 w-px bg-border" aria-hidden />
      <HeaderStat label="STK" value={gameState.streak} active={gameState.streak > 0} />
      <div className="h-5 w-px bg-border" aria-hidden />
      <HeaderStat label="SCR" value={animatedScore} active={animatedScore > 0} />
    </div>
  );

  return (
    <GameShell onBack={onBack} headerStats={headerStats}>
        {/* --- SUMMARY VIEW --- */}
        {gameState.status === 'summary' && (
          <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto h-full overflow-hidden p-4 justify-center gap-4">
            <div className="text-center shrink-0 flex flex-col items-center gap-3">
              <span className="text-[10px] text-muted-2 uppercase tracking-[0.3em]">Setlist Complete</span>
              <div className="border border-border px-6 py-2 flex items-baseline gap-3">
                 <span className="text-3xl font-bold tracking-wider">{gameState.score}</span>
                 <span className="text-[10px] text-muted-2 tracking-[0.3em] uppercase">Pts</span>
              </div>
            </div>

            <div className="shrink min-h-0 overflow-y-auto border border-border">
              <table className="w-full text-left text-xs md:text-sm">
                <thead className="bg-bg-2 text-muted-2 uppercase text-[9px] md:text-[10px] tracking-[0.2em] sticky top-0 z-10 border-b border-border">
                  <tr>
                    <th className="p-3">Tape</th>
                    <th className="p-3 text-center">Year</th>
                    <th className="p-3 text-center">Guess</th>
                    <th className="p-3 text-right">Pts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {gameState.history.map((item, idx) => (
                    <tr key={idx} className="hover:bg-fg/5 transition-colors">
                      <td className="p-3">
                        <a href={`https://archive.org/details/${item.song.identifier}`} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-0.5 hover:opacity-80 transition-opacity">
                          <span className="font-bold text-fg truncate max-w-[140px] md:max-w-xs">{item.song.title}</span>
                          <span className="text-[10px] md:text-xs text-muted truncate max-w-[140px] md:max-w-xs">{item.song.venue}</span>
                        </a>
                      </td>
                      <td className="p-3 text-center font-mono font-bold">{item.song.year}</td>
                      <td className={`p-3 text-center font-mono font-bold ${item.correct ? 'text-emerald-500' : 'text-rose-500'}`}>{item.userGuess}</td>
                      <td className="p-3 text-right font-mono font-bold">+{item.pointsEarned}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center gap-3 pb-2 shrink-0">
              <button
                onClick={startNewGame}
                className="w-full max-w-xs border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors px-4 py-3 flex items-center justify-between group"
              >
                <span className="font-bold tracking-[0.2em] text-sm">START NEW SHOW</span>
                <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80">▸</span>
              </button>
              <button onClick={onBack} className="text-muted-2 text-[10px] hover:text-fg transition-colors tracking-[0.25em] uppercase">
                Back to menu
              </button>
            </div>
          </div>
        )}

        {/* --- LOADING --- */}
        {gameState.status === 'loading' && (
          <div className="flex-1 flex flex-col items-center justify-center gap-2">
            <span className="text-[10px] text-muted-2 tracking-[0.4em] uppercase">[ LOADING ]</span>
            <p className="animate-pulse text-fg text-sm tracking-[0.25em] uppercase">Loading Tape</p>
          </div>
        )}

        {/* --- ERROR --- */}
        {gameState.status === 'error' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-4">
            <span className="text-[10px] text-rose-500 tracking-[0.4em] uppercase">[ Error ]</span>
            <h2 className="text-base font-bold tracking-[0.2em] uppercase">Connection Lost</h2>
            <button
              onClick={loadNextTrack}
              className="border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors px-5 py-2.5 font-bold text-xs tracking-[0.2em] uppercase"
            >
              Try Again
            </button>
          </div>
        )}

        {/* --- PLAYING / REVEALED --- */}
        {(gameState.status === 'playing' || gameState.status === 'revealed') && gameState.currentSong && (
          <div className="flex-1 flex flex-col justify-center gap-6 md:gap-10 min-h-0">
            <div className="flex flex-col items-center shrink-0">
               <AudioPlayer src={gameState.currentSong.mp3Url} isPlaying={isPlaying} onTogglePlay={handleTogglePlay} />

               {gameState.status === 'revealed' && (
                  <div className="mt-5 md:mt-7 text-center px-2 flex flex-col items-center gap-3">
                    <div className="flex flex-col items-center gap-1">
                       <span className="text-[10px] text-muted-2 uppercase tracking-[0.3em]">Actual Year</span>
                       <h2 className="text-5xl md:text-7xl font-dead text-fg leading-none transform -rotate-2">{gameState.currentSong.year}</h2>
                    </div>
                    <div className="flex items-center gap-3 border border-border px-4 py-1.5">
                      <span className="text-sm font-bold tracking-wider">+{lastRoundPoints}</span>
                      <span className="text-[10px] text-muted-2 tracking-[0.25em] uppercase">Pts</span>
                      {lastRoundPoints === 1000 && (
                        <>
                          <span className="h-3 w-px bg-border" aria-hidden />
                          <span className="text-[10px] font-bold tracking-[0.25em] uppercase">Perfect</span>
                        </>
                      )}
                    </div>
                    <div className="flex flex-col items-center gap-1 mt-1">
                      <div className="text-sm md:text-base font-bold tracking-wide max-w-md">{gameState.currentSong.title}</div>
                      <a href={`https://archive.org/details/${gameState.currentSong.identifier}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[10px] md:text-xs text-muted-2 hover:text-fg transition-colors uppercase tracking-wider">
                        <span>{gameState.currentSong.venue} · {gameState.currentSong.date}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
               )}
            </div>

            <div className="flex flex-col items-center shrink-0 w-full space-y-4 md:space-y-6">
              {gameState.status === 'playing' && (
                <div className="text-center text-muted-2 text-[10px] uppercase tracking-[0.3em]">Tune the dial</div>
              )}
              <YearSelector
                onSelect={setSelectedYear}
                selectedYear={selectedYear}
                disabled={gameState.status === 'revealed'}
                correctYear={gameState.status === 'revealed' ? gameState.currentSong.year : undefined}
              />
              <div className="flex justify-center pb-2 w-full max-w-xs">
                {gameState.status === 'playing' ? (
                  <button
                    onClick={handleSubmitGuess}
                    className="w-full border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors px-4 py-3 flex items-center justify-between group"
                  >
                    <span className="font-bold tracking-[0.2em] text-sm">SUBMIT GUESS</span>
                    <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80">▸</span>
                  </button>
                ) : (
                  <button
                    onClick={nextRound}
                    className="w-full border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors px-4 py-3 flex items-center justify-between group"
                  >
                    <span className="font-bold tracking-[0.2em] text-sm">{gameState.round >= MAX_ROUNDS ? "Final Score" : "Next Tape"}</span>
                    <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80">▸</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
    </GameShell>
  );
};

export default WhereDoesTheTimeGo;
