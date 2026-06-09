# DeadGuess

A mobile-first web game for Deadheads. Listen to a snippet from a real Grateful Dead show pulled live from [Archive.org](https://archive.org/details/GratefulDead), and guess when it was recorded — or what song the band is about to play.

**Play it:** https://tomwp1116.github.io/DeadGuess/

## Game modes

**Where Does The Time Go?** — The main game. You hear a soundboard snippet from a random show between 1965 and 1995. Slide the dial to your best guess. Closer guesses score more points; nailing the year exactly is worth 1,000. Five rounds per game.

**How Does The Song Go?** *(Hardcore Mode)* — You hear the band tuning up between songs. Type the name of the song that comes next. Build a streak; one wrong answer breaks it. Stuck? "I Need a Miracle!" turns the round into multiple choice.

## Tech stack

- Vite + React 19 + TypeScript
- Tailwind CSS v3 (PostCSS build)
- `lucide-react` for icons
- Live data from the Archive.org Metadata and Search APIs

## Run locally

**Prerequisites:** Node.js (LTS recommended)

```bash
npm install
npm run dev
```

Then open http://localhost:3000/DeadGuess/ — the `/DeadGuess/` base path matches the GitHub Pages URL.

## Deploying

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

## Project structure

```
.
├── App.tsx                          # Root component / view router / home screen
├── index.html                       # HTML shell, theme pre-paint script, fonts
├── index.css                        # Tailwind entry point + custom keyframes
├── index.tsx                        # React mount point
├── types.ts                         # Shared TypeScript types
├── constants.ts                     # CURATED_SHOWS fallback list, DEAD_YEARS, GD_SONGS
├── utils.ts                         # Shared helpers (shuffle)
├── components/
│   ├── AudioPlayer.tsx              # Circular player with scrubbable progress ring
│   ├── YearSelector.tsx             # The year-guess slider
│   ├── GameShell.tsx                # Shared game chrome (header, stats, theme toggle)
│   ├── Icons.tsx                    # Cassette SVG icon
│   ├── ThemeToggle.tsx              # Light/dark toggle button
│   ├── useTheme.ts                  # Theme state hook (OS detection + override)
│   ├── WhereDoesTheTimeGo.tsx       # Main game (year guessing)
│   └── HowDoesTheSongGo.tsx         # Bonus game (song guessing)
└── services/
    └── archiveService.ts            # Archive.org API integration
```

## Notes

- Audio streams directly from Archive.org's servers. No content is mirrored or cached.
- A game by Tom Wright-Piersanti. Powered by the countless Deadheads who taped and archived shows over the decades.
