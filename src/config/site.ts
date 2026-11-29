export interface SubjectIsland {
  id: string;
  name: string;
  academyTitle: string;
  subject: string;
  category: string;
  tagline: string;
  description: string;
  topics: string[];
  themeColor: string;
  accentBg: string;
  borderColor: string;
  shadowColor: string;
  textColor: string;
  image: string;
  buildingImage: string;
  stats: {
    buildings: number;
    quizzesTailored: string;
    xpMultiplier: string;
  };
}

export interface GameplayStep {
  step: string;
  title: string;
  badge: string;
  description: string;
  detail: string;
  color: string;
  icon: string;
}

export interface GameFeature {
  id: string;
  title: string;
  tag: string;
  description: string;
  icon: string;
  color: string;
  highlight: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'islands' | 'buildings' | 'items' | 'gameplay';
  description: string;
  image: string;
  badge: string;
  badgeColor: string;
}

export interface SocialStat {
  label: string;
  value: string;
  sub: string;
}

export const SITE_CONFIG = {
  name: 'KnowledgeVerse',
  tagline: 'AI-Powered Gamified Education RPG',
  headline: 'LEARN. EXPLORE. BUILD YOUR WORLD.',
  subheadline:
    'KnowledgeVerse turns learning into an adventure across magical worlds, interactive academies, AI-powered lessons and game progression.',
  version: process.env.NEXT_PUBLIC_APK_VERSION || 'v1.1.0',
  releaseDate: 'Official Release 2026',
  apkSize: process.env.NEXT_PUBLIC_APK_SIZE || '~83.69 MB',
  minAndroid: process.env.NEXT_PUBLIC_MIN_ANDROID || 'Android 8.0+ (Oreo or newer)',
  engine: 'Flutter 3.x + Flame 2D Game Engine',
  aiEngines: 'Google Gemini 3.5 Flash & ElevenLabs Speech AI',

  // Configurable URLs with environment variable fallbacks
  apkDownloadUrl:
    process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL ||
    'https://github.com/Subhojit534/knowledgeVerse/releases/download/v1.1.0/KnowledgeVerse-v1.1.0.apk',
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL ||
    'https://github.com/Subhojit534/knowledgeVerse',
  discordUrl: process.env.NEXT_PUBLIC_DISCORD_URL || 'https://discord.gg/knowledgeverse',
  demoVideoUrl: process.env.NEXT_PUBLIC_DEMO_VIDEO_URL || '',

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'World', href: '#world' },
    { label: 'How It Works', href: '#gameplay' },
    { label: 'Features', href: '#features' },
    { label: 'AI Magic', href: '#ai-learning' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Guilds', href: '#guilds' },
  ],
};

