/* The whole song collection lives in this file.

   To add a song, copy one { ... } block and change it:
   id          short English name with hyphens; becomes the link  #id
   kn, en      title in Kannada and in English letters
   occasion    one of the ids in OCCASIONS
   when        the moment it is sung (optional)
   recordings  one or more versions. Each one is
                 { region: 'sirsi', by: 'singer', link: '...' }
               link can be any of these:
                 'audio/file.mp3'   your own file, in an audio folder
                 a YouTube, SoundCloud, Spotify, Google Drive or
                 archive.org link, pasted as it is
               Any other link shows as a button that opens it.
               Google Drive files must be shared as "Anyone with the link".
               region is one of the ids in REGIONS, or '' if not known.
               If a region sings different words, add  lyrics: `...`
               inside that recording. It replaces the song's main words.
   lyrics      Kannada text between backticks, a blank line between verses.
               The English-letter version is made from it automatically.
   meaning     English meaning (optional)
   source      who gave the words, and from which village (optional)
*/
const OCCASIONS = [
  { id: 'prayer',    kn: 'ದೇವರ ಹಾಡು',      en: 'Prayers' },
  { id: 'wedding',   kn: 'ಮದುವೆ',          en: 'Wedding' },
  { id: 'upanayana', kn: 'ಉಪನಯನ',         en: 'Upanayana' },
  { id: 'festival',  kn: 'ಹಬ್ಬ',            en: 'Festivals' },
  { id: 'child',     kn: 'ಸೀಮಂತ, ತೊಟ್ಟಿಲು', en: 'Mother and child' }
];

const REGIONS = [
  { id: 'sagara', kn: 'ಸಾಗರ',            en: 'Sagara' },
  { id: 'sirsi',  kn: 'ಶಿರಸಿ',            en: 'Sirsi' },
  { id: 'kumta',  kn: 'ಕುಮಟಾ-ಹೊನ್ನಾವರ', en: 'Kumta-Honnavara' }
];

const SONGS = [
  { id: 'vighneshwarana-balagombe', kn: 'ವಿಘ್ನೇಶ್ವರನ ಬಲಗೊಂಬೆ', en: 'Vighneshwarana Balagombe',
    occasion: 'wedding', when: 'The first song sung at a wedding',
    recordings: [{ region: '', by: 'Ganga Hegde and others', link: 'https://www.youtube.com/watch?v=wCIfIHWlCRg' }, { region: '', by: 'Sharada Hegde', link: 'https://www.youtube.com/watch?v=SS2LuzLF9tc' }],
    lyrics: ``, meaning: ``, source: '' },
  { id: 'dibbanada-haadu', kn: 'ದಿಬ್ಬಣದ ಹಾಡು', en: 'Dibbanada Haadu',
    occasion: 'wedding', when: 'The wedding procession',
    recordings: [{ region: '', by: '', link: 'https://www.youtube.com/watch?v=NOtjLcbV6FQ' }], lyrics: ``, meaning: ``, source: '' },
  { id: 'idirugolva-ba-sakhi', kn: 'ಇದಿರುಗೊಳ್ವ ಬಾ ಸಖಿ', en: 'Idirugolva Ba Sakhi',
    occasion: 'wedding', when: 'Welcoming the arrivals',
    recordings: [{ region: '', by: '', link: 'https://www.youtube.com/watch?v=HCS9ZnqpCYI' }], lyrics: ``, meaning: ``, source: '' },
  { id: 'baale-bhaavaki', kn: 'ಬಾಲೆ ಭಾವಕಿ ಲೋಲನೇತ್ರನ', en: 'Baale Bhaavaki Lolanetrana',
    occasion: 'wedding', when: 'Exchanging garlands',
    recordings: [{ region: '', by: '', link: 'https://www.youtube.com/watch?v=w1OOagXjRYE' }], lyrics: ``, meaning: ``, source: '' },
  { id: 'mithila-pattanadinda', kn: 'ಮಿಥಿಲಾ ಪಟ್ಟಣದಿಂದ', en: 'Mithila Pattanadinda',
    occasion: 'wedding', when: '',
    recordings: [{ region: '', by: '', link: 'https://www.youtube.com/watch?v=6ic6wdhWfTc' }], lyrics: ``, meaning: ``, source: '' },
  { id: 'mangalashtaka', kn: 'ಮಂಗಳಾಷ್ಟಕ', en: 'Mangalashtaka',
    occasion: 'wedding', when: '',
    recordings: [{ region: '', by: '', link: 'https://www.youtube.com/watch?v=7SyPwnfRgJA' }], lyrics: ``, meaning: ``, source: '' },
  { id: 'ganapati-stuti', kn: 'ಗಣಪತಿ ಸ್ತುತಿ', en: 'Ganapati Stuti',
    occasion: 'prayer', when: '',
    recordings: [{ region: '', by: 'Geeta Kattinakere', link: 'https://www.youtube.com/watch?v=9ZBhxCOll1A' }], lyrics: ``, meaning: ``, source: '' },
  { id: 'namisuvenu-ganapati', kn: 'ನಮಿಸುವೆನು ಗಣಪತಿ', en: 'Namisuvenu Ganapati',
    occasion: 'prayer', when: '',
    recordings: [{ region: '', by: 'Bhagirathi Hegde Kanalli', link: 'https://www.youtube.com/watch?v=7XG0uj6hEbc' }], lyrics: ``, meaning: ``, source: '' },
  { id: 'jaya-mangala-gauri', kn: 'ಜಯ ಮಂಗಳ ಗೌರೀ ಭವಾನೀ', en: 'Jaya Mangala Gauri Bhavani',
    occasion: 'prayer', when: '',
    recordings: [{ region: '', by: 'Bhagirathi Hegde Kanalli', link: 'https://www.youtube.com/watch?v=z0zBaewbzG0' }], lyrics: ``, meaning: ``, source: '' },
  { id: 'varnisalasadala', kn: 'ವರ್ಣಿಸಲಸದಳ', en: 'Varnisalasadala',
    occasion: 'prayer', when: 'In praise of Hari',
    recordings: [{ region: '', by: 'Naveena Hegde Manbagi', link: 'https://www.youtube.com/watch?v=vXd28jHEeOk' }], lyrics: ``, meaning: ``, source: '' }
];
