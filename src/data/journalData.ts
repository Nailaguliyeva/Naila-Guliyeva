/**
 * =============================================================================
 * NAILA'S LITTLE WORLD — CENTRAL JOURNAL DATA & BEGINNER CONFIGURATION
 * =============================================================================
 * How to customize your journal easily:
 * 1. PHOTOS: Drop your personal photos inside `public/assets/...` and update
 *    `PROFILE.portraitPrimary` or `UNIVERSITY_PROJECTS[].thumbnail`.
 * 2. BOOK COVERS: Drop real photographs of your book covers into
 *    `public/assets/books/...` and set `coverImage` on each book below.
 * 3. MUSIC: Add an authorized `.mp3` path (`audioSrc`) or official Spotify /
 *    YouTube embed URL (`embedUrl`) inside `MUSIC_PLAYLIST`.
 * 4. SECRET MESSAGES: https://formspree.io/f/xrpkbbwk
 *    `SECRET_MESSAGE_CONFIG.formspreeEndpoint` so visitor letters arrive in
 *    your inbox on GitHub Pages.
 * =============================================================================
 */

export type JournalChapterId =
  | 'toc'
  | 'home'
  | 'about'
  | 'projects'
  | 'hobbies'
  | 'ocean-game'
  | 'secret-message';

export interface ChapterMeta {
  id: JournalChapterId;
  number: string;
  label: string;
  subtitle: string;
  scrapNote: string;
}

export const JOURNAL_CHAPTERS: ChapterMeta[] = [
  {
    id: 'toc',
    number: '00',
    label: 'Table of Contents',
    subtitle: 'Open the index',
    scrapNote: 'Start anywhere you feel curious',
  },
  {
    id: 'home',
    number: '01',
    label: 'Home',
    subtitle: 'Polaroid & warm lamp',
    scrapNote: 'Pull the chain and let there be light.',
  },
  {
    id: 'about',
    number: '02',
    label: 'About me',
    subtitle: 'Four scrapbook spreads',
    scrapNote: "A little about who I am and how far I've come.",
  },
  {
    id: 'projects',
    number: '03',
    label: 'My university projects',
    subtitle: 'Case files & videos',
    scrapNote: "Things I've learned, built, and explored at ADA.",
  },
  {
    id: 'hobbies',
    number: '04',
    label: 'Hobbies and interests',
    subtitle: '3D library & vinyl deck',
    scrapNote: 'Books, music, videos, and little things I enjoy.',
  },
  {
    id: 'ocean-game',
    number: '05',
    label: 'Play a game',
    subtitle: 'The Ocean Remembers',
    scrapNote: 'Give the wheel a spin and see what message finds you.',
  },
  {
    id: 'secret-message',
    number: '06',
    label: 'Send me a secret message',
    subtitle: 'Sealed pink envelope',
    scrapNote: 'Have something on your mind? Leave me a note.',
  },
];

export const SCENE_ASSETS = {
  nightBeach: './src/assets/images/intro_starlit_shore_1796739424259.jpg',
  goldenBedroom: './src/assets/images/intro_dreamy_morning_1796739424990.jpg',
  oceanShore: './src/assets/images/ocean_shore_horizon_1796654171663.jpg',
  pressedFlowers: './src/assets/images/scrapbook_pressed_flowers_1796654171153.jpg',
  abroadPostcard: './src/assets/images/about_abroad_postcard_1796654179008.jpg',
};

export const PROFILE = {
  fullName: 'Naila Guliyeva',
  university: 'ADA University',
  course: 'Principles of Information Systems',
  examScore: '656.6 / 700',
  welcomeQuote:
    'Every page resembles my life chapters, dear user, discover my inner world and thoughts alongside.',
  /* Replace this path with any photo placed inside public/assets/... */
  portraitPrimary: './assets/aistudio/WhatsApp_Image_2026-12-05_at_6.36.05_PM_78cb2711.jpeg',
  portraitSecondary: './assets/trimmed/naila_window.jpg',
  portraitFallback: './src/assets/images/profile_naila_portrait_1796473275476.jpg',
  polaroidCaption: 'Naila · ADA University ♡',
  foldedWelcomeNote:
    "Dear reader, thank you for exploring my inner world! Don't forget to pull the chain to light up your space, take a look at my interactive 3D shelf, and drop a secret message in the cute little envelope before you leave.",
  githubUrl: 'https://github.com/Nailaguliyeva',
  githubRepoUrl: 'https://github.com/Nailaguliyeva/Naila-Guliyeva',
};

export const INTRO_SOUNDTRACK = {
  youtubeId: 'mDX8QrcDI_o',
  youtubeUrl: 'https://youtu.be/mDX8QrcDI_o?si=QdphAKUfANXhgkH5',
  embedUrl:
    'https://www.youtube-nocookie.com/embed/mDX8QrcDI_o?enablejsapi=1&rel=0&loop=1&playlist=mDX8QrcDI_o',
  title: 'Lucid Dreaming Music - The Original and Most Effective Lucid Dreaming Music Ever Created!',
  shortTitle: 'Lucid Dreaming Music',
  artist: 'Brainwave Music',
};

export type TimelineEra = 'past' | 'present' | 'future';

export interface PersonalTimelineNode {
  id: string;
  era: TimelineEra;
  step: string;
  title: string;
  tag: string;
  handwrittenNote: string;
}

