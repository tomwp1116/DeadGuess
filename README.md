# DeadGuess

A mobile-first web game for Deadheads. Listen to a snippet from a real Grateful Dead show pulled live from [Archive.org](https://archive.org/details/GratefulDead), and guess when it was recorded — or what song the band is about to play.

## Game modes

**Where Does The Time Go?** — The main game. You hear a soundboard snippet from a random show between 1965 and 1995. Slide the dial to your best guess. Closer guesses score more points; nailing the year exactly is worth 1,000. Five rounds per game.

**How Does The Song Go?** *(Hardcore Mode)* — You hear the band tuning up between songs. Type the name of the song that comes next. Build a streak; one wrong answer breaks it.

## Tech stack

- Vite + React 19 + TypeScript
- Tailwind CSS (via CDN, dev-only)
- `lucide-react` for icons
- Live data from the Archive.org Metadata and Search APIs

## Run locally

**Prerequisites:** Node.js (LTS recommended)

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
.
├── App.tsx                          # Root component / view router
├── index.html                       # HTML shell, Tailwind CDN, fonts
├── index.tsx                        # React mount point
├── types.ts                         # Shared TypeScript types
├── constants.ts                     # CURATED_SHOWS fallback list, DEAD_YEARS, GD_SONGS
├── components/
│   ├── AudioPlayer.tsx              # Shared audio player UI
│   ├── YearSelector.tsx             # The "Time Tuner" slider
│   ├── WhereDoesTheTimeGo.tsx       # Main game (year guessing)
│   └── HowDoesTheSongGo.tsx         # Bonus game (song guessing)
└── services/
    └── archiveService.ts            # Archive.org API integration
```

## Notes

- Audio streams directly from Archive.org's servers. No content is mirrored or cached.
