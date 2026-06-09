import { CURATED_SHOWS, DEAD_YEARS } from '../constants';
import { ArchiveSong, TuningChallenge } from '../types';
import { shuffle } from '../utils';

interface ArchiveFile {
  name: string;
  source: string;
  format: string;
  length?: string;
  title?: string;
  track?: string;
}

interface ArchiveMetadataResponse {
  files?: ArchiveFile[];
  server?: string;
  dir?: string;
  is_dark?: boolean;
  metadata?: any;
}

interface SearchDoc {
  identifier: string;
  title: string | string[];
  date: string;
  year?: string | number; 
  venue?: string;
  coverage?: string;
}

interface AdvancedSearchResponse {
  response: {
    docs: SearchDoc[];
    numFound: number;
  };
}

// Helper to clean titles
const cleanSongTitle = (filename: string, title?: string): string => {
  let clean = title || filename;
  clean = clean.replace(/\.mp3$/i, ''); // Remove extension
  clean = clean.replace(/_/g, ' '); // Replace underscores
  
  // Remove common prefixes:
  // "01 ", "01 - ", "d1t01 ", "gd1977-05-08d1t01 "
  clean = clean.replace(/^\s*(\d+[\.\-\s]+)+/, ''); 
  clean = clean.replace(/^d\d+t\d+[\s\-\.]*/i, '');
  clean = clean.replace(/^gd\d{2}-\d{2}-\d{2}[a-z0-9]*[\s\-\.]*/i, '');
  clean = clean.replace(/^gd\d{4}-\d{2}-\d{2}[a-z0-9]*[\s\-\.]*/i, '');
  
  // Remove trailing " >" which indicates segue
  clean = clean.replace(/\s+>$/, '');
  
  return clean.trim();
};

// In-memory caches for the lifetime of the page. Archive.org content for a
// given year/page is stable enough that repeating requests in one session is
// wasted round-trips; refreshing the page is the way to bust them.
const yearSearchCache = new Map<number, SearchDoc[]>();
const tuningPageCache = new Map<number, SearchDoc[]>();

// Shows already served this session, so consecutive rounds don't repeat.
// Capped so a long session can eventually revisit old shows rather than starve.
const recentlyPlayed = new Set<string>();
const markPlayed = (identifier: string) => {
  recentlyPlayed.add(identifier);
  if (recentlyPlayed.size > 100) {
    const oldest = recentlyPlayed.values().next().value;
    if (oldest !== undefined) recentlyPlayed.delete(oldest);
  }
};

const searchForShowsInYear = async (year: number): Promise<SearchDoc[]> => {
  const cached = yearSearchCache.get(year);
  if (cached) return cached;

  const query = `collection:(GratefulDead) AND year:${year} AND mediatype:etree`;
  const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(query)}&fl[]=identifier&fl[]=title&fl[]=date&fl[]=venue&fl[]=coverage&sort[]=downloads+desc&rows=2000&page=1&output=json`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Search failed for year ${year}`);

  const data: AdvancedSearchResponse = await response.json();
  yearSearchCache.set(year, data.response.docs);
  return data.response.docs;
};

// Search function specifically for Tuning Game (Includes AUDs)
const searchShowsForTuningGame = async (page: number): Promise<SearchDoc[]> => {
  const cached = tuningPageCache.get(page);
  if (cached) return cached;

  const query = `collection:(GratefulDead) AND mediatype:etree`;
  const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(query)}&fl[]=identifier&fl[]=title&fl[]=date&fl[]=venue&fl[]=coverage&fl[]=year&sort[]=downloads+desc&rows=50&page=${page}&output=json`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Search failed for page ${page}`);

  const data: AdvancedSearchResponse = await response.json();
  tuningPageCache.set(page, data.response.docs);
  return data.response.docs;
};

const fetchMetadata = async (identifier: string): Promise<ArchiveMetadataResponse> => {
  const url = `https://archive.org/metadata/${identifier}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch metadata`);
  return await response.json();
};

// --------------------------------------------------------
// GAME 1: YEAR GUESSING LOGIC
// --------------------------------------------------------