export const ABOUT_ENTRIES = {
  entry01Title: 'Entry 01 — Who am I?',
  entry01Paragraphs: [
    "Heyy! I'm Naila Guliyeva, an IT student at ADA University.",
    "I got into ADA University through the State Examination Center's entrance examination, scoring 656.6 out of 700.",
    "To be completely honest, I don't yet have the technical skills to build a website like this entirely on my own. But I had plenty of ideas, so I shared my vision with my AI buddies, and together we brought it to life!",
    'Hopefully, this is just the beginning. Down the road, I aspire to become a software developer, develop my technical skills, and eventually build websites and projects entirely by myself.',
    'For now, consider this website a little reflection of my imagination, curiosity, and ambitions.',
  ],
  entry02Title: 'Entry 02 — My personality',
  entry02Paragraphs: [
    "I'm somewhere between an introvert and an extrovert. Sometimes I enjoy being quiet and keeping to myself; other times, I can be quite talkative and outgoing.",
    "It really depends on where I am, who I'm interacting with, and how comfortable the environment and people make me feel.",
    "I guess I'm not entirely one or the other, and I'm perfectly fine with that.",
  ],
  entry03Title: 'Entry 03 — What I value',
  entry03Intro:
    "Success is something I genuinely value. I have plenty of dreams, ambitions, and things I want to accomplish. I know there's still a lot to learn, but I believe personal growth is an important part of the journey.",
  valuesList: [
    'Success',
    'Personal development',
    'Independence',
    'Continuous learning',
    'Ambition',
  ],
  entry04Title: 'Entry 04 — My dreams',
  dreamsList: [
    {
      id: 'dream-abroad',
      icon: 'plane',
      text: 'Studying in the United States or another foreign country that captures my interest.',
    },
    {
      id: 'dream-gpa',
      icon: 'star',
      text: 'Achieving a higher GPA at ADA University.',
    },
    {
      id: 'dream-growth',
      icon: 'flower',
      text: 'Becoming the best and most assertive version of myself.',
    },
  ],
  footnote: 'Still learning, still dreaming, and definitely not done yet.',
};

export const PERSONAL_TIMELINE: PersonalTimelineNode[] = [
  /* PAST — Where It Began */
  {
    id: 'tl-past-1',
    era: 'past',
    step: 'Past · 01',
    title: 'Entrance examination achievement: 656.6/700',
    tag: 'Where It Began',
    handwrittenNote:
      'I vividly remember my late night cramming to get the max point from SEC, because ADA University was my dream university since I was in high school.',
  },
  {
    id: 'tl-past-2',
    era: 'past',
    step: 'Past · 02',
    title: 'My journey towards entering ADA University',
    tag: 'Where It Began',
    handwrittenNote:
      'I vividly remember my late night cramming to get the max point from SEC, because ADA University was my dream university since I was in high school.',
  },

  /* PRESENT — Where I Am */
  {
    id: 'tl-present-1',
    era: 'present',
    step: 'Present · 03',
    title: 'Studying IT at ADA University',
    tag: 'Where I Am',
    handwrittenNote:
      'Taking foundational courses like Principles of Information Systems, working alongside teammates, and discovering how systems think.',
  },
  {
    id: 'tl-present-2',
    era: 'present',
    step: 'Present · 04',
    title: 'Exploring technology and learning programming',
    tag: 'Where I Am',
    handwrittenNote:
      'Rather than memorizing definitions, I love pulling ideas apart until logic gates, code, and concepts click naturally in my mind.',
  },
  {
    id: 'tl-present-3',
    era: 'present',
    step: 'Present · 05',
    title: 'Creating my first personal website with AI assistance',
    tag: 'Where I Am',
    handwrittenNote:
      'I brought the daydream, pink journal idea, books, and personal story—and collaborated with my AI buddies to turn imagination into interactive pages.',
  },
  {
    id: 'tl-present-4',
    era: 'present',
    step: 'Present · 06',
    title: 'Developing my skills & becoming more independent',
    tag: 'Where I Am',
    handwrittenNote:
      'Learning outside regular lectures through English YouTube videos, books, and small challenges that strengthen my voice.',
  },

  /* FUTURE — Where I Hope to Go (Dreamy & Aspirational) */
  {
    id: 'tl-future-1',
    era: 'future',
    step: 'Dream · 07',
    title: 'Becoming a skilled software developer',
    tag: 'Dreaming Ahead',
    handwrittenNote:
      'One day I hope to design and code websites, tools, and creative software completely on my own—turning ideas straight into working reality.',
  },
  {
    id: 'tl-future-2',
    era: 'future',
    step: 'Dream · 08',
    title: 'Studying abroad, particularly in the USA if possible',
    tag: 'Dreaming Ahead',
    handwrittenNote:
      'I dream of stepping onto an international campus, meeting people from different worlds, and discovering how far curiosity can carry me.',
  },
  {
    id: 'tl-future-3',
    era: 'future',
    step: 'Dream · 09',
    title: 'Improving my academic performance',
    tag: 'Dreaming Ahead',
    handwrittenNote:
      'Aiming for a higher GPA at ADA University through steadier habits, deeper focus, and genuine pride in every project.',
  },
  {
    id: 'tl-future-4',
    era: 'future',
    step: 'Dream · 10',
    title: 'Becoming a more confident, independent & capable version of myself',
    tag: 'Dreaming Ahead',
    handwrittenNote:
      'Growing calmly into the best and most assertive version of myself—still learning, still dreaming, and never done becoming.',
  },
];

