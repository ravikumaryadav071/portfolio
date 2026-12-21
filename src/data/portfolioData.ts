export type CreationCategory =
  | 'vaidik-nari'
  | 'music'
  | 'event-promos'
  | 'wishes';

export type MediaPlatform = 'instagram' | 'youtube';

export interface CreationItem {
  id: string;
  title: string;
  shortLabel: string;
  captionTitle?: string;
  category: CreationCategory;
  categoryLabel: string;
  platform: MediaPlatform;
  channel: string;
  url: string;
  thumbnailUrl: string;
  youtubeId?: string;
  role: string;
  description: string;
  tools: string[];
  aspectHint: 'vertical' | 'landscape' | 'square';
  indexNumber: string;
  visualTone: 'slate' | 'cobalt' | 'indigo' | 'stone' | 'sky' | 'graphite';
}

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  period: string;
  description: string;
  stack: string[];
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
  focus: string;
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  summary: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  note: string;
}

export interface RefereeItem {
  name: string;
  role: string;
  institution: string;
  email: string;
}

export interface WorkflowStage {
  step: string;
  title: string;
  detail: string;
  tools: string;
}

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const RESUME_URL = withBase('assets/aistudio/Ravi_Resume_CC__1__bb1efd74.pdf');

export const PROFILE = {
  name: 'Ravi Kumar',
  statement:
    'Creating spiritual content and learning artificial intelligence, mathematical modelling, software engineering, and scientific computing by the grace of His Holiness Shri Ashutosh Maharaj Ji.',
  location: 'Khanpur, Delhi',
  phone: '+91 9891089774',
  email: 'ravikumaryadav071@gmail.com',
  linkedin: 'http://www.linkedin.com/in/ravi-kumar-853475b2',
  dob: '31 Jan 1993',
};