const fetchTrackForIdentifier = async (identifier: string, year: number, fallbackInfo?: Partial<ArchiveSong>): Promise<ArchiveSong> => {
  const data = await fetchMetadata(identifier);
  
  if (!data || data.is_dark) throw new Error('Item is dark (unavailable)');
  
  const files = Array.isArray(data.files) ? data.files : [];
  if (files.length === 0) throw new Error('No files found');

  // Filter for MP3s, excluding tuning/crowd/banter/Drums/Space.
  // We allow filenames containing "encore" through, since lots of real songs are
  // marked with the encore tag (e.g. "Brokedown Palace (Encore)"). We then drop
  // tracks whose cleaned title amounts to nothing but the word "encore".
  const mp3Files = files.filter(f => {
    const format = f.format ? f.format.toLowerCase() : '';
    const name = f.name ? f.name.toLowerCase() : '';
    const isMp3 = format.includes('mp3') || format.includes('vbr');
    const isExcluded =
      name.includes('tuning') || name.includes('intro') || name.includes('crowd') ||
      name.includes('banter') || name.includes('chat') ||
      name.includes('seastones') || name.includes('drums') || name.includes('space');
    if (!isMp3 || isExcluded) return false;

    const cleaned = cleanSongTitle(f.name, f.title).toLowerCase();
    const withoutEncoreMarker = cleaned
      .replace(/[\(\)\[\]]/g, '')
      .replace(/\bencore\b/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return withoutEncoreMarker.length >= 2;
  });

  if (mp3Files.length === 0) throw new Error('No valid MP3s found');
  if (!data.server || !data.dir) throw new Error('Missing server/dir info');

  const startIdx = Math.floor(mp3Files.length * 0.15);
  const endIdx = Math.max(startIdx + 1, Math.floor(mp3Files.length * 0.85));
  const range = endIdx - startIdx;
  const validTrackIndex = startIdx + Math.floor(Math.random() * range);
  
  const selectedFile = mp3Files[validTrackIndex] || mp3Files[0];
  const encodedFilename = encodeURIComponent(selectedFile.name);
  const mp3Url = `https://${data.server}${data.dir}/${encodedFilename}`;
  
  const cleanTitle = cleanSongTitle(selectedFile.name, selectedFile.title);
  const meta = data.metadata || {};
  
  const finalVenue = meta.venue || fallbackInfo?.venue || meta.coverage || 'Unknown Venue';
  const finalDate = meta.date || fallbackInfo?.date || `${year}-01-01`;

  return {
    identifier,
    title: cleanTitle,
    year: year,
    date: finalDate,
    venue: finalVenue,
    sourceType: 'SBD',
    mp3Url
  };
};

// --------------------------------------------------------
// GAME 2: TUNING / SONG GUESS LOGIC
// --------------------------------------------------------

const findTuningInShow = async (identifier: string, year: number, fallbackVenue?: string, fallbackDate?: string): Promise<TuningChallenge | null> => {
  try {
    const data = await fetchMetadata(identifier);
    if (!data.files || !data.server || !data.dir) return null;

    // 1. Filter specifically for MP3 files first.
    // Archive returns all file types in one list. We only want playable audio.
    const mp3Files = data.files.filter(f => {
      const format = (f.format || '').toLowerCase();
      return format.includes('mp3') || format.includes('vbr');
    });

    if (mp3Files.length < 2) return null;

    // 2. Sort files by name.
    // This usually ensures correct track order (d1t01, d1t02, etc.)
    mp3Files.sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      return nameA.localeCompare(nameB);
    });

    const candidates: number[] = [];

    // 3. Iterate looking for Tuning -> Song pairs
    for (let i = 0; i < mp3Files.length - 1; i++) {
      const file = mp3Files[i];
      const nextFile = mp3Files[i+1];
      
      const name = (file.name || '').toLowerCase();
      const title = (file.title || '').toLowerCase();

      // Is current track tuning?
      const isTuning = name.includes('tuning') || title.includes('tuning') || 
                       name.includes('tune up') || title.includes('tune up') ||
                       name.includes('tune-up') || title.includes('tune-up');

      if (isTuning) {
         // Validate next track
         const nextName = (nextFile.name || '').toLowerCase();
         const nextTitle = (nextFile.title || '').toLowerCase();
         
         // Ensure next track is not just more tuning/banter/crowd, and not
         // Drums/Space — those aren't guessable "songs" for this game.
         const isNextNotSong = nextName.includes('tuning') || nextTitle.includes('tuning') ||
                               nextName.includes('chat') || nextTitle.includes('chat') ||
                               nextName.includes('banter') || nextTitle.includes('banter') ||
                               nextName.includes('crowd') || nextTitle.includes('crowd') ||
                               nextName.includes('take a step back') ||
                               nextName.includes('drums') || nextTitle.includes('drums') ||
                               nextName.includes('space') || nextTitle.includes('space') ||
                               nextName.includes('intro') || nextTitle.includes('intro');

         if (!isNextNotSong) {
             candidates.push(i);
         }
      }
    }

    if (candidates.length === 0) return null;

    const chosenIndex = candidates[Math.floor(Math.random() * candidates.length)];
    const tuningFile = mp3Files[chosenIndex];
    const nextFile = mp3Files[chosenIndex + 1];

    const encodedFilename = encodeURIComponent(tuningFile.name);
    const audioUrl = `https://${data.server}${data.dir}/${encodedFilename}`;
    const correctSongTitle = cleanSongTitle(nextFile.name, nextFile.title);
    
    // Final sanity check on title
    if (correctSongTitle.length < 2 || correctSongTitle.toLowerCase().includes('track')) return null;

    const meta = data.metadata || {};
    const finalVenue = meta.venue || fallbackVenue || meta.coverage || 'Unknown Venue';
    const finalDate = meta.date || fallbackDate || `${year}-01-01`;

    return {
      audioUrl,
      correctSongTitle,
      year,
      date: finalDate,
      venue: finalVenue,
      showIdentifier: identifier
    };
  } catch (e) {
    return null;
  }
};

