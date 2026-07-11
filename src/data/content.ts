export const site = {
  name: 'Odurinde Afolabi',
  tagline: 'Mobile Engineer',
  roles: ['Flutter Expert', 'Native iOS & Android', 'AI-Forward Development', 'Fintech & Banking Apps'],
  email: 'odurindeafolabi@gmail.com',
  phone: '+234-8140397899',
  location: 'Lagos, Nigeria',
  linkedin: 'https://www.linkedin.com/in/odurindeafolabi',
  github: 'https://github.com/OdurindeAfolabi',
  avatar: '/avatar.jpg',
  resumePdf: '/ODURINDE_AFOLABI_RESUME.pdf',
}

export const summary = `Mobile (Flutter) Engineer with 6+ years of experience shipping 10+ high-quality apps for banking, fintech, healthcare, and commerce. Currently building L2U — a travel & shopping commerce platform — at SUPER TRUST in South Korea, with an AI-forward development workflow.`

export const stats = [
  { value: '10+', label: 'Apps shipped' },
  { value: '6+', label: 'Years experience' },
  { value: '4', label: 'Countries worked with' },
]

export const about = `I'm a Mobile Engineer focused on Flutter and native iOS/Android, with a track record of shipping secure, scalable apps for banking, fintech, and commerce. I care about clean architecture, performance, and team practices—code reviews, testing, and mentoring. I currently work at SUPER TRUST (South Korea) on L2U, a travel & shopping commerce platform, and have previously led mobile architecture and feature delivery at PremiumTrust Bank, SalTech, MotoPay, Addosser, and Innovastra.`

export const aboutHighlights = [
  {
    title: 'Mobile-first engineering',
    body: 'Flutter, SwiftUI, and Jetpack Compose — from architecture to App Store & Play Store release.',
    icon: 'phone',
  },
  {
    title: 'AI-forward workflow',
    body: 'I integrate AI tooling across the development lifecycle to ship faster without sacrificing quality.',
    icon: 'spark',
  },
  {
    title: 'Fintech-grade security',
    body: 'Banking apps built to regulatory standards — secure, monitored, and stable in production.',
    icon: 'shield',
  },
  {
    title: 'Ownership & mentorship',
    body: 'Architecture reviews, testing culture, and mentoring — I raise the bar for the whole team.',
    icon: 'users',
  },
]

export const skills = {
  languages: ['Dart', 'Swift', 'Kotlin', 'Java', 'JavaScript', 'Python'],
  frameworks: ['Flutter', 'React Native', 'SwiftUI', 'Jetpack Compose'],
  state: ['Riverpod', 'BLoC', 'Provider', 'RxDart', 'GetX'],
  backend: ['Firebase', 'GraphQL', 'REST', 'SQLite'],
  tools: ['Git', 'GitHub Actions', 'Fastlane', 'Codemagic', 'Figma', 'Android Studio', 'Xcode'],
  concepts: ['Clean Architecture', 'TDD', 'Agile', 'CI/CD', 'Design Patterns'],
}

export const education = {
  school: 'Bowen University',
  degree: 'B.Sc. Computer Science',
  location: 'Osun, Nigeria',
  period: 'Oct 2021',
  highlights: [
    'First Class Honours',
    'Top five best graduating students, Computer Science',
    'Financial Secretary, National Association of Computer Science Students (NACOSS)',
  ],
}

export interface Experience {
  company: string
  role: string
  location: string
  period: string
  current?: boolean
  bullets: string[]
}

