export interface ArchiveSong {
  identifier: string;
  title: string;
  year: number;
  date: string;
  venue: string;
  mp3Url: string;
  sourceType: 'SBD' | 'AUD' | 'Matrix';
}

export interface GameState {
  currentSong: ArchiveSong | null;
  status: 'intro' | 'loading' | 'playing' | 'revealed' | 'summary' | 'error';
  score: number;
  streak: number;
  round: number;
  history: GameHistoryItem[];
}

export interface GameHistoryItem {
  song: ArchiveSong;
  userGuess: number;
  correct: boolean;
  pointsEarned: number;
}

export interface TuningChallenge {
  audioUrl: string; // The URL of the tuning track
  correctSongTitle: string; // The title of the NEXT track (the answer)
  date: string;
  venue: string;
  year: number;
  showIdentifier: string;
}