export const fetchTuningChallenge = async (): Promise<TuningChallenge> => {
  const MAX_SEARCH_ATTEMPTS = 5;
  const SHOWS_PER_BATCH = 15;
  const MAX_PAGE_INDEX = 40; 

  // Primary Strategy: Dynamic Search (SBD + AUD)
  for (let attempt = 0; attempt < MAX_SEARCH_ATTEMPTS; attempt++) {
    try {
      const randomPage = Math.floor(Math.random() * MAX_PAGE_INDEX);
      const shows = await searchShowsForTuningGame(randomPage);
      
      if (!shows || shows.length === 0) continue;

      const shuffled = shuffle(shows);

      for (const show of shuffled.slice(0, SHOWS_PER_BATCH)) {
        if (recentlyPlayed.has(show.identifier)) continue;

        let yearVal = 0;
        if (show.year) {
          yearVal = typeof show.year === 'number' ? show.year : parseInt(show.year, 10);
        } else if (show.date) {
          yearVal = parseInt(show.date.substring(0, 4), 10);
        }

        if (!yearVal) continue;

        const result = await findTuningInShow(show.identifier, yearVal, show.venue, show.date);
        if (result) {
          markPlayed(show.identifier);
          return result;
        }
      }
    } catch (e) {
      console.warn(`Attempt ${attempt + 1} failed in tuning search logic. Retrying...`);
    }
  }

  // Fallback Strategy: Curated List
  console.log("Falling back to curated list for tuning challenge...");
  const shuffledCurated = shuffle(CURATED_SHOWS);

  for (const show of shuffledCurated.slice(0, 30)) {
    const result = await findTuningInShow(show.identifier, show.year, show.venue, show.date);
    if (result) return result;
  }

  throw new Error("Could not load tuning challenge after multiple attempts.");
};

// --------------------------------------------------------
// SHARED EXPORTS
// --------------------------------------------------------

export const fetchRandomTrack = async (): Promise<ArchiveSong> => {
  const MAX_GLOBAL_RETRIES = 15;
  let attempts = 0;

  while (attempts < MAX_GLOBAL_RETRIES) {
    attempts++;
    
    try {
      const randomYearIndex = Math.floor(Math.random() * DEAD_YEARS.length);
      const year = DEAD_YEARS[randomYearIndex];
      
      let shows: SearchDoc[] = [];
      try {
        shows = await searchForShowsInYear(year);
      } catch (searchError) {
        continue;
      }

      if (!shows || shows.length === 0) continue;

      const sbdShows = shows.filter(doc => {
         const id = doc.identifier.toLowerCase();
         const titleStr = Array.isArray(doc.title) ? doc.title.join(' ') : (doc.title || '');
         const title = titleStr.toLowerCase();
         const isSbd = id.includes('sbd') || title.includes('sbd') || title.includes('soundboard');
         const isMatrix = id.includes('matrix') || title.includes('matrix') || title.includes('mtx');
         return isSbd && !isMatrix;
      });

      if (sbdShows.length === 0) continue;

      const uniqueShowsByDate = new Map<string, SearchDoc>();
      for (const show of sbdShows) {
        if (show.date) {
          if (!uniqueShowsByDate.has(show.date)) {
            uniqueShowsByDate.set(show.date, show);
          }
        }
      }

      const allCandidates = Array.from(uniqueShowsByDate.values());
      if (allCandidates.length === 0) continue;

      // Prefer shows we haven't served this session; if every candidate has
      // been played already, allow repeats rather than failing the round.
      const fresh = allCandidates.filter(s => !recentlyPlayed.has(s.identifier));
      const candidateShows = fresh.length > 0 ? fresh : allCandidates;

      const randomShowIndex = Math.floor(Math.random() * candidateShows.length);
      const showDoc = candidateShows[randomShowIndex];

      const song = await fetchTrackForIdentifier(showDoc.identifier, year, {
        venue: showDoc.venue || showDoc.coverage,
        date: showDoc.date
      });

      markPlayed(showDoc.identifier);
      return song;

    } catch (error) {
      if (attempts === MAX_GLOBAL_RETRIES) break;
    }
  }

  const shuffledFallbacks = shuffle(CURATED_SHOWS);
  for (const fallbackShow of shuffledFallbacks) {
    try {
      return await fetchTrackForIdentifier(fallbackShow.identifier, fallbackShow.year, fallbackShow);
    } catch (err) {
      console.warn(`Fallback ${fallbackShow.identifier} failed:`, err);
    }
  }

  throw new Error("Could not find a playable track.");
};