export const SUBJECT_ISLANDS: SubjectIsland[] = [
  {
    id: 'cs',
    name: 'Computer Science',
    academyTitle: 'Coding Tower Academy',
    subject: 'Programming & Logic',
    category: 'STEM / Technology',
    tagline: 'Master algorithms, data structures, and computational thinking.',
    description:
      'Scale the towering spires of the Coding Tower. Deconstruct complex data structures, solve code challenges, and upgrade compiler towers through hands-on logic problem-solving.',
    topics: ['Algorithms & Flow', 'Data Structures', 'Dart & Logic', 'Software Architecture'],
    themeColor: '#89B4FA',
    accentBg: 'bg-[#89B4FA]/15',
    borderColor: 'border-[#89B4FA]',
    shadowColor: '#89B4FA',
    textColor: 'text-[#89B4FA]',
    image: '/images/islands/island_cs.png',
    buildingImage: '/images/buildings/coding_tower_2x.png',
    stats: {
      buildings: 4,
      quizzesTailored: 'Adaptive',
      xpMultiplier: '1.5x Logic XP',
    },
  },
  {
    id: 'math',
    name: 'Mathematics',
    academyTitle: 'Math House Sanctuary',
    subject: 'Pure & Applied Math',
    category: 'STEM / Quantitative',
    tagline: 'Conquer rational numbers, equations, quadrilaterals, and algebra.',
    description:
      'Enter the geometric sanctuary where mathematical theorems forge floating architecture. Answer AI-curated equation puzzles to unlock higher architectural tiers.',
    topics: ['Rational Numbers', 'Linear Equations', 'Algebra & Geometry', 'Mensuration'],
    themeColor: '#F2CA50',
    accentBg: 'bg-[#F2CA50]/15',
    borderColor: 'border-[#F2CA50]',
    shadowColor: '#F2CA50',
    textColor: 'text-[#F2CA50]',
    image: '/images/islands/island_math.png',
    buildingImage: '/images/buildings/grand_hall_2x.png',
    stats: {
      buildings: 5,
      quizzesTailored: 'Step-by-step',
      xpMultiplier: '1.4x Focus XP',
    },
  },
  {
    id: 'physics',
    name: 'Physics & Space',
    academyTitle: 'Astronomy & Physics Tower',
    subject: 'Cosmic Mechanics',
    category: 'Natural Sciences',
    tagline: 'Explore astrophysics, mechanics, gravity, and orbital physics.',
    description:
      'Gaze through astral lenses and calculate gravitational forces. Gemini AI generates dynamic analogies to explain quantum phenomena and kinetic simulations.',
    topics: ['Orbital Mechanics', 'Gravitation & Forces', 'Optics & Light', 'Energy Transfer'],
    themeColor: '#89DCEB',
    accentBg: 'bg-[#89DCEB]/15',
    borderColor: 'border-[#89DCEB]',
    shadowColor: '#89DCEB',
    textColor: 'text-[#89DCEB]',
    image: '/images/islands/island_physics.png',
    buildingImage: '/images/buildings/astronomy_tower_2x.png',
    stats: {
      buildings: 3,
      quizzesTailored: 'Simulation-based',
      xpMultiplier: '1.6x Cosmic XP',
    },
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    academyTitle: 'Potion & Alchemy Lab',
    subject: 'Chemical Sciences',
    category: 'Natural Sciences',
    tagline: 'Conduct reaction experiments, potion brewing, and molecular synthesis.',
    description:
      'Brew potent concoctions in the bubbling vats of the Alchemy Lab. Learn balancing equations and atomic bonds with conversational AI guidance and audio narration.',
    topics: ['Organic Reactions', 'Atomic Bonds', 'Periodic Trends', 'Thermodynamics'],
    themeColor: '#A6E3A1',
    accentBg: 'bg-[#A6E3A1]/15',
    borderColor: 'border-[#A6E3A1]',
    shadowColor: '#A6E3A1',
    textColor: 'text-[#A6E3A1]',
    image: '/images/islands/island_chemistry.png',
    buildingImage: '/images/buildings/alchemy_lab_2x.png',
    stats: {
      buildings: 4,
      quizzesTailored: 'Experiment-led',
      xpMultiplier: '1.5x Alchemy XP',
    },
  },
  {
    id: 'biology',
    name: 'Biology & Life',
    academyTitle: 'Bio Conservatory',
    subject: 'Life & Ecological Systems',
    category: 'Natural Sciences',
    tagline: 'Discover cellular genetics, ecosystem balance, and organic evolution.',
    description:
      'Explore living bio-domes teeming with flora and fauna. Understand cellular biology, DNA transcription, and ecological trophic cascades with rich storytelling.',
    topics: ['Cellular Genetics', 'Ecosystem Cycles', 'Human Physiology', 'Evolutionary Biology'],
    themeColor: '#94E2D5',
    accentBg: 'bg-[#94E2D5]/15',
    borderColor: 'border-[#94E2D5]',
    shadowColor: '#94E2D5',
    textColor: 'text-[#94E2D5]',
    image: '/images/islands/island_biology.png',
    buildingImage: '/images/buildings/library_2x.png',
    stats: {
      buildings: 3,
      quizzesTailored: 'Scenario-based',
      xpMultiplier: '1.3x Life XP',
    },
  },
  {
    id: 'history',
    name: 'History & Civics',
    academyTitle: 'Royal Archives Hall',
    subject: 'Civilization & Evolution',
    category: 'Humanities',
    tagline: 'Uncover ancient civilizations, societal evolution, and computing history.',
    description:
      'Walk through the historical archives where ancient tomes narrate key epochs of human discovery, philosophical movements, and the lineage of modern civilization.',
    topics: ['Ancient Civilizations', 'History of Computing', 'Civic Systems', 'Global Revolutions'],
    themeColor: '#FFD167',
    accentBg: 'bg-[#FFD167]/15',
    borderColor: 'border-[#FFD167]',
    shadowColor: '#FFD167',
    textColor: 'text-[#FFD167]',
    image: '/images/islands/island_history.png',
    buildingImage: '/images/buildings/history_hall_2x.png',
    stats: {
      buildings: 4,
      quizzesTailored: 'Narrative-driven',
      xpMultiplier: '1.4x Lore XP',
    },
  },
  {
    id: 'arena',
    name: 'PvP Duel Arena',
    academyTitle: 'Challengers Arena',
    subject: 'Academic Showdowns',
    category: 'Competitive & Social',
    tagline: 'Challenge peers, prove mastery in real-time academic speed quizzes.',
    description:
      'The central coliseum where scholars clash in rapid-fire quiz duels. Test your recall under pressure and climb guild rankings across all archipelago disciplines.',
    topics: ['Multi-subject Speed Runs', 'Guild Showdowns', 'Streak Tournaments', 'Leaderboard Clashes'],
    themeColor: '#FAB387',
    accentBg: 'bg-[#FAB387]/15',
    borderColor: 'border-[#FAB387]',
    shadowColor: '#FAB387',
    textColor: 'text-[#FAB387]',
    image: '/images/islands/island_pvp.png',
    buildingImage: '/images/buildings/duel_arena_2x.png',
    stats: {
      buildings: 2,
      quizzesTailored: 'Speed & Accuracy',
      xpMultiplier: '2.0x Duel XP',
    },
  },
];