export const KEY_PROJECTS: ProjectItem[] = [
  {
    id: 'erp-application',
    title: 'Management and planning — an ERP application',
    type: 'Independent Project',
    period: 'June 2024 – Present',
    description:
      'Flutter (Riverpod, TFLite, Google ML Kit, camera) & DRF tech stack with DL features.',
    stack: ['Flutter', 'Riverpod', 'TFLite', 'Google ML Kit', 'DRF', 'Deep Learning'],
    highlights: [
      'Cross-platform mobile client integrating on-device camera workflows with TensorFlow Lite and Google ML Kit.',
      'Django REST Framework backend powering planning, resource management, and deep learning features.',
    ],
  },
  {
    id: 'spatiotemporal-networks',
    title: 'Dynamic evolution patterns in spatiotemporal networks',
    type: 'Independent Project',
    period: 'August 2022 – April 2023',
    description:
      'Deep learning generative algorithm modeling dynamic network interactions using GNNs.',
    stack: ['Python', 'Deep Learning', 'GNNs', 'Generative Modeling'],
    highlights: [
      'Modeled evolving interactions across spatiotemporal graphs using graph neural network architectures.',
      'Explored generative approaches to capture structural changes over time.',
    ],
  },
  {
    id: 'multi-agent-system',
    title: 'Agent Modeling in Multi-Agent System',
    type: 'University Research Seminar',
    period: 'December 2019 – February 2020',
    description: 'Comparative study of planning algorithms for multi-agent systems.',
    stack: ['Multi-Agent Systems', 'Planning Algorithms', 'Research Seminar'],
    highlights: [
      'Conducted during M.Res. studies at Technical University of Ilmenau, Germany.',
      'Compared planning strategies and coordination trade-offs across multi-agent environments.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Tools & Technologies',
    focus: 'Audio, Video & Generative Media',
    items: [
      'Audacity',
      'Suno AI',
      'ElevenLabs',
      'Canva',
      'Google Veo/Omni',
      'Grok Imagine',
      'Kling AI',
      'Clipchamp',
      'Shotcut',
    ],
  },
  {
    category: 'Languages & Frameworks',
    focus: 'Full-Stack & Mobile Engineering',
    items: [
      'Python',
      'Dart',
      'DRF',
      'Flutter',
      'Laravel',
      'PHP',
      'JavaScript',
      'PostgreSQL',
      'MySQL',
    ],
  },
  {
    category: 'Concepts',
    focus: 'Computing & AI Foundations',
    items: ['DBMS', 'Deep Learning', 'Data Structures & Algorithms'],
  },
  {
    category: 'Version Control',
    focus: 'Source & Collaboration',
    items: ['Git', 'Bitbucket'],
  },
];

export const CREATIVE_WORKFLOW: WorkflowStage[] = [
  {
    step: '01',
    title: 'Concept & Script Adaptation',
    detail: 'Shaping narratives and editing scripts into concise short-form visual stories.',
    tools: 'Script Editing · Storyboarding',
  },
  {
    step: '02',
    title: 'Voice & Audio Post-Production',
    detail: 'Generating expressive voiceovers and refining pacing, clarity, and mix levels.',
    tools: 'ElevenLabs · Audacity',
  },
  {
    step: '03',
    title: 'Music & Vocal Generation',
    detail: 'Writing lyrics, composing scores, and iterating AI-assisted songs and themes.',
    tools: 'Suno AI',
  },
  {
    step: '04',
    title: 'Visuals, Motion & Final Edit',
    detail: 'Directing AI video sequences, visual layouts, animated greetings, and crisp cuts.',
    tools: 'Google Veo/Omni · Kling AI · Grok Imagine · Canva · Clipchamp · Shotcut',
  },
];

export const CREATION_ITEMS: CreationItem[] = [
  // Vaidik Nari Series (6 Reels)
  {
    id: 'vaidik-nari-1',
    title: 'Vaidik Nari Series — Reel 1',
    shortLabel: 'Reel 1',
    captionTitle: 'Princess Mallikumari — A Social Experiment Across Kingdoms',
    category: 'vaidik-nari',
    categoryLabel: 'Vaidik Nari Series',
    platform: 'instagram',
    channel: '@djjssantulan',
    url: 'https://www.instagram.com/djjssantulan/reel/DbqjDlsJfHd/',
    thumbnailUrl: withBase('assets/thumbnails/vaidik-nari-1.jpg'),
    role: 'Script editing, voiceover, audio editing & background music',
    description:
      'Edited scripts into short formats, generated voiceovers, managed audio editing in Audacity, and composed/generated background music via Suno AI.',
    tools: ['Audacity', 'Suno AI', 'Voiceover'],
    aspectHint: 'vertical',
    indexNumber: '01',
    visualTone: 'cobalt',
  },
  {
    id: 'vaidik-nari-2',
    title: 'Vaidik Nari Series — Reel 2',
    shortLabel: 'Reel 2',
    captionTitle: 'If Your Present Is Good, Your Past Doesn’t Matter',
    category: 'vaidik-nari',
    categoryLabel: 'Vaidik Nari Series',
    platform: 'instagram',
    channel: '@djjssantulan',
    url: 'https://www.instagram.com/djjssantulan/reel/DaQH5FopnQo/',
    thumbnailUrl: withBase('assets/thumbnails/vaidik-nari-2.jpg'),
    role: 'Script editing, voiceover, audio editing & background music',
    description:
      'Short-form adaptation balancing spoken narration, cleaned Audacity audio layers, and bespoke Suno AI background scoring.',
    tools: ['Audacity', 'Suno AI', 'Voiceover'],
    aspectHint: 'vertical',
    indexNumber: '02',
    visualTone: 'slate',
  },
  {
    id: 'vaidik-nari-3',
    title: 'Vaidik Nari Series — Reel 3',
    shortLabel: 'Reel 3',
    captionTitle: 'Women Together Can Make a Difference',
    category: 'vaidik-nari',
    categoryLabel: 'Vaidik Nari Series',
    platform: 'instagram',
    channel: '@djjssantulan',
    url: 'https://www.instagram.com/djjssantulan/reel/DZrv8B_JNjk/',
    thumbnailUrl: withBase('assets/thumbnails/vaidik-nari-3.jpg'),
    role: 'Script editing, voiceover, audio editing & background music',
    description:
      'Part of the Vaidik Nari reel sequence combining tightened scripting, vocal synthesis, and atmospheric AI-assisted composition.',
    tools: ['Audacity', 'Suno AI', 'Voiceover'],
    aspectHint: 'vertical',
    indexNumber: '03',
    visualTone: 'indigo',
  },
  {
    id: 'vaidik-nari-4',
    title: 'Vaidik Nari Series — Reel 4',
    shortLabel: 'Reel 4',
    captionTitle: 'Reclaiming Strength & New Beginnings',
    category: 'vaidik-nari',
    categoryLabel: 'Vaidik Nari Series',
    platform: 'instagram',
    channel: '@djjssantulan',
    url: 'https://www.instagram.com/djjssantulan/reel/DY1QbrNp2NY/',
    thumbnailUrl: withBase('assets/thumbnails/vaidik-nari-4.jpg'),
    role: 'Script editing, voiceover, audio editing & background music',
    description:
      'Crafted narration flow and layered background music produced in Suno AI with careful audio editing inside Audacity.',
    tools: ['Audacity', 'Suno AI', 'Voiceover'],
    aspectHint: 'vertical',
    indexNumber: '04',
    visualTone: 'sky',
  },
  {
    id: 'vaidik-nari-5',
    title: 'Vaidik Nari Series — Reel 5',
    shortLabel: 'Reel 5',
    captionTitle: 'Centuries Before Trolling & Cancel Culture',
    category: 'vaidik-nari',
    categoryLabel: 'Vaidik Nari Series',
    platform: 'instagram',
    channel: '@djjssantulan',
    url: 'https://www.instagram.com/djjssantulan/reel/DYRN180JPWB/',
    thumbnailUrl: withBase('assets/thumbnails/vaidik-nari-5.jpg'),
    role: 'Script editing, voiceover, audio editing & background music',
    description:
      'Edited script into a focused vertical reel supported by clean voiceover production and tailored musical accompaniment.',
    tools: ['Audacity', 'Suno AI', 'Voiceover'],
    aspectHint: 'vertical',
    indexNumber: '05',
    visualTone: 'stone',
  },
  {
    id: 'vaidik-nari-6',
    title: 'Vaidik Nari Series — Reel 6',
    shortLabel: 'Reel 6',
    captionTitle: 'Explaining Something Important Without Overthinking',
    category: 'vaidik-nari',
    categoryLabel: 'Vaidik Nari Series',
    platform: 'instagram',
    channel: '@djjssantulan',
    url: 'https://www.instagram.com/djjssantulan/reel/DXtGF-EiXgF/',
    thumbnailUrl: withBase('assets/thumbnails/vaidik-nari-6.jpg'),
    role: 'Script editing, voiceover, audio editing & background music',
    description:
      'Concluding reel listed in the Vaidik Nari series featuring short-format script adaptation, voiceover generation, and Suno AI scoring.',
    tools: ['Audacity', 'Suno AI', 'Voiceover'],
    aspectHint: 'vertical',
    indexNumber: '06',
    visualTone: 'graphite',
  },
  {
    id: 'vaidik-nari-7',
    title: 'Vaidik Nari Series — Reel 7',
    shortLabel: 'Reel 7',
    captionTitle: 'Queen Velu Nachiyar — Pioneer of India’s Freedom Struggle',
    category: 'vaidik-nari',
    categoryLabel: 'Vaidik Nari Series',
    platform: 'instagram',
    channel: '@djjssantulan',
    url: 'https://www.instagram.com/reel/De02A-mJxXr/',
    thumbnailUrl: withBase('assets/thumbnails/vaidik-nari-7.jpg'),
    role: 'Script editing for short format, visual generation, text animation, video editing, AI voiceover, background music composition via Suno AI and audio editing in Audacity',
    description:
      'Script editing for short format, visual generation, text animation, video editing, AI voiceover, background music composition via Suno AI and audio editing in Audacity.',
    tools: [
      'Script Editing',
      'Visual Generation',
      'Text Animation',
      'Video Editing',
      'AI Voiceover',
      'Suno AI',
      'Audacity',
    ],
    aspectHint: 'vertical',
    indexNumber: '07',
    visualTone: 'cobalt',
  },

  // Music Composition & Song Generation (3 YouTube Tracks)
  {
    id: 'music-track-1',
    title: 'Bhole Ka Nasha | Om Namah Shivay (Track 1)',
    shortLabel: 'Track 1',
    captionTitle: 'Bhole Ka Nasha | Om Namah Shivay | Devotional Rap',
    category: 'music',
    categoryLabel: 'Music Composition & Song Generation',
    platform: 'youtube',
    channel: 'YPSS Originals · YouTube',
    url: 'https://youtu.be/MvQ0nSsJ7Cc?si=6CvJRAft7s-M2vmr',
    thumbnailUrl: withBase('assets/thumbnails/music-track-1.jpg'),
    youtubeId: 'MvQ0nSsJ7Cc',
    role: 'Written, composed, and generated',
    description:
      'Original AI-assisted song and vocals written, composed, and generated end to end.',
    tools: ['Songwriting', 'Suno AI', 'Vocal Production'],
    aspectHint: 'landscape',
    indexNumber: '01',
    visualTone: 'cobalt',
  },
  {
    id: 'music-track-2',
    title: 'Guru Bin Kon Lagave Par (Track 2)',
    shortLabel: 'Track 2',
    captionTitle: 'Guru Bin Kon Lagave Par | The Soul of Bharat',
    category: 'music',
    categoryLabel: 'Music Composition & Song Generation',
    platform: 'youtube',
    channel: 'YPSS Originals · YouTube',
    url: 'https://youtu.be/qnh868W1DLg?si=AIuGWCZNL-YglvLd',
    thumbnailUrl: withBase('assets/thumbnails/music-track-2.jpg'),
    youtubeId: 'qnh868W1DLg',
    role: 'Written, composed, and generated',
    description:
      'Original AI-assisted music and vocal arrangement written, composed, and generated.',
    tools: ['Songwriting', 'Suno AI', 'Vocal Production'],
    aspectHint: 'landscape',
    indexNumber: '02',
    visualTone: 'indigo',
  },
  {
    id: 'music-track-3',
    title: 'Kyun Na Sooraj Bane Tu Aye Tare (Track 3)',
    shortLabel: 'Track 3',
    captionTitle: 'Kyun Na Sooraj Bane Tu Aye Tare | YPSS',
    category: 'music',
    categoryLabel: 'Music Composition & Song Generation',
    platform: 'youtube',
    channel: 'YPSS · YouTube',
    url: 'https://youtu.be/mqgCLGZGQEg?si=B_9dJsd_seLU3Jc3',
    thumbnailUrl: withBase('assets/thumbnails/music-track-3.jpg'),
    youtubeId: 'mqgCLGZGQEg',
    role: 'Composed and generated from provided lyrics',
    description:
      'Musical composition and AI-assisted vocal generation developed from provided lyrics.',
    tools: ['Composition', 'Suno AI', 'Arrangement'],
    aspectHint: 'landscape',
    indexNumber: '03',
    visualTone: 'slate',
  },

  // Event Promos & Video Production (2 Reels)
  {
    id: 'event-promo-reel',
    title: 'Event Promo Reel',
    shortLabel: 'Event Promo Reel',
    captionTitle: 'Do Women Really Need Empowerment?',
    category: 'event-promos',
    categoryLabel: 'Event Promos & Video Production',
    platform: 'instagram',
    channel: '@djjssantulan',
    url: 'https://www.instagram.com/djjssantulan/reel/DUJD7t2CUXw/',
    thumbnailUrl: withBase('assets/thumbnails/event-promo-reel.jpg'),
    role: 'AI drama generation & video editing',
    description: 'Drama generated using Google Veo, edited in Clipchamp.',
    tools: ['Google Veo', 'Clipchamp'],
    aspectHint: 'landscape',
    indexNumber: '01',
    visualTone: 'cobalt',
  },
  {
    id: 'theme-reel',
    title: 'Theme Reel',
    shortLabel: 'Theme Reel',
    captionTitle: 'TEASER | Vilakshan Yoga with DJJS | International Day of Yoga',
    category: 'event-promos',
    categoryLabel: 'Event Promos & Video Production',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DZZ98stS03z/',
    thumbnailUrl: withBase('assets/thumbnails/theme-reel.jpg'),
    role: 'Theme song generation with iterative feedback',
    description: 'Generated theme song refined through iterative feedback cycles.',
    tools: ['Suno AI', 'Iterative Direction'],
    aspectHint: 'landscape',
    indexNumber: '02',
    visualTone: 'graphite',
  },

  // Animated Greetings & Multimedia Wishes (9 Reels)
  {
    id: 'wish-1',
    title: 'Animated Greeting — Wish 1',
    shortLabel: 'Wish 1',
    captionTitle: 'Shubh Chhath Pujan',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DQSzqNbkjJa/',
    thumbnailUrl: withBase('assets/thumbnails/wish-1.jpg'),
    role: 'Concept, writing, design, animation, editing, and music composition',
    description:
      'Complete end-to-end multimedia greeting covering concept, writing, visual design, animation, editing, and original music composition.',
    tools: ['Concept', 'Writing', 'Design', 'Animation', 'Editing', 'Music'],
    aspectHint: 'square',
    indexNumber: '01',
    visualTone: 'cobalt',
  },
  {
    id: 'wish-2',
    title: 'Animated Greeting — Wish 2',
    shortLabel: 'Wish 2',
    captionTitle: 'Maharana Pratap Jayanti',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DZqeGj6yJwH/',
    thumbnailUrl: withBase('assets/thumbnails/wish-2.jpg'),
    role: 'Animation, video editing, and original music',
    description: 'Animated multimedia wish combining video editing and original generated music.',
    tools: ['Animation', 'Video Editing', 'Original Music'],
    aspectHint: 'square',
    indexNumber: '02',
    visualTone: 'indigo',
  },
  {
    id: 'wish-3',
    title: 'Animated Greeting — Wish 3',
    shortLabel: 'Wish 3',
    captionTitle: 'Independence Day Special — Blessed to Be Born in Bharat',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DcCZCGuhDdy/',
    thumbnailUrl: withBase('assets/thumbnails/wish-3.jpg'),
    role: 'Animation, video editing, and original music',
    description: 'Animated multimedia wish combining video editing and original generated music.',
    tools: ['Animation', 'Video Editing', 'Original Music'],
    aspectHint: 'square',
    indexNumber: '03',
    visualTone: 'sky',
  },
  {
    id: 'wish-4',
    title: 'Animated Greeting — Wish 4',
    shortLabel: 'Wish 4',
    captionTitle: 'Lord Jagannath Rath Yatra',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/Da1JIiJS_dn/',
    thumbnailUrl: withBase('assets/thumbnails/wish-4.jpg'),
    role: 'Animation, video editing, and original music',
    description: 'Animated multimedia wish combining video editing and original generated music.',
    tools: ['Animation', 'Video Editing', 'Original Music'],
    aspectHint: 'square',
    indexNumber: '04',
    visualTone: 'slate',
  },
  {
    id: 'wish-5',
    title: 'Animated Greeting — Wish 5',
    shortLabel: 'Wish 5',
    captionTitle: 'Divya Guru — Bestower of Brahmgyan',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DbWoF2XOZic/',
    thumbnailUrl: withBase('assets/thumbnails/wish-5.jpg'),
    role: 'Video animation and editing',
    description: 'Animated greeting produced through motion sequencing and video editing.',
    tools: ['Video Animation', 'Video Editing'],
    aspectHint: 'square',
    indexNumber: '05',
    visualTone: 'stone',
  },
  {
    id: 'wish-6',
    title: 'Animated Greeting — Wish 6',
    shortLabel: 'Wish 6',
    captionTitle: 'Shri Ram Navami — Pure Hearts',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DWUwyxCyeNY/',
    thumbnailUrl: withBase('assets/thumbnails/wish-6.jpg'),
    role: 'Video animation and editing',
    description: 'Animated greeting produced through motion sequencing and video editing.',
    tools: ['Video Animation', 'Video Editing'],
    aspectHint: 'square',
    indexNumber: '06',
    visualTone: 'graphite',
  },
  {
    id: 'wish-7',
    title: 'Animated Greeting — Wish 7',
    shortLabel: 'Wish 7',
    captionTitle: 'Ganga Dussehra — The Divine Descent of Maa Ganga',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DYvsbAZSGwZ/',
    thumbnailUrl: withBase('assets/thumbnails/wish-7.jpg'),
    role: 'Visual design, animation, and video editing',
    description: 'Visual design, animation choreography, and video editing for multimedia greeting.',
    tools: ['Visual Design', 'Animation', 'Video Editing'],
    aspectHint: 'square',
    indexNumber: '07',
    visualTone: 'cobalt',
  },
  {
    id: 'wish-8',
    title: 'Animated Greeting — Wish 8',
    shortLabel: 'Wish 8',
    captionTitle: 'Buddha Purnima Special — Mahatma Buddha’s Triple Truth',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DXxcvJBSyI2/',
    thumbnailUrl: withBase('assets/thumbnails/wish-8.jpg'),
    role: 'Visual design, animation, and video editing',
    description: 'Visual design, animation choreography, and video editing for multimedia greeting.',
    tools: ['Visual Design', 'Animation', 'Video Editing'],
    aspectHint: 'square',
    indexNumber: '08',
    visualTone: 'indigo',
  },
  {
    id: 'wish-9',
    title: 'Animated Greeting — Wish 9',
    shortLabel: 'Wish 9',
    captionTitle: 'Bhartiya Nav Varsh — A New Beginning',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/djjsworld/reel/DWCvFOmEh3d/',
    thumbnailUrl: withBase('assets/thumbnails/wish-9.jpg'),
    role: 'Visual design, animation, and video editing',
    description: 'Visual design, animation choreography, and video editing for multimedia greeting.',
    tools: ['Visual Design', 'Animation', 'Video Editing'],
    aspectHint: 'square',
    indexNumber: '09',
    visualTone: 'slate',
  },
  {
    id: 'wish-10',
    title: 'Animated Greeting — Wish 10',
    shortLabel: 'Wish 10',
    captionTitle: 'Shri Ram — Epitome of Righteousness (Diwali Special)',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/reel/DfdQmgJSVoG/',
    thumbnailUrl: withBase('assets/thumbnails/wish-10.jpg'),
    role: 'Visual animation and background music',
    description: 'Animated multimedia wish combining visual animation and background music.',
    tools: ['Visual Animation', 'Background Music'],
    aspectHint: 'square',
    indexNumber: '10',
    visualTone: 'cobalt',
  },
  {
    id: 'wish-11',
    title: 'Animated Greeting — Wish 11',
    shortLabel: 'Wish 11',
    captionTitle: 'Timeless Teachings of Shrimad Bhagwat Gita',
    category: 'wishes',
    categoryLabel: 'Animated Greetings & Multimedia Wishes',
    platform: 'instagram',
    channel: '@djjsworld',
    url: 'https://www.instagram.com/reel/DhJZ7wlSw2a/',
    thumbnailUrl: withBase('assets/thumbnails/wish-11.jpg'),
    role: 'Visual animation and background music',
    description: 'Animated multimedia wish combining visual animation and background music.',
    tools: ['Visual Animation', 'Background Music'],
    aspectHint: 'square',
    indexNumber: '11',
    visualTone: 'indigo',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Outlier AI',
    location: 'Remote',
    role: 'RLHF',
    period: 'October 2024 – Present',
    summary: 'Mathematics expert for reasoning model training through RLHF.',
  },
  {
    company: 'BigFoot Retail Solutions Pvt. Ltd.',
    location: 'Delhi',
    role: 'Software Engineer',
    period: 'August 2017 – September 2019',
    summary: 'Development of REST APIs, jobs, chatbot extensions and web services.',
  },
  {
    company: 'Cureinstant Technology Pvt. Ltd.',
    location: 'Delhi',
    role: 'PHP Developer',
    period: 'October 2016 – May 2017',
    summary:
      'Development of user role management, appointment management system, push services and notifications.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Technical University of Ilmenau, Germany',
    degree: 'M.Res. in Computer and Systems Engineering',
    period: '2019 – 2020',
    note: 'Average grade 1.43 (Partially Complete)',
  },
  {
    institution: 'GGSIPU, Delhi',
    degree: 'B.Tech. in ECE',
    period: '2011 – 2015',
    note: 'First Class Division (CPI 73.62/100)',
  },
];

export const CERTIFICATIONS: string[] = [
  'Deep Learning Specialisation',
  'Flutter & Dart - Complete Guide',
  'Intro to Graph Theory',
  'Math for Machine Learning',
];

export const REFEREES: RefereeItem[] = [
  {
    name: 'Prof Dr Patrick Mäder',
    role: 'Professor',
    institution: 'TUI',
    email: 'patrick.maeder@tu-ilmenau.de',
  },
  {
    name: 'Dr Nidhi Sindhwani',
    role: 'Assistant Professor',
    institution: 'Amity University',
    email: 'nsindhwani@amity.edu',
  },
];

export const CREATION_CATEGORIES: { id: 'all' | CreationCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Works', count: CREATION_ITEMS.length },
  {
    id: 'vaidik-nari',
    label: 'Vaidik Nari Series',
    count: CREATION_ITEMS.filter((i) => i.category === 'vaidik-nari').length,
  },
  {
    id: 'music',
    label: 'Music & Songs',
    count: CREATION_ITEMS.filter((i) => i.category === 'music').length,
  },
  {
    id: 'event-promos',
    label: 'Event Promos',
    count: CREATION_ITEMS.filter((i) => i.category === 'event-promos').length,
  },
  {
    id: 'wishes',
    label: 'Animated Wishes',
    count: CREATION_ITEMS.filter((i) => i.category === 'wishes').length,
  },
];