export interface UniversityProject {
  id: string;
  code: string;
  title: string;
  collaborativeLabel: string;
  youtubeId: string;
  youtubeUrl: string;
  thumbnail: string;
  thumbnailAspect?: 'landscape' | 'classic' | 'portrait';
  thumbnailObjectPos?: string;
  thumbnailAlt: string;
  shortDescription: string;
  /* Personal team contribution notes */
  myContributionPlaceholder: string;
}

export const UNIVERSITY_PROJECTS: UniversityProject[] = [
  {
    id: 'proj-logic-gates',
    code: 'Case File 01',
    title: 'Logic Gates',
    collaborativeLabel: 'Collaborative Team Project',
    youtubeId: 'ZUaSCWBaMPA',
    youtubeUrl: 'https://youtu.be/ZUaSCWBaMPA?si=56W8-Rk4NCtNoi0Z',
    thumbnail: './src/assets/images/project_logic_gates_1796473276078.jpg',
    thumbnailAspect: 'landscape',
    thumbnailAlt: 'Logic Gates collaborative hardware lab demonstration',
    shortDescription:
      'We worked together to build and test basic logic gates, including AND and NOT gates. It was interesting to see how the inputs and outputs we learned about actually worked in a physical circuit.',
    myContributionPlaceholder:
      'Constructed the AND gate and explained the NOT gate in the project video.',
  },
  {
    id: 'proj-hour-of-ai',
    code: 'Case File 02',
    title: 'Hour of AI',
    collaborativeLabel: 'Collaborative Team Project',
    youtubeId: 'RYKnmLawrDY',
    youtubeUrl: 'https://youtu.be/RYKnmLawrDY?si=zcf3Hj5tO1XkTYBM',
    thumbnail: './assets/trimmed/hour_of_ai_team40.jpg',
    thumbnailAspect: 'classic',
    thumbnailObjectPos: 'object-center',
    thumbnailAlt: 'Project 2: Hour of AI Presented by Team 40 classroom photo',
    shortDescription:
      'Our team, Team 40, organised an Hour of AI session where we introduced students to computing and AI concepts through interactive activities. We prepared the lesson beforehand and worked together to make the session engaging for everyone.',
    myContributionPlaceholder:
      'Teaching, preparation of lecture, creating of guideline.',
  },
  {
    id: 'proj-robotics',
    code: 'Case File 03',
    title: 'Robotics',
    collaborativeLabel: 'Collaborative Team Project',
    youtubeId: 'r0CxKZNNS2Y',
    youtubeUrl: 'https://youtu.be/r0CxKZNNS2Y?si=NcvEhssdBz-c3is8',
    thumbnail: './assets/trimmed/robotics_track.jpg',
    thumbnailAspect: 'portrait',
    thumbnailObjectPos: 'object-[center_36%]',
    thumbnailAlt: 'Robotics collaborative team line-following robot on track',
    shortDescription:
      "For this project, our team built a robot that could follow a line on a track. We worked with the robot's physical components and sensors, then tested its movement. You can see our robot in action in the video.",
    myContributionPlaceholder:
      'Gave further explanation in the project video.',
  },
];

export interface YouTubeCornerItem {
  id: string;
  youtubeId: string;
  youtubeUrl: string;
  title: string;
  channelName: string;
  thumbnail: string;
  thumbnailFallback: string;
}

export const MY_YOUTUBE_CORNER: YouTubeCornerItem[] = [
  {
    id: 'yt-corner-1',
    youtubeId: 'vHCsLr9kjqw',
    youtubeUrl: 'https://youtu.be/vHCsLr9kjqw?si=eHLlEbFxmPf340rN',
    title: "I'm begging you to stop talking to ChatGPT",
    channelName: 'Lady of the Library',
    thumbnail: './assets/youtube/vHCsLr9kjqw.jpg',
    thumbnailFallback: 'https://i.ytimg.com/vi/vHCsLr9kjqw/hqdefault.jpg',
  },
  {
    id: 'yt-corner-2',
    youtubeId: 'q90cWKfItQU',
    youtubeUrl: 'https://youtu.be/q90cWKfItQU?si=HXCY-31OeIsO3dtm',
    title: '7 AI Skills You Actually Need',
    channelName: 'IBM Technology',
    thumbnail: './assets/youtube/q90cWKfItQU.jpg',
    thumbnailFallback: 'https://i.ytimg.com/vi/q90cWKfItQU/hqdefault.jpg',
  },
  {
    id: 'yt-corner-3',
    youtubeId: 'zyWAT3KtVpU',
    youtubeUrl: 'https://youtu.be/zyWAT3KtVpU?si=PF3j6gdbqTNCfDGB',
    title: 'you need to write about your mundane life',
    channelName: 'falak',
    thumbnail: './assets/youtube/zyWAT3KtVpU.jpg',
    thumbnailFallback: 'https://i.ytimg.com/vi/zyWAT3KtVpU/hqdefault.jpg',
  },
  {
    id: 'yt-corner-4',
    youtubeId: 'jexg0umv_yo',
    youtubeUrl: 'https://youtu.be/jexg0umv_yo?si=U6LufvSl-Zzms9R3',
    title: 'You Are Losing the Ability to Think, and an MIT Study Shows How',
    channelName: 'Aperture',
    thumbnail: './assets/youtube/jexg0umv_yo.jpg',
    thumbnailFallback: 'https://i.ytimg.com/vi/jexg0umv_yo/hqdefault.jpg',
  },
  {
    id: 'yt-corner-5',
    youtubeId: 'duWUa9Md_tU',
    youtubeUrl: 'https://youtu.be/duWUa9Md_tU?si=toDWMJjdVCNg8asE',
    title: 'Former CIA Spy: How to Read Anyone, Think Clearly, and Protect Yourself',
    channelName: 'Mel Robbins',
    thumbnail: './assets/youtube/duWUa9Md_tU.jpg',
    thumbnailFallback: 'https://i.ytimg.com/vi/duWUa9Md_tU/hqdefault.jpg',
  },
];