export const GAMEPLAY_STEPS: GameplayStep[] = [
  {
    step: '01',
    title: 'EXPLORE',
    badge: 'WORLD NAVIGATION',
    description: 'Travel through magical floating subject worlds in real-time 2D RPG exploration.',
    detail:
      'Control your scholar character across dynamic Flame-engine archipelago realms with lush pixel environments, hidden chests, and realm portals.',
    color: '#89B4FA',
    icon: 'Compass',
  },
  {
    step: '02',
    title: 'DISCOVER',
    badge: 'INTERACTIVE ACADEMY',
    description: 'Find subject towers, laboratories, historical archives, and quest-giving NPCs.',
    detail:
      'Each building represents concrete curriculum subjects. Approaching a building activates localized academy research and customized learning modules.',
    color: '#F2CA50',
    icon: 'Sparkles',
  },
  {
    step: '03',
    title: 'LEARN',
    badge: 'AI EXPLANATIONS & AUDIO',
    description: 'Receive personalized Gemini AI conceptual explanations with ElevenLabs narration.',
    detail:
      'Zero fluff: 1-minute high-impact conceptual breakdowns packed with real-world analogies, supported by lifelike voice narration tailored to your comprehension level.',
    color: '#CBA6F7',
    icon: 'Brain',
  },
  {
    step: '04',
    title: 'CHALLENGE',
    badge: 'ADAPTIVE QUIZZING',
    description: 'Answer AI-generated multi-choice questions custom-built around the topic.',
    detail:
      '4 tailored multiple-choice challenges verify your retention. Instant feedback explains why correct answers work, cementing deep understanding.',
    color: '#FAB387',
    icon: 'Target',
  },
  {
    step: '05',
    title: 'PROGRESS',
    badge: 'WORLD EVOLUTION',
    description: 'Turn learning mastery into visible building upgrades, Focus XP, and inventory loot.',
    detail:
      'Correct answers grant Focus XP that visibly upgrades building architecture (Level 1 → Level 3), unlocks arcane robes, wands, potions, and boosts guild rank.',
    color: '#A6E3A1',
    icon: 'Trophy',
  },
];

