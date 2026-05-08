import { ArchiveSong } from './types';

// This list now serves primarily as a fallback if the API search fails completely.
// The main application logic now searches Archive.org dynamically.
// EXPANDED TO ~60 SHOWS to ensure variety.

export const CURATED_SHOWS: Omit<ArchiveSong, 'mp3Url'>[] = [
  // --- 1960s ---
  {
    identifier: 'gd68-10-12.sbd.miller.116741.flac16',
    title: 'Avalon Ballroom',
    year: 1968,
    date: '1968-10-12',
    venue: 'Avalon Ballroom',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd69-02-27.sbd.16489.sbeok.shnf',
    title: 'Fillmore West',
    year: 1969,
    date: '1969-02-27',
    venue: 'Fillmore West',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd69-11-08.sbd.wise.17433.sbeok.shnf',
    title: 'Fillmore West',
    year: 1969,
    date: '1969-11-08',
    venue: 'Fillmore West',
    sourceType: 'SBD'
  },

  // --- 1970s Early ---
  {
    identifier: 'gd70-02-13.sbd.miller.81674.sbeok.flac16',
    title: 'Fillmore East',
    year: 1970,
    date: '1970-02-13',
    venue: 'Fillmore East',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd70-05-02.sbd.miller.81675.sbeok.flac16',
    title: 'Harpur College',
    year: 1970,
    date: '1970-05-02',
    venue: 'Harpur College',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd71-02-18.sbd.miller.111793.flac16',
    title: 'Capitol Theater',
    year: 1971,
    date: '1971-02-18',
    venue: 'Capitol Theater',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd71-04-29.sbd.multitrack.miller.114349.flac16',
    title: 'Fillmore East',
    year: 1971,
    date: '1971-04-29',
    venue: 'Fillmore East',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd71-12-10.sbd.miller.96025.flac16',
    title: 'Fox Theatre',
    year: 1971,
    date: '1971-12-10',
    venue: 'Fox Theatre',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd72-04-08.sbd.gadsden.9488.sbeok.shnf',
    title: 'Empire Pool (Wembley)',
    year: 1972,
    date: '1972-04-08',
    venue: 'Empire Pool',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd72-05-26.sbd.hamilton.164.sbeok.shnf',
    title: 'Lyceum Theatre',
    year: 1972,
    date: '1972-05-26',
    venue: 'Lyceum Theatre',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd72-08-27.sbd.4552.sbeok.shnf',
    title: 'Old Renaissance Faire Grounds',
    year: 1972,
    date: '1972-08-27',
    venue: 'Old Renaissance Faire Grounds',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd72-09-27.sbd.miller.18092.sbeok.shnf',
    title: 'Stanley Theatre',
    year: 1972,
    date: '1972-09-27',
    venue: 'Stanley Theatre',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd73-02-09.sbd.ashley-bertha.32883.sbeok.flac16',
    title: 'Roscoe Maples Pavilion',
    year: 1973,
    date: '1973-02-09',
    venue: 'Roscoe Maples Pavilion',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd73-03-24.sbd.miller.115593.flac16',
    title: 'The Spectrum',
    year: 1973,
    date: '1973-03-24',
    venue: 'The Spectrum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd73-06-10.sbd.miller.32429.sbeok.flac16',
    title: 'RFK Stadium',
    year: 1973,
    date: '1973-06-10',
    venue: 'RFK Stadium',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd73-11-11.sbd.rolfe-miller.83318.sbeok.flac16',
    title: 'Winterland Arena',
    year: 1973,
    date: '1973-11-11',
    venue: 'Winterland Arena',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd73-11-17.sbd.gardner.4749.sbeok.shnf',
    title: 'Pauley Pavilion (UCLA)',
    year: 1973,
    date: '1973-11-17',
    venue: 'Pauley Pavilion, UCLA',
    sourceType: 'SBD'
  },

  // --- 1970s Mid ---
  {
    identifier: 'gd74-02-24.sbd.miller.114345.flac16',
    title: 'Winterland Arena',
    year: 1974,
    date: '1974-02-24',
    venue: 'Winterland Arena',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd74-05-19.sbd.miller.116983.flac16',
    title: 'Portland Memorial Coliseum',
    year: 1974,
    date: '1974-05-19',
    venue: 'Portland Memorial Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd74-06-18.sbd.miller.89690.sbeok.flac16',
    title: 'Freedom Hall',
    year: 1974,
    date: '1974-06-18',
    venue: 'Freedom Hall',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd74-06-26.sbd.miller.112818.flac16',
    title: 'Providence Civic Center',
    year: 1974,
    date: '1974-06-26',
    venue: 'Providence Civic Center',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd74-10-19.sbd.miller.119450.flac16',
    title: 'Winterland Arena',
    year: 1974,
    date: '1974-10-19',
    venue: 'Winterland Arena',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd75-08-13.fm.bertha.24584.sbeok.flac16',
    title: 'Great American Music Hall',
    year: 1975,
    date: '1975-08-13',
    venue: 'Great American Music Hall',
    sourceType: 'SBD'
  },

  // --- 1970s Late ---
  {
    identifier: 'gd76-06-09.sbd.miller.95399.sbeok.flac16',
    title: 'Boston Music Hall',
    year: 1976,
    date: '1976-06-09',
    venue: 'Boston Music Hall',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd76-07-17.sbd.miller.108643.flac16',
    title: 'Orpheum Theatre',
    year: 1976,
    date: '1976-07-17',
    venue: 'Orpheum Theatre',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd76-10-09.sbd.miller.112826.flac16',
    title: 'Oakland-Alameda County Coliseum',
    year: 1976,
    date: '1976-10-09',
    venue: 'Oakland-Alameda County Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd77-02-26.sbd.cantor.22722.sbeok.shnf',
    title: 'Swing Auditorium',
    year: 1977,
    date: '1977-02-26',
    venue: 'Swing Auditorium',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd77-05-08.sbd.hicks.4982.sbeok.shnf',
    title: 'Cornell University (Barton Hall)',
    year: 1977,
    date: '1977-05-08',
    venue: 'Barton Hall, Cornell University',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd77-05-09.sbd.miller.87679.sbeok.flac16',
    title: 'Buffalo Memorial Auditorium',
    year: 1977,
    date: '1977-05-09',
    venue: 'Buffalo Memorial Auditorium',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd77-05-22.sbd.miller.114298.flac16',
    title: 'Pembroke Pines Sportatorium',
    year: 1977,
    date: '1977-05-22',
    venue: 'Pembroke Pines Sportatorium',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd77-09-03.sbd.miller.87685.sbeok.flac16',
    title: 'Raceway Park',
    year: 1977,
    date: '1977-09-03',
    venue: 'Raceway Park',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd77-11-04.sbd.miller.82346.flac16',
    title: 'Colgate University',
    year: 1977,
    date: '1977-11-04',
    venue: 'Colgate University',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd78-01-22.sbd.miller.108645.flac16',
    title: 'McArthur Court',
    year: 1978,
    date: '1978-01-22',
    venue: 'McArthur Court',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd78-04-12.sbd.miller.116518.flac16',
    title: 'Cameron Indoor Stadium',
    year: 1978,
    date: '1978-04-12',
    venue: 'Cameron Indoor Stadium',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd78-07-08.sbd.miller.106067.flac16',
    title: 'Red Rocks Amphitheatre',
    year: 1978,
    date: '1978-07-08',
    venue: 'Red Rocks Amphitheatre',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd78-12-31.sbd.miller.119047.flac16',
    title: 'Winterland Arena',
    year: 1978,
    date: '1978-12-31',
    venue: 'Winterland Arena',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd79-10-27.sbd.miller.113271.flac16',
    title: 'Cape Cod Coliseum',
    year: 1979,
    date: '1979-10-27',
    venue: 'Cape Cod Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd79-12-01.sbd.miller.81229.flac16',
    title: 'Stanley Theatre',
    year: 1979,
    date: '1979-12-01',
    venue: 'Stanley Theatre',
    sourceType: 'SBD'
  },

  // --- 1980s ---
  {
    identifier: 'gd80-05-15.sbd.miller.81691.sbeok.flac16',
    title: 'Nassau Coliseum',
    year: 1980,
    date: '1980-05-15',
    venue: 'Nassau Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd80-09-06.sbd.miller.111818.flac16',
    title: 'State Fairgrounds',
    year: 1980,
    date: '1980-09-06',
    venue: 'State Fairgrounds (Lewiston)',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd81-03-28.sbd.miller.112836.flac16',
    title: 'Grugahalle',
    year: 1981,
    date: '1981-03-28',
    venue: 'Grugahalle',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd81-05-06.sbd.miller.81692.sbeok.flac16',
    title: 'Nassau Coliseum',
    year: 1981,
    date: '1981-05-06',
    venue: 'Nassau Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd82-08-10.sbd.miller.93922.sbeok.flac16',
    title: 'University of Iowa Fieldhouse',
    year: 1982,
    date: '1982-08-10',
    venue: 'University of Iowa Fieldhouse',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd83-10-14.sbd.miller.83842.sbeok.flac16',
    title: 'Hartford Civic Center',
    year: 1983,
    date: '1983-10-14',
    venue: 'Hartford Civic Center',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd84-07-13.sbd.miller.113251.flac16',
    title: 'Greek Theatre',
    year: 1984,
    date: '1984-07-13',
    venue: 'Greek Theatre',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd85-06-30.sbd.miller.116997.flac16',
    title: 'Merriweather Post Pavilion',
    year: 1985,
    date: '1985-06-30',
    venue: 'Merriweather Post Pavilion',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd85-11-01.sbd.miller.95420.sbeok.flac16',
    title: 'Richmond Coliseum',
    year: 1985,
    date: '1985-11-01',
    venue: 'Richmond Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd87-09-18.sbd.miller.106069.flac16',
    title: 'Madison Square Garden',
    year: 1987,
    date: '1987-09-18',
    venue: 'Madison Square Garden',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd87-09-19.sbd.miller.117173.flac16',
    title: 'Madison Square Garden',
    year: 1987,
    date: '1987-09-19',
    venue: 'Madison Square Garden',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd88-07-02.sbd.miller.95425.sbeok.flac16',
    title: 'Oxford Plains Speedway',
    year: 1988,
    date: '1988-07-02',
    venue: 'Oxford Plains Speedway',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd89-07-04.sbd.miller.119894.flac16',
    title: 'Rich Stadium',
    year: 1989,
    date: '1989-07-04',
    venue: 'Rich Stadium',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd89-07-17.sbd.walker-scotton.miller.81682.flac16',
    title: 'Alpine Valley Music Theatre',
    year: 1989,
    date: '1989-07-17',
    venue: 'Alpine Valley Music Theatre',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd89-10-09.sbd.miller.81696.sbeok.flac16',
    title: 'Hampton Coliseum',
    year: 1989,
    date: '1989-10-09',
    venue: 'Hampton Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd89-10-26.sbd.walker-scotton.miller.81698.flac16',
    title: 'Miami Arena',
    year: 1989,
    date: '1989-10-26',
    venue: 'Miami Arena',
    sourceType: 'SBD'
  },
  
  // --- 1990s ---
  {
    identifier: 'gd90-03-22.sbd.miller.115470.flac16',
    title: 'Copps Coliseum',
    year: 1990,
    date: '1990-03-22',
    venue: 'Copps Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd90-03-29.sbd.miller.106071.flac16',
    title: 'Nassau Coliseum',
    year: 1990,
    date: '1990-03-29',
    venue: 'Nassau Coliseum',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd90-07-12.sbd.miller.107775.flac16',
    title: 'RFK Stadium',
    year: 1990,
    date: '1990-07-12',
    venue: 'RFK Stadium',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd91-06-17.sbd.miller.118933.flac16',
    title: 'Giants Stadium',
    year: 1991,
    date: '1991-06-17',
    venue: 'Giants Stadium',
    sourceType: 'SBD'
  },
  {
    identifier: 'gd93-05-26.sbd.miller.91973.sbeok.flac16',
    title: 'Cal Expo Amphitheatre',
    year: 1993,
    date: '1993-05-26',
    venue: 'Cal Expo Amphitheatre',
    sourceType: 'SBD'
  }
];