export const MIND_PUZZLE_PIECES = [
  {
    id: 'pz-logic',
    label: 'Logic',
    note: 'Grasping the hidden patterns instead of memorizing loads of instructions.',
  },
  {
    id: 'pz-problem',
    label: 'Problem-solving',
    note: 'Breaking complex concepts into digestible parts.',
  },
  {
    id: 'pz-critical',
    label: 'Critical thinking',
    note: 'Analyzing given information critically.',
  },
  {
    id: 'pz-curiosity',
    label: 'Curiosity',
    note: 'Finding out more and more beyond usual classes.',
  },
  {
    id: 'pz-creativity',
    label: 'Creativity',
    note: 'Coming up with attractive ideas.',
  },
];

export interface BookItem {
  id: string;
  title: string;
  displayTitle?: string;
  author: string;
  rating: number;
  ratingDisplay: string;
  collectionTag?: string;
  synopsisLabel: 'About the book' | 'About the series';
  synopsis: string;
  reflections: string[];
  quoteLanguage: string;
  quoteLanguageAz: string;
  quoteEditionNote: string;
  quoteEditionNoteAz: string;
  spineColor: string;
  accentColor: string;
  heightScale: number;
  thickness: number;
  shelfRow: 0 | 1;
  coverImage?: string;
  coverSlotHint: string;
}