export const GAME_FEATURES: GameFeature[] = [
  {
    id: 'flame-engine',
    title: '2D Flame Game Engine',
    tag: 'EXPLORATION',
    description:
      'Tactile on-screen RPG controls, responsive character movement, smooth camera tracking, and animated tilemaps.',
    icon: 'Gamepad2',
    color: '#89B4FA',
    highlight: '60 FPS Smooth Movement',
  },
  {
    id: 'focus-xp',
    title: 'Focus XP & Academy Upgrades',
    tag: 'PROGRESSION',
    description:
      'Your knowledge shapes the environment. Level up your towers from quaint wooden lodges to towering arcane citadels.',
    icon: 'Building2',
    color: '#F2CA50',
    highlight: 'Tiered Building Evolution',
  },
  {
    id: 'inventory-gear',
    title: 'RPG Inventory & Artifacts',
    tag: 'CUSTOMIZATION',
    description:
      'Equip mystical robes, celestial wands, alchemy potions, protective shields, and ancient lore scrolls earned through quiz streaks.',
    icon: 'Backpack',
    color: '#CBA6F7',
    highlight: '6 Item Categories',
  },
  {
    id: 'instant-streaming',
    title: 'Sub-1.5s AI Generation',
    tag: 'ARCHITECTURE',
    description:
      'Asynchronous streaming architecture serves instant AI text explanations (~1.5s) while voice audio synthesizes seamlessly in background.',
    icon: 'Zap',
    color: '#FAB387',
    highlight: 'No UI Stutter / Timeouts',
  },
  {
    id: 'multi-voice',
    title: 'ElevenLabs Voice Narration',
    tag: 'AUDIO IMMERSION',
    description:
      'Natural, expressive character voiceovers for cinematic intro letters, subject lessons, and quiz questions for auditory learners.',
    icon: 'Volume2',
    color: '#94E2D5',
    highlight: 'Studio-Grade TTS',
  },
  {
    id: 'guild-social',
    title: 'Guild Halls & Scholar Duels',
    tag: 'COMMUNITY',
    description:
      'Join scholar orders like the Order of Arcanists, compare district mastery with peers, and share study streaks with friends.',
    icon: 'Users2',
    color: '#A6E3A1',
    highlight: 'Real-time Guild Sync',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'hero-island',
    title: 'Live Math Academy Realm',
    category: 'islands',
    description: 'Live in-game screenshot showing the full circular subject island with academies, towers, and the central spawn portal.',
    image: '/images/in_game_world_gameplay.png',
    badge: 'LIVE GAMEPLAY',
    badgeColor: '#F2CA50',
  },
  {
    id: 'cs-spire',
    title: 'Coding Tower Spire',
    category: 'buildings',
    description: '16-bit pixel art academy building where programming logic and algorithms are forged.',
    image: '/images/buildings/coding_tower_2x.png',
    badge: 'LEVEL 3 TOWER',
    badgeColor: '#89B4FA',
  },
  {
    id: 'astronomy-building',
    title: 'Astronomy & Physics Observatory',
    category: 'buildings',
    description: 'Equipped with celestial telescope domes and orbital calculation runestones.',
    image: '/images/buildings/astronomy_tower_2x.png',
    badge: 'LEVEL 3 OBSERVATORY',
    badgeColor: '#89DCEB',
  },
  {
    id: 'alchemy-lab-building',
    title: 'Potion & Chemistry Lab',
    category: 'buildings',
    description: 'Chiseled stone laboratory containing boiling distillation tubes and reaction cauldrons.',
    image: '/images/buildings/alchemy_lab_2x.png',
    badge: 'LEVEL 3 LAB',
    badgeColor: '#A6E3A1',
  },
  {
    id: 'grand-hall-building',
    title: 'Mathematics Grand Hall',
    category: 'buildings',
    description: 'The monumental core academy building with golden geometric arches.',
    image: '/images/buildings/grand_hall_2x.png',
    badge: 'CENTRAL CITADEL',
    badgeColor: '#F2CA50',
  },
  {
    id: 'duel-arena-building',
    title: 'Challengers Duel Arena',
    category: 'buildings',
    description: 'The high-stakes coliseum where scholars engage in head-to-head academic duels.',
    image: '/images/buildings/duel_arena_2x.png',
    badge: 'PVP ARENA',
    badgeColor: '#FAB387',
  },
  {
    id: 'item-wand',
    title: 'Arcane Scholar Wand',
    category: 'items',
    description: 'Channel focus energy to double XP gain on difficult STEM quizzes.',
    image: '/images/items/pixel_wand.jpg',
    badge: 'EQUIPMENT',
    badgeColor: '#CBA6F7',
  },
  {
    id: 'item-potion',
    title: 'Elixir of Clarity',
    category: 'items',
    description: 'Alchemy potion that grants hint reveal runes during quiz challenges.',
    image: '/images/items/pixel_potion.jpg',
    badge: 'CONSUMABLE',
    badgeColor: '#A6E3A1',
  },
  {
    id: 'item-shield',
    title: 'Aegis of Retention',
    category: 'items',
    description: 'Protects player daily study streaks even when taking a scheduled rest day.',
    image: '/images/items/pixel_shield.jpg',
    badge: 'DEFENSE',
    badgeColor: '#F2CA50',
  },
];

export const SOCIAL_STATS: SocialStat[] = [
  {
    label: 'Order of Arcanists',
    value: 'Guild System',
    sub: 'Collaborative study orders with shared guild weekly XP milestones.',
  },
  {
    label: 'District Mastery',
    value: 'Live Progress',
    sub: 'Compare subject mastery across Math, Physics, and CS with classmates.',
  },
  {
    label: 'Realtime Scholar Chat',
    value: 'In-Game Social',
    sub: 'Coordinate study sessions and quiz duel challenges directly in guild halls.',
  },
  {
    label: 'Streak Multipliers',
    value: 'Daily Quests',
    sub: 'Maintain continuous learning streaks for bonus building upgrade points.',
  },
];