// Include 1965 to 1995. 
// Note: 1975 only had 4 shows, but they exist in Archive.
export const DEAD_YEARS = Array.from({ length: 31 }, (_, i) => 1965 + i);

// A list of common Grateful Dead songs for the "How Does The Song Go?" game
export const GD_SONGS = [
  "Alabama Getaway", "Alligator", "Althea", "And We Bid You Goodnight", "Around and Around",
  "Attics of My Life", "Beat It On Down the Line", "Bertha", "Big Boss Man", "Big Railroad Blues",
  "Big River", "Bird Song", "Black Muddy River", "Black Peter", "Black-Throated Wind",
  "Blow Away", "Box of Rain", "Brokedown Palace", "Brown-Eyed Women", "Candyman",
  "Casey Jones", "Cassidy", "Catfish John", "China Cat Sunflower", "China Doll",
  "Cold Rain and Snow", "Comes a Time", "Corrina", "Cosmic Charlie", "Crazy Fingers",
  "Cumberland Blues", "Dancing in the Street", "Dark Star", "Day Job", "Days Between",
  "Deal", "Death Don't Have No Mercy", "Dire Wolf", "Doin' That Rag", "Don't Ease Me In",
  "Drums", "Dupree's Diamond Blues", "Easy Wind", "El Paso", "Estimated Prophet",
  "Eyes of the World", "Far From Me", "Feel Like a Stranger", "Fire on the Mountain",
  "Foolish Heart", "Franklin's Tower", "Friend of the Devil", "Goin' Down the Road Feeling Bad",
  "Good Lovin'", "Greatest Story Ever Told", "Hard to Handle", "He's Gone", "Hell in a Bucket",
  "Help on the Way", "Here Comes Sunshine", "High Time", "I Know You Rider", "I Need A Miracle",
  "It Must Have Been The Roses", "Jack Straw", "Jack-A-Roe", "Lazy Lightnin'", "Looks Like Rain",
  "Loose Lucy", "Loser", "Lost Sailor", "Mama Tried", "Me and My Uncle",
  "Mexicali Blues", "Midnight Hour", "Might As Well", "Mississippi Half-Step Uptown Toodeloo",
  "Morning Dew", "Mountains of the Moon", "Mr. Charlie", "New Minglewood Blues",
  "New Speedway Boogie", "Not Fade Away", "One More Saturday Night", "Peggy-O",
  "Playing in the Band", "Promised Land", "Ramble On Rose", "Ripple", "Row Jimmy",
  "Saint of Circumstance", "Samson and Delilah", "Scarlet Begonias", "Shakedown Street",
  "Ship of Fools", "Slipknot!", "Smokestack Lightning", "So Many Roads", "Space",
  "Standing on the Moon", "Stella Blue", "Sugar Magnolia", "Sugaree", "Tennessee Jed",
  "Terrapin Station", "The Music Never Stopped", "The Other One", "The Wheel",
  "They Love Each Other", "Throwing Stones", "Touch of Grey", "Truckin'",
  "Turn On Your Love Light", "Uncle John's Band", "U.S. Blues", "Viola Lee Blues",
  "Walkin' Blues", "Weather Report Suite", "West L.A. Fadeaway", "Wharf Rat",
  "When I Paint My Masterpiece", "Women are Smarter"
];