export const BOOK_COLLECTION: BookItem[] = [
  {
    id: 'book-enkaz',
    title: 'Enkaz Altındakiler',
    author: 'Beyza Alkoç',
    rating: 5,
    ratingDisplay: '★★★★★ (5/5)',
    synopsisLabel: 'About the book',
    synopsis:
      'Five young strangers — Kumru, Uraz, Nisan, Eren, and Bulut — enter an unusual television competition. They wake up in a destroyed house and must navigate an underground environment, following clues to find their way through the challenge. What begins as a competition gradually becomes a much more complicated journey involving unexpected revelations, human relationships, and hidden struggles.',
    reflections: [
      'Zor olan kaybolmak değildir, zor olan eve dönmektir.',
      'Ben Kumru Sonat; buraya benim, senin, bizim, enkaz altındakilerin hikâyesini anlatmaya geldim. Sen de enkaz altındasın, farkında değil misin?',
      'Kırık aynanın ayrılmış parçalarında birlikteydik. Birlikte ve paramparçaydık.',
      "Sevgili Enkaz Altındakiler, teşekkür eder ve iyi geceler dileriz. Duvar yazılarımızı unutmayın, 'Her zaman, her yerde, basit düşün evrende.'",
    ],
    quoteLanguage: 'Turkish (Original)',
    quoteLanguageAz: 'Türk dili (Orijinal)',
    quoteEditionNote: 'İndigo Kitap edition & author excerpt (beyzaalkoc.com)',
    quoteEditionNoteAz: 'İndigo Kitap nəşri və müəllif mətni (beyzaalkoc.com)',
    spineColor: '#7d2432',
    accentColor: '#fff5f7',
    heightScale: 1.05,
    thickness: 0.24,
    shelfRow: 0,
    coverImage: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.25.55_PM_e7c714b1.jpeg',
    coverSlotHint: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.25.55_PM_e7c714b1.jpeg',
  },
  {
    id: 'book-no26',
    title: 'No. 26',
    displayTitle: 'No. 26 (No. 26 & Daire 7)',
    author: 'Beyza Alkoç',
    rating: 4,
    ratingDisplay: '★★★★☆ (4/5)',
    collectionTag: 'Collection: No. 26 series',
    synopsisLabel: 'About the series',
    synopsis:
      "The story follows Mine and Efe, two people whose lives become intertwined after an unexpected encounter at No. 26. Mine carries difficult memories from her past, while Efe's sudden fame brings its own complications. Their story continues in Daire 7, exploring how love, painful memories, family experiences, and new beginnings shape their lives.",
    reflections: [
      'Sen bırak tutunmayı, dünya bizi sarmalar.',
      '"Daire 7." diye mırıldandım kendi kendime, "Yeni evime hoş geldim... Kısa bir süreliğine."',
    ],
    quoteLanguage: 'Turkish (Original)',
    quoteLanguageAz: 'Türk dili (Orijinal)',
    quoteEditionNote: 'İndigo Kitap cover & Chapter 19 excerpt (beyzaalkoc.com)',
    quoteEditionNoteAz: 'İndigo Kitap üz qabığı və 19-cu bölmə mətni (beyzaalkoc.com)',
    spineColor: '#252158',
    accentColor: '#ffeef3',
    heightScale: 0.96,
    thickness: 0.21,
    shelfRow: 0,
    coverImage: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.08.01_PM__2__41d3859f.jpeg',
    coverSlotHint: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.08.01_PM__2__41d3859f.jpeg',
  },
  {
    id: 'book-daire7',
    title: 'Daire 7',
    displayTitle: 'Daire 7 (No. 26 & Daire 7)',
    author: 'Beyza Alkoç',
    rating: 4,
    ratingDisplay: '★★★★☆ (4/5)',
    collectionTag: 'Collection: No. 26 series',
    synopsisLabel: 'About the series',
    synopsis:
      "The story follows Mine and Efe, two people whose lives become intertwined after an unexpected encounter at No. 26. Mine carries difficult memories from her past, while Efe's sudden fame brings its own complications. Their story continues in Daire 7, exploring how love, painful memories, family experiences, and new beginnings shape their lives.",
    reflections: [
      'Burası dört duvardan fazlasıydı: burası evdi.',
      'Sanki geçmişimi bir sırt çantası gibi hep yanımda taşıyordum. Yürürken, otururken, gülerken, koşarken, konuşurken, yerken, içerken, sarılırken, eğlenirken o hep oradaydı; sırtımda.',
    ],
    quoteLanguage: 'Turkish (Original)',
    quoteLanguageAz: 'Türk dili (Orijinal)',
    quoteEditionNote: 'İndigo Kitap cover & verified excerpt',
    quoteEditionNoteAz: 'İndigo Kitap üz qabığı və təsdiqlənmiş parça',
    spineColor: '#4c2661',
    accentColor: '#fceef7',
    heightScale: 1.0,
    thickness: 0.22,
    shelfRow: 0,
    coverImage: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.18.02_PM.jpegG_e76826c6.jpeg',
    coverSlotHint: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.18.02_PM.jpegG_e76826c6.jpeg',
  },
  {
    id: 'book-otenazi',
    title: 'Ötenazi Okulu',
    author: 'Maral Atmaca',
    rating: 5,
    ratingDisplay: '★★★★★ (5/5)',
    synopsisLabel: 'About the book',
    synopsis:
      'Yeşil finds herself in a mysterious and dangerous institution known as Ötenazi Okulu, where secrets, power struggles, and hidden motives shape everyday life. Surrounded by uncertainty and people she cannot easily trust, she must navigate a world full of difficult choices and unexpected revelations. The story combines fantasy, mystery, suspense, and themes of courage and survival.',
    reflections: [
      'Bir kalp ne kadar değerli olabilirdi ki? Benim kalbim ölüm kokuyordu.',
      'Kadın kandan korkuyordu, adam ise kan kokuyordu. Şimdi sen söyle; böyle bir durumda kadın özleyebilir mi ölüm kokan bir adamı?',
    ],
    quoteLanguage: 'Turkish (Original)',
    quoteLanguageAz: 'Türk dili (Orijinal)',
    quoteEditionNote: 'Ephesus Yayınları edition & author text',
    quoteEditionNoteAz: 'Ephesus Yayınları nəşri və müəllif mətni',
    spineColor: '#561b26',
    accentColor: '#f8e8ff',
    heightScale: 1.08,
    thickness: 0.25,
    shelfRow: 0,
    coverImage: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.18.02_PM_68c3441b.jpeg',
    coverSlotHint: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.18.02_PM_68c3441b.jpeg',
  },
  {
    id: 'book-donusum',
    title: 'Dönüşüm',
    displayTitle: 'Dönüşüm (The Metamorphosis)',
    author: 'Franz Kafka',
    rating: 5,
    ratingDisplay: '★★★★★ (5/5)',
    synopsisLabel: 'About the book',
    synopsis:
      'Gregor Samsa wakes up one morning to discover that he has transformed into a gigantic insect-like creature. Unable to continue his ordinary life, he becomes increasingly isolated from the people around him, especially his family. Through this unusual transformation, Kafka explores alienation, identity, family relationships, loneliness, and what it means to be accepted by society.',
    reflections: [
      'Gregor Samsa bir sabah huzursuz düşlerinden uyandığında kendini yatağında kocaman bir böceğe dönüşmüş buldu.',
      '"Bana ne oldu?" diye geçirdi içinden. Düş değildi gördüğü.',
      '“Şu sabahları erken kalkmak yok mu,” diye geçirdi içinden, “insanı tamamen aptallaştırıyor. Oysa insan uykusunu alabilmeli...”',
    ],
    quoteLanguage: 'Turkish translation (Original in German: Die Verwandlung)',
    quoteLanguageAz: 'Türk tərcüməsi (Orijinal: Almanca — Die Verwandlung)',
    quoteEditionNote: 'Türkiye İş Bankası Kültür Yayınları, tr. Gülperi Sert (9. basım)',
    quoteEditionNoteAz: 'Türkiye İş Bankası Kültür Yayınları, tərc. Gülperi Sert (9-cu nəşr)',
    spineColor: '#8d4c30',
    accentColor: '#fffbeb',
    heightScale: 0.89,
    thickness: 0.18,
    shelfRow: 1,
    coverImage: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.08.00_PM__1__8d2eba4b.jpeg',
    coverSlotHint: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.08.00_PM__1__8d2eba4b.jpeg',
  },
  {
    id: 'book-oluler',
    title: 'Ölüler Konuşamaz',
    author: 'Dilara Keskin',
    rating: 4,
    ratingDisplay: '★★★★☆ (4/5)',
    synopsisLabel: 'About the book',
    synopsis:
      'When Gökçe Korkmaz disappears and is later found dead, the mystery surrounding her case remains unresolved. Years later, another crime brings the past back into focus, bringing old friends together to investigate what really happened. As they search for answers, hidden secrets, complicated relationships, and unresolved memories begin to emerge. A suspenseful story combining mystery, friendship, and investigation.',
    reflections: [
      'Sen, yaşayamayan tüm insanlar için yaşayabildiğin kadar yaşa. Sınırlardan ve onları aşmaktan korkma.',
      'Karanlıkta kalınca gözlerini sımsıkı yumardı çünkü kendi yarattığı karanlık, maruz kaldığı karanlıktan daha vicdanlı gelirdi.',
    ],
    quoteLanguage: 'Turkish (Original)',
    quoteLanguageAz: 'Türk dili (Orijinal)',
    quoteEditionNote: 'Ephesus Yayınları edition text',
    quoteEditionNoteAz: 'Ephesus Yayınları nəşr mətni',
    spineColor: '#8f6942',
    accentColor: '#fff7ed',
    heightScale: 1.02,
    thickness: 0.23,
    shelfRow: 1,
    coverImage: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.08.00_PM_8c1d5122.jpeg',
    coverSlotHint: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.08.00_PM_8c1d5122.jpeg',
  },
  {
    id: 'book-veronika',
    title: 'Veronika Ölmek İstiyor',
    author: 'Paulo Coelho',
    rating: 3.5,
    ratingDisplay: '★★★½☆ (3.5/5)',
    synopsisLabel: 'About the book',
    synopsis:
      "Set in Slovenia, the novel follows Veronika as she encounters people with very different experiences and perspectives during a life-changing period. Through these encounters, Paulo Coelho explores the meaning of life, individuality, freedom, social expectations, mental health, and the importance of appreciating one's own existence. It is a philosophical story that encourages readers to question what society considers normal and what makes life meaningful.",
    reflections: [
      "If one day I could get out of here, I would allow myself to be crazy. Everyone is indeed crazy, but the craziest are the ones who don't know they're crazy; they just keep repeating what others tell them to.",
      "And madness? Madness is the inability to communicate. It's as if you were in a foreign country, able to see and understand everything that's going on around you, but incapable of explaining what you need to know or of being helped, because you don't understand the language they speak there.",
      'The two hardest tests on the spiritual road are the patience to wait for the right moment and the courage not to be disappointed with what we encounter.',
      'That’s how it should be with you; stay insane, but behave like normal people. Run the risk of being different, but learn to do so without attracting attention.',
    ],
    quoteLanguage: 'English translation (Original in Portuguese: Veronika Decide Morrer)',
    quoteLanguageAz: 'İngilis tərcüməsi (Orijinal: Portuqal dili — Veronika Decide Morrer)',
    quoteEditionNote: 'English edition (Veronika Decides to Die, tr. Margaret Jull Costa)',
    quoteEditionNoteAz: 'İngilis nəşri (Veronika Decides to Die, tərc. Margaret Jull Costa)',
    spineColor: '#1b6482',
    accentColor: '#eefaff',
    heightScale: 0.98,
    thickness: 0.21,
    shelfRow: 1,
    coverImage: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.08.00_PM__2__b2736f3d.jpeg',
    coverSlotHint: './assets/aistudio/WhatsApp_Image_2026-12-07_at_8.08.00_PM__2__b2736f3d.jpeg',
  },
  {
    id: 'book-humans',
    title: 'The Humans',
    author: 'Matt Haig',
    rating: 3.5,
    ratingDisplay: '★★★½☆ (3.5/5)',
    synopsisLabel: 'About the book',
    synopsis:
      'A mysterious extraterrestrial arrives on Earth and takes the identity of Andrew Martin, a Cambridge mathematician. Initially confused and unimpressed by humanity, the visitor struggles to understand human behaviour, relationships, emotions, and everyday customs. But as he experiences ordinary human life, his perspective gradually changes.\n\nThrough humour, science fiction, and thoughtful observations, the novel explores love, family, belonging, human nature, and the unexpected beauty of being imperfectly human.',
    reflections: [
      'Your life will have 25,000 days in it. Make sure you remember some of them.',
      'The things you don’t need to live – books, art, cinema, literature, wine and so on – are the things you need to live.',
      'Meaning is only the third most important thing. It comes after loving and being.',
      'If you think something is ugly, look harder. Ugliness is just a failure of seeing.',
    ],
    quoteLanguage: 'English (Original)',
    quoteLanguageAz: 'İngilis dili (Orijinal)',
    quoteEditionNote: 'Canongate edition & author text (matthaig.com)',
    quoteEditionNoteAz: 'Canongate nəşri və müəllif mətni (matthaig.com)',
    spineColor: '#133a5c',
    accentColor: '#f6df68',
    heightScale: 1.01,
    thickness: 0.22,
    shelfRow: 1,
    coverImage: './assets/books/the_humans.jpg',
    coverSlotHint: './assets/books/the_humans.jpg',
  },
];

