import React from 'react';

interface YearSelectorProps {
  onSelect: (year: number) => void;
  selectedYear: number;
  disabled: boolean;
  correctYear?: number;
}

const MIN_YEAR = 1965;
const MAX_YEAR = 1995;

const YearSelector: React.FC<YearSelectorProps> = ({
  onSelect,
  selectedYear,
  disabled,
  correctYear
}) => {
  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSelect(parseInt(e.target.value, 10));
  };

  const getPercent = (year: number) => ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;

  const ticks = [1970, 1975, 1980, 1985, 1990];
  const isCorrect = disabled && correctYear === selectedYear;
  const isWrong = disabled && correctYear !== selectedYear;

  return (
    <div className="w-full max-w-3xl mx-auto px-8 md:px-12 flex flex-col items-center">

      {/* Large Year Display */}
      <div className="relative mb-2 md:mb-4 select-none flex flex-col items-center">
        {disabled && (
          <span className="text-[10px] text-muted-2 uppercase tracking-[0.3em]">Your Guess</span>
        )}
        <div className={`
          font-dead tracking-widest transition-colors duration-300 leading-none
          ${disabled ? 'text-5xl md:text-7xl' : 'text-7xl md:text-8xl lg:text-9xl'}
          ${isCorrect ? 'text-emerald-500' : isWrong ? 'text-rose-500 opacity-70' : 'text-fg'}
        `}>
          {selectedYear}
        </div>
      </div>

      {/* Slider Container */}
      <div className="relative w-full h-12 md:h-14 select-none group">
        {/* Base Track */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2"></div>

        {/* Filled Track (Progress) */}
        {!disabled && (
          <div
            className="absolute top-1/2 left-0 h-px bg-fg -translate-y-1/2 pointer-events-none"
            style={{ width: `${getPercent(selectedYear)}%` }}
          />
        )}

        {/* Ticks (mark + label go BELOW the line) */}
        {ticks.map(year => (
          <div
            key={year}
            className={`
              absolute top-1/2 flex-col items-center pointer-events-none
              ${(year === 1975 || year === 1985) ? 'hidden sm:flex' : 'flex'}
            `}
            style={{ left: `${getPercent(year)}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-px bg-muted-2" style={{ height: year % 10 === 0 ? '8px' : '4px' }}></div>
            <span className="mt-2 font-mono text-[10px] md:text-xs font-bold text-muted-2 tracking-wider">
              {year}
            </span>
          </div>
        ))}

        {/* Correct Answer Marker */}
        {disabled && correctYear && (
           <div
             className="absolute top-1/2 -translate-y-1/2 w-px h-6 bg-emerald-500 z-10"
             style={{ left: `${getPercent(correctYear)}%`, transform: 'translate(-50%, -50%)' }}
           />
        )}

        {/* Invisible Input Range */}
        <input
          type="range"
          min={MIN_YEAR}
          max={MAX_YEAR}
          step={1}
          value={selectedYear}
          onChange={handleRangeChange}
          disabled={disabled}
          aria-label="Guess the year"
          className={`
            absolute top-1/2 left-0 w-full h-10 -translate-y-1/2 opacity-0 z-30 cursor-pointer
            ${disabled ? 'cursor-default' : ''}
          `}
        />

        {/* Custom Thumb (small square, sits on the line) */}
        <div
          className={`
            absolute top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 z-20 pointer-events-none transition-transform duration-100 ease-out
            ${isCorrect
              ? 'bg-emerald-500 scale-110'
              : isWrong
                ? 'bg-rose-500 scale-90 opacity-80'
                : 'bg-fg group-hover:scale-110 group-active:scale-95'}
          `}
          style={{
            left: `${getPercent(selectedYear)}%`,
            transform: 'translate(-50%, -50%)'
          }}
        />
      </div>

      {disabled && (
        <div className="mt-2 text-muted-2 text-[10px] font-mono uppercase tracking-[0.3em]">
          {isCorrect ? 'Synchronized' : 'Anomaly Detected'}
        </div>
      )}
    </div>
  );
};

export default YearSelector;
