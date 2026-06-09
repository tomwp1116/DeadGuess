import React, { useState, useEffect, useRef, useCallback } from 'react';
import AudioPlayer from './AudioPlayer';
import GameShell from './GameShell';
import { fetchTuningChallenge } from '../services/archiveService';
import { TuningChallenge } from '../types';
import { GD_SONGS } from '../constants';
import { shuffle } from '../utils';

interface Props {
  onBack: () => void;
}

const normalizeForMatch = (s: string): string => {
  let n = s.toLowerCase();
  n = n.replace(/[‘’‛]/g, "'"); // smart apostrophes → straight (iOS keyboards)
  n = n.replace(/in'/g, 'ing');                // truckin' → trucking
  n = n.replace(/['"“”]/g, '');      // drop remaining quotes
  n = n.replace(/[>!?,.;:()\[\]\/\-]/g, ' ');
  n = n.replace(/\s+/g, ' ').trim();
  n = n.replace(/\bst\b/g, 'saint');
  n = n.replace(/^(the|a|an)\s+/, '');
  return n;
};

// Bidirectional fuzzy match: exact normalized equality, or one title containing
// the other (min 3 chars on the shorter side). Used both to judge guesses and
// to screen hint decoys, so no decoy can also be a winning answer.
const fuzzyMatch = (a: string, b: string): boolean => {
  const na = normalizeForMatch(a);
  const nb = normalizeForMatch(b);
  if (na.length < 2 || nb.length < 2) return false;
  if (na === nb) return true;
  const [shorter, longer] = na.length <= nb.length ? [na, nb] : [nb, na];
  return shorter.length >= 3 && longer.includes(shorter);
};

// Build 5 choices: the correct answer + 4 random decoys, shuffled.
const buildHintChoices = (correctTitle: string): string[] => {
  const decoys = GD_SONGS.filter(s => !fuzzyMatch(s, correctTitle));
  return shuffle([correctTitle, ...shuffle(decoys).slice(0, 4)]);
};

const HowDoesTheSongGo: React.FC<Props> = ({ onBack }) => {
  const [status, setStatus] = useState<'loading' | 'playing' | 'revealed' | 'error'>('loading');
  const [challenge, setChallenge] = useState<TuningChallenge | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guess, setGuess] = useState('');
  const [streak, setStreak] = useState(0);
  const [lastStreak, setLastStreak] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);
  const [hintMode, setHintMode] = useState(false);
  const [hintChoices, setHintChoices] = useState<string[]>([]);

  // Tracks the latest load request; stale responses (StrictMode double-mount,
  // rapid Skip clicks) check this and discard themselves.
  const loadSeq = useRef(0);

  // Start loading immediately on mount
  useEffect(() => { loadNewChallenge(); }, []);

  const loadNewChallenge = async () => {
    const seq = ++loadSeq.current;
    setIsPlaying(false);
    setStatus('loading');
    setGuess('');
    setHintMode(false);
    setHintChoices([]);
    try {
      const data = await fetchTuningChallenge();
      if (seq !== loadSeq.current) return;
      setChallenge(data);
      setStatus('playing');
    } catch (err) {
      if (seq !== loadSeq.current) return;
      console.error(err);
      setStatus('error');
    }
  };

  // Shared evaluation logic used by both free-text and hint-mode paths.
  const evaluateGuess = (guessText: string) => {
    if (!challenge) return;

    const isMatch = fuzzyMatch(guessText, challenge.correctSongTitle);
    setIsCorrect(isMatch);
    if (isMatch) {
      setStreak(s => s + 1);
    } else {
      setLastStreak(streak);
      setStreak(0);
    }
    setStatus('revealed');
    setIsPlaying(false);
  };

  const handleSubmit = () => evaluateGuess(guess);

  const handleHintActivate = () => {
    if (!challenge) return;
    setHintMode(true);
    setHintChoices(buildHintChoices(challenge.correctSongTitle));
  };

  const handleHintSelect = (song: string) => {
    setGuess(song);
    evaluateGuess(song);
  };

  const handleTogglePlay = useCallback(() => setIsPlaying(p => !p), []);

  const headerStats = (
    <div className="flex flex-col items-center leading-none">
      <span className="text-[8px] text-muted-2 tracking-[0.25em] uppercase mb-1">STK</span>
      <span className={`text-xs font-bold tracking-wider ${streak > 0 ? 'text-fg' : ''}`}>{streak}</span>
    </div>
  );

  return (
    <GameShell
      onBack={onBack}
      headerStats={headerStats}
      mainClassName="max-w-2xl mx-auto w-full p-4 items-center justify-center"
    >
        {/* --- LOADING --- */}
        {status === 'loading' && (
          <div className="flex-1 flex flex-col items-center justify-center gap-2">
            <span className="text-[10px] text-muted-2 tracking-[0.4em] uppercase">[ LOADING ]</span>
            <p className="animate-pulse text-fg text-sm tracking-[0.25em] uppercase">Finding Tuning</p>
          </div>
        )}

        {/* --- ERROR --- */}
        {status === 'error' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-4">
            <span className="text-[10px] text-rose-500 tracking-[0.4em] uppercase">[ Error ]</span>
            <h2 className="text-base font-bold tracking-[0.2em] uppercase">Lost Connection</h2>
            <p className="text-muted text-xs max-w-xs">Could not find a tuning track. The Archive might be slow.</p>
            <button
              onClick={loadNewChallenge}
              className="border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors px-5 py-2.5 font-bold text-xs tracking-[0.2em] uppercase"
            >
              Try Again
            </button>
          </div>
        )}

        {/* --- GAMEPLAY --- */}
        {(status === 'playing' || status === 'revealed') && challenge && (
          <div className="w-full flex flex-col items-center gap-8">

            {/* Audio Section */}
            <div className="w-full">
              <AudioPlayer
                src={challenge.audioUrl}
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                skipIntro={false}
              />
              <div className="text-center mt-4 text-[10px] text-muted-2 uppercase tracking-[0.3em]">
                {challenge.year} · {challenge.venue}
              </div>
            </div>

            {/* Input Section */}
            {status === 'playing' ? (
              <div className="w-full max-w-md flex flex-col gap-3">

                {!hintMode ? (
                  <>
                    {/* Free-text input */}
                    <input
                      type="text"
                      list="dead-songs"
                      value={guess}
                      onChange={(e) => setGuess(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && guess.length >= 2 && handleSubmit()}
                      placeholder="type song name..."
                      autoComplete="off"
                      className="w-full bg-bg border border-border focus:border-fg py-3 px-4 text-fg placeholder-muted-2 focus:outline-none transition-colors text-center text-base font-bold tracking-wider"
                    />
                    <datalist id="dead-songs">
                      {guess.length >= 1 && GD_SONGS.map(song => (
                        <option key={song} value={song} />
                      ))}
                    </datalist>

                    {/* Hint button */}
                    <button
                      onClick={handleHintActivate}
                      className="w-full border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors px-4 py-2.5 flex items-center justify-between group"
                    >
                      <span className="font-bold tracking-[0.2em] text-xs">I NEED A MIRACLE! <span className="font-normal text-muted-2 group-hover:text-bg/60 group-active:text-bg/60">(Hint)</span></span>
                      <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80 text-xs">✦</span>
                    </button>

                    {/* Skip / Guess */}
                    <button
                      onClick={guess.length === 0 ? loadNewChallenge : handleSubmit}
                      disabled={guess.length > 0 && guess.length < 2}
                      className="w-full border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-bg disabled:hover:text-fg transition-colors px-4 py-3 flex items-center justify-between group"
                    >
                      <span className="font-bold tracking-[0.2em] text-sm">
                        {guess.length === 0 ? 'SKIP (BAD TAPE)' : 'GUESS'}
                      </span>
                      <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80">▸</span>
                    </button>
                  </>
                ) : (
                  <>
                    {/* Hint mode: 5 multiple-choice options */}
                    <div className="text-[10px] text-muted-2 uppercase tracking-[0.3em] text-center">
                      Which song comes next?
                    </div>
                    <div className="w-full flex flex-col border border-border divide-y divide-border">
                      {hintChoices.map((song) => (
                        <button
                          key={song}
                          onClick={() => handleHintSelect(song)}
                          className="w-full bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors px-4 py-3 text-left flex items-center justify-between group"
                        >
                          <span className="font-bold tracking-wide text-sm">{song}</span>
                          <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80 shrink-0">▸</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}

              </div>
            ) : (
              /* --- RESULT --- */
              <div className="w-full max-w-md text-center flex flex-col items-center gap-5">
                <div className="flex flex-col items-center gap-3">
                  {isCorrect ? (
                    <>
                      <span className="text-[10px] text-emerald-500 tracking-[0.4em] uppercase">[ Correct ]</span>
                      <p className="text-muted text-xs uppercase tracking-[0.2em]">It was indeed</p>
                      <p className="text-fg font-bold text-base tracking-wide">{challenge.correctSongTitle}</p>
                    </>
                  ) : (
                    <>
                      <span className="text-[10px] text-rose-500 tracking-[0.4em] uppercase">[ Streak Broken ]</span>
                      <p className="text-muted text-xs uppercase tracking-[0.2em]">The song was</p>
                      <p className="text-fg font-bold text-base tracking-wide">{challenge.correctSongTitle}</p>
                      {lastStreak > 1 && (
                        <div className="mt-2 border border-border px-5 py-3 flex items-baseline gap-3">
                          <span className="text-2xl font-bold tracking-wider">{lastStreak}</span>
                          <span className="text-[10px] text-muted-2 tracking-[0.3em] uppercase">final streak</span>
                        </div>
                      )}
                    </>
                  )}
                </div>

                <button
                  onClick={loadNewChallenge}
                  className="w-full border border-border bg-bg hover:bg-fg hover:text-bg active:bg-fg active:text-bg transition-colors px-4 py-4 flex items-center justify-between group"
                >
                  <span className="font-bold tracking-[0.2em] text-sm">{isCorrect ? 'KEEP IT GOING' : 'TRY AGAIN'}</span>
                  <span aria-hidden className="text-muted-2 group-hover:text-bg/80 group-active:text-bg/80">▸</span>
                </button>
              </div>
            )}
          </div>
        )}
    </GameShell>
  );
};

export default HowDoesTheSongGo;
