import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface AudioPlayerProps {
  src: string;
  isPlaying: boolean;
  onTogglePlay: () => void;
  disabled?: boolean;
  skipIntro?: boolean;
}

// Faded fabric palette — sun-bleached cotton, not saturated rainbow.
// Used for the tie-dye glow that only shows while audio is playing.
const FADED_COLORS = [
  '#B94747', // faded red
  '#5868A0', // dusty indigo
  '#7A9166', // sage
  '#C8A437', // mustard
  '#8B6B9E', // faded purple
  '#B07380', // dusty rose
  '#C8714D', // burnt orange
  '#6B9CA8', // faded cyan
];

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  src,
  isPlaying,
  onTogglePlay,
  disabled,
  skipIntro = true,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const isSeeking = useRef(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [gradientBg, setGradientBg] = useState<string>('');

  // Pick three random faded colors when the source changes.
  useEffect(() => {
    const shuffled = [...FADED_COLORS].sort(() => 0.5 - Math.random());
    const [c1, c2, c3] = shuffled;
    setGradientBg(`conic-gradient(from 0deg, ${c1}, ${c2}, ${c3}, ${c1})`);
  }, [src]);

  useEffect(() => {
    if (audioRef.current) {
      setReady(false);
      setError(false);
      setProgress(0);
      audioRef.current.load();
    }
  }, [src]);

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying && ready && !error) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.error('Auto-play prevented or failed:', err);
          onTogglePlay();
        });
      }
    } else if (!isPlaying) {
      audioRef.current.pause();
    }
  }, [isPlaying, ready, error, onTogglePlay]);

  const handleCanPlay = () => {
    if (error) return;
    setReady(true);
    if (skipIntro && audioRef.current && audioRef.current.currentTime === 0) {
      const duration = audioRef.current.duration;
      if (duration > 60) {
        audioRef.current.currentTime = 15;
      } else if (duration > 30) {
        audioRef.current.currentTime = 5;
      }
    }
  };

  const handleError = () => {
    setError(true);
    setReady(false);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current && !isSeeking.current) {
      const duration = audioRef.current.duration || 1;
      setProgress((audioRef.current.currentTime / duration) * 100);
    }
  };

  // --- Scrubbing ---
  // Convert a pointer event's screen position to a 0–1 fraction around the ring.
  // The SVG is rendered with -rotate-90 so 0% starts at 12 o'clock.
  // We compensate by adding π/2 to the raw atan2 angle (which starts at 3 o'clock).
  const getProgressFraction = (clientX: number, clientY: number): number => {
    if (!svgRef.current) return 0;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = clientX - rect.left - rect.width / 2;
    const relY = clientY - rect.top - rect.height / 2;
    const angle = Math.atan2(relY, relX) + Math.PI / 2;
    return ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (2 * Math.PI);
  };

  const seekTo = (fraction: number) => {
    if (!audioRef.current || !audioRef.current.duration) return;
    audioRef.current.currentTime = fraction * audioRef.current.duration;
    setProgress(fraction * 100);
  };

  const handleRingPointerDown = (e: React.PointerEvent<SVGCircleElement>) => {
    if (!ready || error || disabled) return;
    e.preventDefault();
    e.stopPropagation(); // don't bubble to play/pause button
    isSeeking.current = true;
    (e.target as SVGCircleElement).setPointerCapture(e.pointerId);
    seekTo(getProgressFraction(e.clientX, e.clientY));
  };

  const handleRingPointerMove = (e: React.PointerEvent<SVGCircleElement>) => {
    if (!isSeeking.current) return;
    e.preventDefault();
    seekTo(getProgressFraction(e.clientX, e.clientY));
  };

  const handleRingPointerUp = () => {
    isSeeking.current = false;
  };

  // --- Geometry ---
  const RING_CIRCUMFERENCE = 308; // 2 * π * 49
  const progressDash = (progress * RING_CIRCUMFERENCE) / 100;

  // Dot position in SVG local coordinates.
  // At progress=0 the SVG angle=0 → right side in SVG coords → top on screen (after -rotate-90). ✓
  const dotAngle = (progress / 100) * 2 * Math.PI;
  const dotX = 50 + 49 * Math.cos(dotAngle);
  const dotY = 50 + 49 * Math.sin(dotAngle);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto mt-2 mb-2 md:mt-4 md:mb-3">
      <audio
        ref={audioRef}
        src={src}
        onCanPlay={handleCanPlay}
        onError={handleError}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => onTogglePlay()}
        preload="auto"
        playsInline
      />

      <div className="relative w-40 h-40 md:w-44 md:h-44 flex items-center justify-center">
        {/* Tie-dye glow — always in DOM so opacity transition works */}
        <div
          className={`absolute inset-[-6px] rounded-full blur-xl z-0 transition-opacity duration-1000 ${isPlaying ? 'opacity-30' : 'opacity-0'}`}
          style={{
            background: gradientBg || 'transparent',
            animation: 'dial-spin 60s linear infinite',
          }}
        />

        {/* Ring: base track + progress arc + scrub dot + hit area */}
        <svg
          ref={svgRef}
          className="absolute inset-0 w-full h-full -rotate-90 z-10 overflow-visible"
          viewBox="0 0 100 100"
        >
          {/* Base track */}
          <circle
            cx="50" cy="50" r="49"
            fill="none"
            className="stroke-border"
            strokeWidth="1.5"
            style={{ pointerEvents: 'none' }}
          />

          {ready && !error && (
            <>
              {/* Progress arc */}
              <circle
                cx="50" cy="50" r="49"
                fill="none"
                className="stroke-fg"
                strokeWidth="2"
                strokeDasharray={`${progressDash} ${RING_CIRCUMFERENCE}`}
                strokeLinecap="butt"
                style={{
                  transition: isSeeking.current ? 'none' : 'stroke-dasharray 200ms linear',
                  pointerEvents: 'none',
                }}
              />

              {/* Scrub handle dot — signals the ring is interactive */}
              <circle
                cx={dotX}
                cy={dotY}
                r="4"
                className="fill-fg"
                style={{ pointerEvents: 'none' }}
              />

              {/* Wide transparent hit ring — the actual drag target.
                  touch-action: none stops the page from scrolling while
                  a finger drags around the ring on mobile. */}
              <circle
                cx="50" cy="50" r="49"
                fill="none"
                stroke="transparent"
                strokeWidth="16"
                style={{ cursor: 'grab', touchAction: 'none' }}
                onPointerDown={handleRingPointerDown}
                onPointerMove={handleRingPointerMove}
                onPointerUp={handleRingPointerUp}
                onPointerCancel={handleRingPointerUp}
              />
            </>
          )}
        </svg>

        {/* Play/pause button — covers center only, leaving ring area free for scrubbing */}
        <button
          onClick={onTogglePlay}
          disabled={!ready || disabled || error}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className={`
            relative z-20 flex items-center justify-center rounded-full w-24 h-24 md:w-28 md:h-28
            ${ready && !error ? 'cursor-pointer hover:bg-fg/5 active:bg-fg/10 transition-colors' : ''}
            ${!ready && !error ? 'cursor-wait' : ''}
            ${error ? 'cursor-not-allowed' : ''}
          `}
        >
          {error ? (
            <span className="text-[9px] tracking-[0.3em] uppercase text-rose-500 font-bold">Error</span>
          ) : !ready ? (
            <span className="text-[9px] tracking-[0.3em] uppercase text-muted-2 animate-pulse font-bold">Loading</span>
          ) : isPlaying ? (
            <Pause className="w-9 h-9 md:w-11 md:h-11 fill-current" strokeWidth={1.5} />
          ) : (
            <Play className="w-9 h-9 md:w-11 md:h-11 fill-current ml-1" strokeWidth={1.5} />
          )}
        </button>
      </div>

      <div className="mt-4 text-[10px] tracking-[0.3em] uppercase">
        {error ? (
          <span className="text-rose-500 font-bold">Audio Unavailable</span>
        ) : ready ? (
          <span className="text-muted-2">Audio Ready</span>
        ) : (
          <span className="text-muted-2 animate-pulse">Loading Tape</span>
        )}
      </div>

    </div>
  );
};

export default AudioPlayer;