export const experiences: Experience[] = [
  {
    company: 'SUPER TRUST (Contract)',
    role: 'App Developer',
    location: 'South Korea · Remote',
    period: 'Apr 2025 – Present',
    current: true,
    bullets: [
      'Core mobile engineer on L2U (l2u.co.kr) — a travel & shopping commerce platform for the Korean market unifying membership-priced hotel/resort booking with integrated shopping across electronics, fashion, beauty, and golf travel.',
      'Drive an AI-forward mobile development workflow, using AI tooling across design-to-code, testing, and review to accelerate delivery while keeping quality high.',
      'Build and maintain the L2U mobile experience end-to-end: architecture, feature delivery, performance, and release management.',
      'Collaborate remotely with a cross-functional Korean team across product, design, and backend to ship on aggressive timelines.',
    ],
  },
  {
    company: 'PremiumTrust Bank',
    role: 'Mobile Engineer',
    location: 'Lagos',
    period: 'Mar 2025 – Apr 2026',
    bullets: [
      'Key role in design, development, and improvement of Blayzz Mobile App and PremiumTrust Mobile App—secure, scalable banking experiences.',
      'Led mobile architecture reviews and implementations (clean architecture, modular design) for maintainability and rapid iteration.',
      'Collaborated with product, backend, QA, and security to align solutions with regulatory and banking standards.',
      'Implemented monitoring, analytics, and crash reporting for stability and UX in production.',
      'Championed code reviews, testing, documentation, and mentoring; contributed to performance and security.',
    ],
  },
  {
    company: 'SalTech',
    role: 'Lead Mobile Engineer',
    location: 'United States',
    period: 'Feb 2024 – Mar 2024',
    bullets: [
      'Led R&D initiatives and architecture reviews for scalable, maintainable mobile applications.',
      'Facilitated strategy sessions with cross-functional teams; implemented rapid prototyping.',
      'Championed code quality and peer reviews; integrated analytics and monitoring.',
    ],
  },
  {
    company: 'MotoPay (Contract)',
    role: 'Mobile Engineer',
    location: 'Lagos, Nigeria',
    period: 'Jan 2024 – Nov 2024',
    bullets: [
      'Spearheaded Flutter + Riverpod architecture, reducing development time for subsequent features by ~30%.',
      'Delivered Connect (social), e-commerce, and payment features; improved performance and reliability.',
      'Integrated third-party APIs and conducted regular code reviews.',
    ],
  },
  {
    company: 'Addosser Investments Limited (Contract)',
    role: 'Mobile Developer',
    location: 'Lagos, Nigeria',
    period: 'Jan 2023 – Dec 2023',
    bullets: [
      'Collaborated on ATLAS DIGITAL BANK; engineered Flutter UX leading to ~50% decrease in app crashes.',
      'Maintained ADDOSSER MFB MOBILE APP for 1,000+ users; ~20% increase in satisfaction, ~15% reduction in abandonment.',
      'Maintained ADDOSSER EXPRESS; ~40% reduction in onboarding time, ~30% increase in customer acquisition.',
      'Standardized coding practices and code reviews; ~30% reduction in bug-related customer queries.',
    ],
  },
  {
    company: 'Innovastra Limited',
    role: 'Mobile Team Lead',
    location: 'United Kingdom & Lagos',
    period: 'Oct 2021 – Feb 2024',
    bullets: [
      'Deployed native Swift apps to production; ~25% increase in engagement, ~15% decrease in crash rate.',
      'Established Flutter + RxDart/Riverpod architecture; ~30% reduction in dev time for new features.',
      'Led testing; 90% readiness for customer engagement; delivered 5 new features, ~40% increase in interaction.',
      'Integrated UI/UX into Flutter; ~50% decrease in user complaints; performance and caching reduced crashes ~30%.',
    ],
  },
  {
    company: 'Idea Konsult - Aptech (Internship)',
    role: 'Junior Mobile Developer',
    location: 'Lagos, Nigeria',
    period: 'Feb 2020 – Oct 2020',
    bullets: [
      'Collaborated with junior and senior developers on 3+ web and mobile projects.',
      'Proficiency in Kotlin for Android; foundational Flutter for cross-platform.',
    ],
  },
]

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  id: string
  name: string
  description: string
  tags: string[]
  appStore?: string
  playStore?: string
  website?: string
  image?: string
  links?: ProjectLink[]
  featured?: boolean
  highlight?: string
}

