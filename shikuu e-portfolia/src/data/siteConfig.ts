/**
 * Centralized PixelPave content configuration.
 * Replace any text, contact placeholder, social link, or image path here
 * to customize the entire website without touching layout components.
 */

export type ServiceId =
  | 'graphic-design'
  | 'presentation-design'
  | 'resume-design'
  | 'document-services'
  | 'social-media-services';

export type PortfolioCategory =
  | 'All'
  | 'Instagram Campaigns'
  | 'Posters'
  | 'Presentations'
  | 'Resumes'
  | 'Branding';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  featured?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<PortfolioCategory, 'All'>;
  serviceId: ServiceId;
  sampleLabel: string;
  year: string;
  format: string;
  summary: string;
  highlights: string[];
  palette: string[];
  tools: string;
  slideCount?: number;
}

export interface WhyPillar {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  summary: string;
  outcome: string;
  focusPoints: string[];
}

export const BRAND_CONFIG = {
  name: 'PIXELPAVE',
  tagline: 'Ideas into Impact.',
  footerTagline: 'Turning Ideas Into Impact.',
  heroHeadline: 'We Turn Ideas Into Digital Impact.',
  heroSupportingText:
    'Creative design. Smart solutions. Digital experiences that make your brand stand out.',
  aboutHeading: 'A creative studio built on clarity, craft, and momentum.',
  aboutParagraphs: [
    'PixelPave is an independent creative digital services studio dedicated to helping individuals, startups, entrepreneurs, and growing businesses turn rough concepts into sharp, credible visual communication.',
    'Whether you need a crisp pitch deck before a crucial meeting, cohesive social creatives that stop the scroll, an ATS-friendly resume ready for modern hiring teams, or structured digital documents, every pixel is placed with intent.',
    'We value honest collaboration, thoughtful hierarchy, and dependable turnaround—balancing agency-grade creative direction with straightforward, accessible service.',
  ],
  founderImage: {
    // Replace this path if you wish to swap the founder portrait image.
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_6.58.10_PM_7f0fd925.jpeg',
    alt: 'Founder and Creative Lead of PixelPave',
    roleLine: 'Shikvitha Jonnalagadda',
    studioLine: 'Founder & Creative Lead · PixelPave',
  },
  contactHeading: "Have an Idea? Let's Make It Happen.",
  contactSubheading:
    'Share a quick outline of what you are building. Pick a service, tell us your timeline, and we will prepare a clear next step.',
  contactPlaceholders: {
    email: 'sj0659@srmist.edu.in',
    emailNote: 'Direct studio email for project briefs & quotes',
    phoneDisplay: '+91 91103 96200',
    phoneHref: 'tel:+919110396200',
    whatsappDisplay: '+91 91103 96200',
    whatsappHref: 'https://wa.me/919110396200',
    whatsappNote: 'Call or message directly on WhatsApp',
    responseWindow: 'Typical reply within 1–2 business days',
    availability: 'Accepting graphic, presentation, resume, document, and social projects',
  },
  socialLinks: [
    {
      label: 'Instagram',
      handle: '@shikvi_17',
      href: 'https://www.instagram.com/shikvi_17/',
      external: true,
    },
    {
      label: 'LinkedIn',
      handle: 'in/shikvitha-jonnalagadda',
      href: 'https://www.linkedin.com/in/shikvitha-jonnalagadda',
      external: true,
    },
    {
      label: 'Portfolio',
      handle: 'PixelPave Showcase',
      href: '#portfolio',
      external: false,
    },
    {
      label: 'GitHub',
      handle: '@Jonnalagaddashikvitha',
      href: 'https://github.com/Jonnalagaddashikvitha',
      external: true,
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Why Us', href: '#why-pixelpave' },
  { label: 'Process', href: '#process' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    index: '01',
    title: 'Graphic Design',
    shortTitle: 'Graphic Design',
    description:
      'Visual assets engineered for attention and legibility—social media creatives, Instagram posts, promotional posters, event flyers, digital banners, and crisp thumbnails.',
    deliverables: [
      'Social media creatives & Instagram posts',
      'Promotional posters & flyers',
      'Web banners & campaign headers',
      'Video & content thumbnails',
    ],
    idealFor: 'Cafés, independent brands, event hosts, and creators',
    featured: true,
  },
  {
    id: 'presentation-design',
    index: '02',
    title: 'Presentation Design',
    shortTitle: 'Presentations',
    description:
      'Structured PowerPoint presentations, investor pitch decks, and executive business decks that translate complex ideas into clear, persuasive visual narratives.',
    deliverables: [
      'Startup & investor pitch decks',
      'PowerPoint & slide deck redesigns',
      'Business & strategy presentations',
      'Custom charts, diagrams & master slides',
    ],
    idealFor: 'Startups, founders, educators, and business teams',
    featured: true,
  },
  {
    id: 'resume-design',
    index: '03',
    title: 'Resume Design',
    shortTitle: 'Resume Design',
    description:
      'Modern, ATS-friendly resumes and clean CV formatting built for effortless scanning by both automated hiring systems and human recruiters.',
    deliverables: [
      'ATS-friendly single & dual-column resumes',
      'Executive & graduate CV formatting',
      'Matched cover letter layout',
      'Editable source & crisp PDF exports',
    ],
    idealFor: 'Job seekers, graduates, career switchers, and professionals',
  },
  {
    id: 'document-services',
    index: '04',
    title: 'Document Services',
    shortTitle: 'Documents',
    description:
      'Polished Microsoft Word formatting, accurate PDF conversion, report styling, and structured digital documentation that reads cleanly on screen and in print.',
    deliverables: [
      'Word formatting & style templates',
      'Clean PDF conversion & packaging',
      'Proposals, brochures & reports',
      'Typography, tables & page-flow cleanup',
    ],
    idealFor: 'Entrepreneurs, consultants, students, and small businesses',
  },
  {
    id: 'social-media-services',
    index: '05',
    title: 'Social Media Services',
    shortTitle: 'Social Media',
    description:
      'End-to-end visual content creation, purposeful captions, and practical content planning calendars so your channels stay consistent and on-brand.',
    deliverables: [
      'Monthly visual content creation',
      'On-voice captions & call-to-actions',
      'Structured content planning calendars',
      'Carousel narrative scripting',
    ],
    idealFor: 'Local businesses, personal brands, and emerging labels',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Instagram Campaigns',
  'Posters',
  'Presentations',
  'Resumes',
  'Branding',
];

/**
 * All 10 entries below are original fictional sample concepts created
 * purely as portfolio demonstrations — not completed client engagements.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'solis-roasters',
    title: 'Solis Roasters',
    subtitle: 'Specialty Café Instagram Campaign',
    category: 'Instagram Campaigns',
    serviceId: 'social-media-services',
    sampleLabel: 'Portfolio Demonstration · Fictional Café Concept',
    year: '2026',
    format: '3-Post Carousel Grid · 4:5 Portrait',
    summary:
      'An editorial social launch concept for a fictional small-batch coffee bar. Warm cream typography, single-origin tasting cards, and calm spacing designed to give a local café a cohesive Instagram presence.',
    highlights: [
      'Unified typographic grid across 3 consecutive feed posts',
      'Clean menu highlight card engineered for mobile readability',
      'Paired short-form caption cadence and hashtag structure',
    ],
    palette: ['#2B1B12', '#C58B59', '#F4ECE1', '#141210'],
    tools: 'Grid Layout · Typography · Content Planning',
    slideCount: 3,
  },
  {
    id: 'verve-loom',
    title: 'Verve & Loom',
    subtitle: 'Minimalist Fashion Instagram Campaign',
    category: 'Instagram Campaigns',
    serviceId: 'social-media-services',
    sampleLabel: 'Portfolio Demonstration · Fictional Fashion Concept',
    year: '2026',
    format: 'Editorial Lookbook Series · 4:5 Portrait',
    summary:
      'A seasonal Instagram campaign concept for an imaginary modern knitwear label. High-contrast monochrome framing paired with sculptural garment silhouettes creates a composed, gallery-style retail feed.',
    highlights: [
      'Balanced negative space for instant brand recognition in-feed',
      'Collection teaser, fabric detail, and drop announcement frames',
      'Coordinated story cover direction and link-in-bio phrasing',
    ],
    palette: ['#111114', '#EAE7E1', '#6E5CE6', '#8C8881'],
    tools: 'Campaign Direction · Carousel Layout · Copywriting',
    slideCount: 3,
  },
  {
    id: 'nocturne-bakehouse',
    title: 'Nocturne Bakehouse',
    subtitle: 'Evening Café & Pastry Launch Series',
    category: 'Instagram Campaigns',
    serviceId: 'graphic-design',
    sampleLabel: 'Portfolio Demonstration · Fictional Café Concept',
    year: '2026',
    format: 'Social Launch Pack · 4:5 & Story Frames',
    summary:
      'A midnight-toned visual campaign designed for a fictional late-evening dessert and espresso café. Crisp geometry, warm amber highlights, and disciplined contrast convey atmosphere without clutter.',
    highlights: [
      'Opening hours & signature pairing promotional layout',
      'High-contrast dark aesthetic tailored for evening dining',
      'Reusable caption framework for weekly menu specials',
    ],
    palette: ['#0B1020', '#E3B26F', '#2C2449', '#F5F3EE'],
    tools: 'Graphic Design · Social Templates · Visual Rhythm',
    slideCount: 3,
  },
  {
    id: 'soundform-poster',
    title: 'Soundform Annual 26',
    subtitle: 'Music & Visual Design Festival Poster',
    category: 'Posters',
    serviceId: 'graphic-design',
    sampleLabel: 'Portfolio Demonstration · Original Poster Concept',
    year: '2026',
    format: 'A2 Print & Digital Vertical · 3:4',
    summary:
      'A bold geometric promotional poster built around acoustic wave grids and disciplined Swiss typographic hierarchy. Designed to remain readable from across a street or scaled down as an Instagram story.',
    highlights: [
      'Modular pixel-acoustic waveform constructed on a strict baseline grid',
      'Clear hierarchy for date, venue, and headline callouts',
      'Print-ready CMYK margin discipline paired with vibrant RGB version',
    ],
    palette: ['#0D0B1F', '#7C3AED', '#22D3EE', '#F8FAFC'],
    tools: 'Poster Typography · Vector Geometry · Grid Systems',
  },
  {
    id: 'forma-poster',
    title: 'Forma Architecture Forum',
    subtitle: 'Exhibition & Speaker Series Poster',
    category: 'Posters',
    serviceId: 'graphic-design',
    sampleLabel: 'Portfolio Demonstration · Original Poster Concept',
    year: '2026',
    format: 'A2 Editorial Poster · 3:4',
    summary:
      'An understated exhibition poster celebrating light, proportion, and urban structure. Warm limestone surfaces and razor-thin rule lines let the architectural silhouette anchor the entire sheet.',
    highlights: [
      'Isometric cantilevered structure rendered in crisp vector planes',
      'Structured session schedule block with tabular numerals',
      'Balanced light-ground composition suited for cultural venues',
    ],
    palette: ['#F2EFE9', '#16181F', '#4A5D52', '#C2B7A3'],
    tools: 'Editorial Print · Isometric Vector · Type Hierarchy',
  },
  {
    id: 'kinetix-pitch-deck',
    title: 'Kinetix Pay',
    subtitle: 'Startup Pitch Deck Presentation Sample',
    category: 'Presentations',
    serviceId: 'presentation-design',
    sampleLabel: 'Portfolio Demonstration · Fictional Pitch Deck Sample',
    year: '2026',
    format: '16:9 Widescreen · 4 Interactive Sample Slides',
    summary:
      'A modern startup pitch deck concept demonstrating how PixelPave structures cover storytelling, problem framing, clean vector data charts, and clear milestone roadmaps inside a cohesive slide system.',
    highlights: [
      'Consistent 12-column slide grid with breathable margins',
      'Sample bar & growth trajectory charts designed for instant comprehension',
      'Executive summary layout built for live presenting and PDF reading',
    ],
    palette: ['#090F24', '#7C3AED', '#38BDF8', '#F8FAFC'],
    tools: 'Slide Architecture · Data Visualization · Master Themes',
    slideCount: 4,
  },
  {
    id: 'nordic-grid-deck',
    title: 'Nordic Grid',
    subtitle: 'Annual Strategy Presentation Sample',
    category: 'Presentations',
    serviceId: 'presentation-design',
    sampleLabel: 'Portfolio Demonstration · Fictional Corporate Deck Sample',
    year: '2026',
    format: '16:9 Widescreen · 4 Interactive Sample Slides',
    summary:
      'A refined business strategy presentation concept featuring crisp light-and-dark alternating slides, structured pillar breakdowns, and timeline visuals suited for leadership reviews.',
    highlights: [
      'Alternating contrast slides maintain audience attention across decks',
      'Clean three-pillar framework and phased quarterly roadmap',
      'Accessible type sizing for boardrooms and remote screen-sharing',
    ],
    palette: ['#F4F6FA', '#0F172A', '#3B82F6', '#64748B'],
    tools: 'PowerPoint Styling · Business Diagrams · Hierarchy',
    slideCount: 4,
  },
  {
    id: 'executive-minimal-resume',
    title: 'Executive Minimal CV',
    subtitle: 'Single-Column ATS-Friendly Resume Sample',
    category: 'Resumes',
    serviceId: 'resume-design',
    sampleLabel: 'Portfolio Demonstration · Sample Template (Fictional Profile)',
    year: '2026',
    format: 'A4 / US Letter · Editable Doc & PDF',
    summary:
      'A calm, strictly scannable single-column resume format crafted to pass modern Applicant Tracking Systems cleanly while maintaining refined print typography and effortless whitespace.',
    highlights: [
      'Linear text flow optimized for ATS parsing accuracy',
      'Clear distinction between role, organization, dates, and impact bullets',
      'Generous line-height and printable margin precision',
    ],
    palette: ['#FFFFFF', '#0F172A', '#475569', '#7C3AED'],
    tools: 'ATS Structure · Word/PDF Formatting · Print Typography',
  },
  {
    id: 'modern-split-resume',
    title: 'Product & Creative CV',
    subtitle: 'Modern Structured Resume Sample',
    category: 'Resumes',
    serviceId: 'resume-design',
    sampleLabel: 'Portfolio Demonstration · Sample Template (Fictional Profile)',
    year: '2026',
    format: 'A4 / US Letter · Two-Zone Layout',
    summary:
      'A contemporary resume concept for designers, marketers, and product specialists who need crisp visual polish without sacrificing readability or structured skill indexing.',
    highlights: [
      'Quiet indigo header bar paired with spacious body typography',
      'Clean skills matrix grouped by discipline rather than noisy bars',
      'Balanced one-page rhythm designed for rapid recruiter review',
    ],
    palette: ['#FAFBFD', '#1E1B4B', '#6D28D9', '#64748B'],
    tools: 'CV Layout · Hierarchy Systems · Document Styling',
  },
  {
    id: 'aurelia-branding',
    title: 'Aurelia Studio',
    subtitle: 'Complete Business Branding Concept',
    category: 'Branding',
    serviceId: 'graphic-design',
    sampleLabel: 'Portfolio Demonstration · Fictional Brand Identity Concept',
    year: '2026',
    format: 'Identity Board · Logo, Palette, Type & Stationery',
    summary:
      'A cohesive brand identity concept built for a fictional modern interior & object studio. Demonstrates how a minimal geometric emblem, disciplined color system, typography pairing, and printed collateral work together as one recognizable system.',
    highlights: [
      'Custom geometric monogram inspired by balanced architectural paving',
      'Copyable 4-swatch color architecture with clear light/dark pairing',
      'Business card, letterhead, and social avatar alignment preview',
    ],
    palette: ['#0B1020', '#7C3AED', '#E7DFD1', '#F8FAFC'],
    tools: 'Brand Mark · Color System · Stationery Mockup',
  },
];

export const WHY_PIXPAVE_PILLARS: WhyPillar[] = [
  {
    index: '01',
    title: 'Creative Approach',
    description:
      'Every project begins with fresh thinking tailored to your audience—never recycled templates pushed out with a logo swap.',
  },
  {
    index: '02',
    title: 'Affordable Solutions',
    description:
      'Transparent, practical pricing structured so individuals, students, startups, and small businesses can access agency-level craft.',
  },
  {
    index: '03',
    title: 'Attention to Detail',
    description:
      'Optical alignment, consistent spacing, crisp typography, and spotless formatting turn ordinary deliverables into trustworthy assets.',
  },
  {
    index: '04',
    title: 'Client-Focused Communication',
    description:
      'Direct, jargon-free updates throughout the project so you always know where things stand and feel confident sharing feedback.',
  },
  {
    index: '05',
    title: 'Timely Delivery',
    description:
      'Realistic milestones agreed upfront and respected—so your presentations, launches, and applications are ready right on schedule.',
  },
  {
    index: '06',
    title: 'Commitment to Quality',
    description:
      'Every slide, poster, resume, and document is reviewed carefully across digital screens and print exports before final handoff.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Discover',
    summary:
      'We listen closely to understand your goals, target audience, brand tone, content needs, and deadline.',
    outcome: 'Clear project brief & aligned creative direction.',
    focusPoints: [
      'Project goals & audience clarity',
      'Review of existing content or brand assets',
      'Scope, format, and timeline agreement',
    ],
  },
  {
    index: '02',
    title: 'Plan',
    summary:
      'Before designing a single pixel, we structure the hierarchy, visual mood, slide flow, or content schedule.',
    outcome: 'Structured blueprint ready for visual execution.',
    focusPoints: [
      'Information architecture & copy flow',
      'Typography, grid, and color direction',
      'Draft storyboard or layout outline',
    ],
  },
  {
    index: '03',
    title: 'Create',
    summary:
      'We craft the core design deliverables—combining thoughtful composition, custom visuals, and disciplined spacing.',
    outcome: 'Complete first draft presented for your review.',
    focusPoints: [
      'High-craft visual & typographic execution',
      'Cohesive formatting across every asset',
      'Clean preview shared for easy feedback',
    ],
  },
  {
    index: '04',
    title: 'Refine',
    summary:
      'Your feedback guides focused iterations to sharpen messaging, fine-tune alignment, and polish every detail.',
    outcome: 'Approved, balanced final design.',
    focusPoints: [
      'Structured revision rounds',
      'Contrast, legibility & ATS/export checks',
      'Consistency verification across sizes',
    ],
  },
  {
    index: '05',
    title: 'Deliver',
    summary:
      'We package and hand off organized, print- and web-ready files so you can publish, pitch, or apply immediately.',
    outcome: 'Clean final files ready to put into action.',
    focusPoints: [
      'High-resolution PNG, PDF, PPTX, or DOCX formats',
      'Clearly named, ready-to-share folder structure',
      'Quick usage guidance if needed',
    ],
  },
];
