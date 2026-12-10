export interface Project {
  name: string
  eyebrow: string
  description: string
  stack: string[]
  highlights: string[]
  github: string
  number: string
  accent: 'blue' | 'violet'
  mediaKey: 'AI-ChatBotApp' | 'Spendly'
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  detail: string
  current?: boolean
}

export interface Credential {
  title: string
  issuer: string
  icon: 'award' | 'code'
  issued: string
  credentialId: string
  verificationUrl: string
  copyId?: boolean
}

export interface Education {
  degree: string
  institution: string
  location: string
}

export const profile = {
  name: 'Muhammad Bilawal Asif',
  title: 'React Native & Full-Stack Mobile App Developer',
  location: 'Lahore, Pakistan',
  github: 'https://github.com/muhammadbilawalasif1234-spec',
  linkedin: 'https://www.linkedin.com/in/muhammadbilawalasif',
  email: 'muhammadbilawalasif1234@gmail.com',
  website: 'https://muhammadbilawalasif1234-spec.github.io',
}

export const cvUrl = `${import.meta.env.BASE_URL}Muhammad_Bilawal_Asif_CV.pdf`

export const education: Education = {
  degree: 'Bachelor of Science in Computer Science (BSCS)',
  institution: 'Hajvery University',
  location: 'Lahore',
}

export const projects: Project[] = [
  {
    name: 'AI-ChatBotApp',
    eyebrow: 'AI · MOBILE PRODUCT',
    description:
      'A polished AI companion that brings multiple assistants and image creation into one thoughtful mobile experience.',
    stack: ['React Native', 'TypeScript', 'Gemini API', 'AdMob'],
    highlights: [
      'Multi-assistant chat with persistent conversation history',
      'Image generation flow designed around clear progress states',
      'Non-intrusive AdMob placements that preserve the chat experience',
    ],
    github: `${profile.github}/AI-ChatBotApp`,
    number: '01',
    accent: 'blue',
    mediaKey: 'AI-ChatBotApp',
  },
  {
    name: 'Spendly',
    eyebrow: 'FINTECH · EXPENSE TRACKER',
    description:
      'An expense tracking experience translated from Figma into a responsive, real-time mobile product.',
    stack: ['React Native', 'Expo', 'Firebase', 'TypeScript', 'Figma'],
    highlights: [
      'Pixel-accurate UI implementation with reusable screen architecture',
      'Real-time Firebase data sync and custom onboarding flow',
      'Multi-currency upgrade prompts with considered modal interactions',
    ],
    github: `${profile.github}/ExpenseTrackerApp`,
    number: '02',
    accent: 'violet',
    mediaKey: 'Spendly',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Mobile & frontend',
    skills: ['React Native', 'Expo', 'TypeScript', 'JavaScript (ES6+)', 'Flutter', 'React'],
  },
  {
    category: 'Backend, cloud & AI',
    skills: ['Firebase', 'Gemini API', 'REST APIs', 'Google Mobile Ads'],
  },
  {
    category: 'Design & workflow',
    skills: ['Figma', 'Git', 'GitHub', 'VS Code', 'Android Studio'],
  },
]

export const experience: ExperienceItem[] = [
  {
    role: 'React Native Mobile App Developer',
    company: 'The Game Storm Studios',
    detail: 'CMIT Program · Building polished cross-platform mobile experiences.',
    current: true,
  },
  {
    role: 'React Native & Full-Stack Mobile Developer Intern',
    company: 'Mobligate',
    detail: 'Mobile development · Product UI, application features, and integrations.',
  },
]

export const credentials: Credential[] = [
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Google · Coursera',
    icon: 'award',
    issued: 'Nov 2026',
    credentialId: 'DZKQFRZH5ZA9',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/DZKQFRZH5ZA9',
  },
  {
    title: 'Google Prompting Essentials Specialization',
    issuer: 'Google · Coursera',
    icon: 'award',
    issued: 'Nov 2026',
    credentialId: 'VYAGY65BJB9C',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/specialization/VYAGY65BJB9C',
  },
  {
    title: 'Create Your First Python Program',
    issuer: 'University of Science and Technology (UST) · Coursera',
    icon: 'code',
    issued: 'Nov 2026',
    credentialId: 'REI2SDACQHB8',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/REI2SDACQHB8',
  },
  {
    title: 'Full Stack Development with MERN',
    issuer: 'DigiSkills.pk',
    icon: 'code',
    issued: 'Nov 2026',
    credentialId: 'HDHRZFDMK',
    verificationUrl: 'https://digiskills.pk/verify',
    copyId: true,
  },
  {
    title: 'Mobile Game and App Development',
    issuer: 'DigiSkills.pk',
    icon: 'code',
    issued: 'Nov 2026',
    credentialId: 'EJB766UMK',
    verificationUrl: 'https://digiskills.pk/verify',
    copyId: true,
  },
  {
    title: 'Google Ads AI-Powered Performance Certification',
    issuer: 'Google Skillshop',
    icon: 'award',
    issued: 'Nov 2026',
    credentialId: '199925945',
    verificationUrl: 'https://www.linkedin.com/in/muhammadbilawalasif/details/certifications/',
  },
]