export const projects: Project[] = [
  {
    id: 'l2u',
    name: 'L2U',
    description:
      'Travel & shopping commerce platform for the Korean market: membership-priced hotel, resort and pension booking worldwide, integrated shopping across electronics, fashion and beauty, golf travel packages, and the SUT rewards currency — one super-app for travel and commerce.',
    tags: ['Flutter', 'Commerce', 'Travel', 'AI-forward'],
    website: 'https://l2u.co.kr',
    image: '/projects/l2u.png',
    featured: true,
    highlight: 'Currently building at SUPER TRUST',
  },
  {
    id: 'blayzz',
    name: 'Blayzz',
    description: 'Financial lifestyle app by PremiumTrust Bank: free transfers, bills payment, buy now pay later, savings, and loyalty rewards.',
    tags: ['Flutter', 'Banking', 'Fintech'],
    appStore: 'https://apps.apple.com/us/app/blayzz/id6469538525',
    playStore: 'https://play.google.com/store/apps/details?id=com.premiumtrust.blayzz',
    image: '/projects/blayzz.jpg',
  },
  {
    id: 'premiumtrust-mobile',
    name: 'PremiumTrust Mobile',
    description: 'Personal and business banking: instant account opening, bills, airtime, intra/interbank transfers, investments, multi-language support.',
    tags: ['Flutter', 'Banking'],
    appStore: 'https://apps.apple.com/ng/app/premiumtrust-mobile/id1645438315',
    playStore: 'https://play.google.com/store/apps/details?id=com.ptb.mobile',
    image: '/projects/premiumtrust-mobile.jpg',
  },
  {
    id: 'atlas-digital',
    name: 'Atlas Digital',
    description: 'Digital bank suite: save & earn, financial management, job portal, bill payments, business tools, loans.',
    tags: ['Flutter', 'Fintech'],
    appStore: 'https://apps.apple.com/us/app/atlas-digital/id1666908814',
    playStore: 'https://play.google.com/store/apps/details?id=com.addosser.atlas',
    image: '/projects/atlas-digital.jpg',
  },
  {
    id: 'addosser-mfb',
    name: 'Addosser MFB Mobile App',
    description: 'Mobile banking for Addosser Microfinance Bank—transfers and banking services for 1,000+ users.',
    tags: ['Flutter', 'Banking'],
    appStore: 'https://apps.apple.com/eg/app/addosser-mfbank/id1274506772',
    image: '/projects/addosser-mfb.png',
  },
  {
    id: 'agapemate',
    name: 'AgapeMate',
    description: 'Christian dating app by SalTech: faith-based matching, profile verification, and private messaging for meaningful connections.',
    tags: ['Flutter', 'Dating', 'Social'],
    appStore: 'https://apps.apple.com/us/app/agapemate/id6503710005',
    playStore: 'https://play.google.com/store/apps/details?id=com.saltech.agape_mate',
    image: '/projects/agapemate.png',
  },
  {
    id: 'innovastra-onecare',
    name: 'Innovastra OneCare',
    description: 'Cloud-based EHR and patient engagement: health records, telemedicine, practice management, and mobile access for healthcare.',
    tags: ['Flutter', 'Healthcare', 'EHR'],
    appStore: 'https://apps.apple.com/app/onecare-platform/id6478546775',
    playStore: 'https://play.google.com/store/apps/details?id=com.psplink.myonecare',
    image: '/projects/innovastra-onecare.jpg',
  },
  {
    id: 'partywithme',
    name: 'PartyWitMe',
    description: 'All-in-one event planning app by SalTech: discover events, create and manage public or private events, book venues and services, invite friends, buy and scan tickets.',
    tags: ['Flutter', 'Events', 'Social'],
    appStore: 'https://apps.apple.com/us/app/partywitme-event-planner/id6740833767',
    playStore: 'https://play.google.com/store/apps/details?id=com.saltech.partywithme',
    image: '/projects/partywithme.png',
  },
]

export const certifications = [
  {
    name: 'IBM DevOps and Software Engineering Professional Certificate',
    url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/R77YQ58U9V74',
    issuer: 'Coursera / IBM',
  },
]

// Add your actual LinkedIn post URLs here. Get the URL by opening a post on LinkedIn and copying the link.
// Example: { slug: 'my-post', title: '...', date: 'Jan 2024', excerpt: '...', tag: 'Flutter', url: 'https://www.linkedin.com/feed/update/urn:li:activity:...' }
export const blogPosts: { slug: string; title: string; date: string; excerpt: string; tag: string; url: string }[] = []