export interface SongItem {
  id: string;
  artist: string;
  title: string;
  /* Add a direct authorized MP3 URL or official Spotify / YouTube embed URL */
  audioSrc?: string;
  embedUrl?: string;
  youtubeUrl?: string;
  coverImage?: string;
  coverPlaceholderColor: string;
}

export const MUSIC_PLAYLIST: SongItem[] = [
  {
    id: 'song-1',
    artist: 'DA TI',
    title: '12345',
    audioSrc: '',
    embedUrl: 'https://www.youtube-nocookie.com/embed/lMaIODmRtTs?rel=0&enablejsapi=1',
    youtubeUrl: 'https://youtu.be/lMaIODmRtTs?si=gCLPR43Vuf-DVLre',
    coverImage: '',
    coverPlaceholderColor: '#e99eb6',
  },
  {
    id: 'song-2',
    artist: 'DA TI',
    title: 'Take Me There',
    audioSrc: '',
    embedUrl: 'https://www.youtube-nocookie.com/embed/zgdITJBq6LQ?rel=0&enablejsapi=1',
    youtubeUrl: 'https://youtu.be/zgdITJBq6LQ?si=AD6d3EnLJPrzbHT4',
    coverImage: '',
    coverPlaceholderColor: '#dd91b3',
  },
  {
    id: 'song-3',
    artist: 'DA TI',
    title: 'Call Me Back Tonight',
    audioSrc: '',
    embedUrl: 'https://www.youtube-nocookie.com/embed/EeYRarfj6oY?rel=0&enablejsapi=1',
    youtubeUrl: 'https://youtu.be/EeYRarfj6oY?si=5c_csW39-UEaOl03',
    coverImage: '',
    coverPlaceholderColor: '#cc89b1',
  },
  {
    id: 'song-4',
    artist: 'Tayna, Marshmello & UKAY',
    title: 'Si Ai (Marshmello & UKAY Remix)',
    audioSrc: '',
    embedUrl: 'https://www.youtube-nocookie.com/embed/r-BhWxHjJuo?rel=0&enablejsapi=1',
    youtubeUrl: 'https://youtu.be/r-BhWxHjJuo?si=BWuUJGY9IgRasACZ',
    coverImage: './assets/youtube/r-BhWxHjJuo.jpg',
    coverPlaceholderColor: '#b77ca8',
  },
  {
    id: 'song-5',
    artist: 'Tarkan',
    title: 'Yolla',
    audioSrc: '',
    embedUrl: 'https://www.youtube-nocookie.com/embed/_GOZDXq7I-I?rel=0&enablejsapi=1',
    youtubeUrl: 'https://youtu.be/_GOZDXq7I-I?si=SL0PI72847u29_VX',
    coverImage: './assets/youtube/_GOZDXq7I-I.jpg',
    coverPlaceholderColor: '#9f85bd',
  },
  {
    id: 'song-6',
    artist: 'Ludovico Einaudi',
    title: 'Experience (Live from Teatro dal Verme, Milano)',
    audioSrc: '',
    embedUrl: 'https://www.youtube-nocookie.com/embed/eUDVUZZyA0M?rel=0&enablejsapi=1',
    youtubeUrl: 'https://youtu.be/eUDVUZZyA0M?si=Rh21b9nSWp3OgF4s',
    coverImage: './assets/youtube/eUDVUZZyA0M.jpg',
    coverPlaceholderColor: '#8d9fc2',
  },
  {
    id: 'song-7',
    artist: 'DA TI',
    title: 'Dream',
    audioSrc: '',
    embedUrl: 'https://www.youtube-nocookie.com/embed/yu1XYpYRHs0?rel=0&enablejsapi=1',
    youtubeUrl: 'https://youtu.be/yu1XYpYRHs0?si=5U_MLNO6aPmQGBlA',
    coverImage: './assets/youtube/yu1XYpYRHs0.jpg',
    coverPlaceholderColor: '#be7689',
  },
];

export interface OceanBottleTheme {
  id: string;
  label: string;
  bottleName: string;
  bottleDetail: string;
  silhouette: 'rose' | 'midnight' | 'dream' | 'emerald' | 'lantern' | 'flacon';
  themeName: string;
  wheelHex: string;
  wheelHighlightHex: string;
  bottleGlassHex: string;
  textOnWheel: string;
  message: string;
}

export const OCEAN_WHEEL_THEMES: OceanBottleTheme[] = [
  {
    id: 'pink',
    label: 'Pink',
    bottleName: 'Rose Bottle',
    bottleDetail: 'Rose-quartz glass with rose-gold collar & delicate petal seal',
    silhouette: 'rose',
    themeName: 'Kindness and self-love',
    wheelHex: '#e288a8',
    wheelHighlightHex: '#f8c8da',
    bottleGlassHex: '#d9608b',
    textOnWheel: '#2b131e',
    message:
      'Speak to yourself with the same softness you give the people you cherish—even quiet footsteps still carry you forward.',
  },
  {
    id: 'baby-blue',
    label: 'Baby blue',
    bottleName: 'Midnight Bottle',
    bottleDetail: 'Sea-mist & midnight glass with silver starlight band',
    silhouette: 'midnight',
    themeName: 'Hope and possibilities',
    wheelHex: '#7eb7df',
    wheelHighlightHex: '#cde6fa',
    bottleGlassHex: '#2f6ea4',
    textOnWheel: '#102236',
    message:
      'Like an endless horizon after rainfall, the possibilities ahead of you are far wider than today’s doubts.',
  },
  {
    id: 'purple',
    label: 'Purple',
    bottleName: 'Dream Bottle',
    bottleDetail: 'Amethyst teardrop glass with dreamy satin neck ribbon',
    silhouette: 'dream',
    themeName: 'Dreams and imagination',
    wheelHex: '#a783d9',
    wheelHighlightHex: '#dfd0fb',
    bottleGlassHex: '#7a52b8',
    textOnWheel: '#211435',
    message:
      'Every creation you admire once lived only inside someone’s daydream—guard the ideas that keep glowing in your mind.',
  },
  {
    id: 'yellow',
    label: 'Yellow',
    bottleName: 'Sunbeam Bottle',
    bottleDetail: 'Warm honey-amber glass with sunlit brass bezel',
    silhouette: 'lantern',
    themeName: 'Happiness and optimism',
    wheelHex: '#e9c86a',
    wheelHighlightHex: '#fbf0ba',
    bottleGlassHex: '#d4a334',
    textOnWheel: '#332506',
    message:
      'Notice the small pockets of sunlight tucked inside ordinary afternoons; real joy rarely waits for a grand announcement.',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    bottleName: 'Emerald Bottle',
    bottleDetail: 'Botanical forest-green glass with pressed-leaf twine & gold crest',
    silhouette: 'emerald',
    themeName: 'Growth and new beginnings',
    wheelHex: '#5cb58b',
    wheelHighlightHex: '#a8e3c7',
    bottleGlassHex: '#2c885f',
    textOnWheel: '#0f2c1f',
    message:
      'You do not have to bloom all at once—patient roots growing quietly beneath the surface still count as progress.',
  },
  {
    id: 'orange',
    label: 'Orange',
    bottleName: 'Apricot Dusk Bottle',
    bottleDetail: 'Warm terracotta sea-glass with copper neck ring',
    silhouette: 'flacon',
    themeName: 'Courage and adventure',
    wheelHex: '#e99c6b',
    wheelHighlightHex: '#fad3b8',
    bottleGlassHex: '#cf6f3c',
    textOnWheel: '#331a08',
    message:
      'Step toward what excites you even when your hands tremble slightly; bravery is something we build while moving.',
  },
  {
    id: 'red',
    label: 'Red',
    bottleName: 'Crimson Ink Bottle',
    bottleDetail: 'Deep garnet-ruby glass with antique wax collar',
    silhouette: 'rose',
    themeName: 'Passion and inner strength',
    wheelHex: '#cf6374',
    wheelHighlightHex: '#f5b4be',
    bottleGlassHex: '#a63348',
    textOnWheel: '#2e0e13',
    message:
      'Care deeply about the things that move you—your quiet persistence is stronger than any momentary obstacle.',
  },
  {
    id: 'turquoise',
    label: 'Turquoise',
    bottleName: 'Lagoon Bottle',
    bottleDetail: 'Soft turquoise sea-glass with pearl filigree ring',
    silhouette: 'midnight',
    themeName: 'Clarity and calm',
    wheelHex: '#63bfb9',
    wheelHighlightHex: '#b8ece8',
    bottleGlassHex: '#2c938d',
    textOnWheel: '#0d2b2a',
    message:
      'When your thoughts feel crowded, pause and breathe like still coastal water; clarity arrives when the ripples settle.',
  },
  {
    id: 'lavender',
    label: 'Lavender',
    bottleName: 'Twilight Lavender Bottle',
    bottleDetail: 'Frosted lilac glass with crescent silver charm',
    silhouette: 'dream',
    themeName: 'Serenity and gentle intuition',
    wheelHex: '#c3afe6',
    wheelHighlightHex: '#ebe1fc',
    bottleGlassHex: '#8c72bd',
    textOnWheel: '#241c38',
    message:
      'Not every answer needs to be forced right away—sometimes trusting your quiet inner compass leads you straight home.',
  },
  {
    id: 'peach',
    label: 'Peach',
    bottleName: 'Blush Shell Bottle',
    bottleDetail: 'Soft coral-cream glass with delicate pearlescent glaze',
    silhouette: 'flacon',
    themeName: 'Warmth and gratitude',
    wheelHex: '#edaa95',
    wheelHighlightHex: '#fde0d7',
    bottleGlassHex: '#d47b63',
    textOnWheel: '#361a12',
    message:
      'Appreciate how far you have already walked from where you stood a year ago—warmth grows wherever gratitude lives.',
  },
  {
    id: 'mint',
    label: 'Mint',
    bottleName: 'Seafoam Bottle',
    bottleDetail: 'Translucent celadon-mint glass with sea-lace ribbon',
    silhouette: 'emerald',
    themeName: 'Fresh energy and renewal',
    wheelHex: '#8ed4bc',
    wheelHighlightHex: '#d2f5e8',
    bottleGlassHex: '#4aa385',
    textOnWheel: '#122e24',
    message:
      'Tomorrow always arrives unwritten—give yourself permission to begin fresh without carrying yesterday’s heaviness.',
  },
  {
    id: 'gold',
    label: 'Gold',
    bottleName: 'Gilded Horizon Bottle',
    bottleDetail: 'Champagne-gold fluted glass with heirloom brass medallion',
    silhouette: 'lantern',
    themeName: 'Confidence and bright horizons',
    wheelHex: '#d9b563',
    wheelHighlightHex: '#f6e4b4',
    bottleGlassHex: '#b38628',
    textOnWheel: '#2e2208',
    message:
      'Trust the hours you invest in becoming your best self; quiet dedication always leaves its golden trace.',
  },
];

export const SECRET_MESSAGE_CONFIG = {
  /**
   * IMPORTANT FOR GITHUB PAGES:
   * Replace 'YOUR_FORMSPREE_ID' with your real Formspree form endpoint
   * (e.g. 'https://formspree.io/f/xabcdefg') so secret letters actually deliver!
   */
  formspreeEndpoint: 'https://formspree.io/f/xrpkbbwk',
};

export const AUTHOR_HIDDEN_NOTES = {
  toc: 'Psst! Look around to discover hidden star stickers, ribbon tabs, and clickable stamps in every chapter.',
  projects:
    'Observing how logic circuits work in practice turned my theoretical knowledge into real-life practice.',
  bookshelf:
    'Reading is one of my coping mechanisms that I reach for whenever I feel overwhelmed with everything going on in my life, be it academic, daily life, or just any of my struggles.',
  music:
    'Songs have a very special place in my heart. For me, they were kinda like a magic tool, cuz whenever I listen to them, certain memories that were once lost appear, or most of the time they help me daydream.',
};
