import { profile } from './portfolioData'

export type ProjectCaseStudyId = 'AI-ChatBotApp' | 'Spendly' | 'IV-Editor'

export type ArchitectureLayer = 'experience' | 'state' | 'service' | 'data'

export interface ArchitectureFlowNode {
  title: string
  description: string
  layer: ArchitectureLayer
}

export interface EngineeringHighlight {
  title: string
  challenge: string
  solution: string
}

export interface ProjectCaseStudy {
  id: ProjectCaseStudyId
  name: string
  eyebrow: string
  problemStatement: string
  productVision: string
  solutionOverview: string
  architectureFlow: ArchitectureFlowNode[]
  engineeringHighlights: EngineeringHighlight[]
  techStack: string[]
  githubUrl?: string
  apkSize: string
  apkDownloadUrl?: string
  expoPreviewUrl?: string
}

export const projectCaseStudies: Record<ProjectCaseStudyId, ProjectCaseStudy> = {
  'IV-Editor': {
    id: 'IV-Editor', name: 'I&V Editor', eyebrow: 'AI · NATIVE MEDIA · AR',
    problemStatement: 'Creative editing often requires switching between separate photo, video and AI tools.',
    productVision: 'Bring essential creative workflows together in a mobile-first editing studio with clear controls and responsive feedback.',
    solutionOverview: 'An Android-first React Native project in active development, combining photo and video editing interfaces with native media processing and AI-assisted workflows. Release stability and AR permission handling are still being validated.',
    architectureFlow: [
      { title: 'React Native UI', description: 'Photo, video and camera screens with editing controls.', layer: 'experience' },
      { title: 'Editing workflow', description: 'Selection, adjustments, model readiness and processing feedback.', layer: 'state' },
      { title: 'Native processing', description: 'Android media integrations, FFmpeg, ONNX Runtime and camera tooling.', layer: 'service' },
      { title: 'Media output', description: 'Local media selection, editing results and export workflows.', layer: 'data' },
    ],
    engineeringHighlights: [
      { title: 'Native media integration', challenge: 'Complex media operations need more than a JavaScript-only interface.', solution: 'Integrate native Android processing with React Native editing screens.' },
      { title: 'AI model readiness', challenge: 'Large model downloads can interrupt the creative flow.', solution: 'Design automatic model acquisition and explicit readiness and progress states.' },
      { title: 'Camera and release reliability', challenge: 'Permissions and optimized release builds require device-level testing.', solution: 'Validate camera permission handling and diagnose startup behavior separately from debug builds.' },
    ],
    techStack: ['React Native CLI', 'TypeScript', 'Android', 'ONNX Runtime', 'FFmpeg', 'CameraX', 'AdMob'],
    apkSize: '',
  },
  'AI-ChatBotApp': {
    id: 'AI-ChatBotApp',
    name: 'AI-ChatBotApp',
    eyebrow: 'AI · MOBILE PRODUCT',
    problemStatement:
      'AI chat and image creation can feel fragmented when assistants, conversation history, and long-running generation each behave like separate experiences.',
    productVision:
      'Make helpful, creative AI feel like one continuous mobile companion: choose an assistant, keep your context, and move naturally between chat and images.',
    solutionOverview:
      'AI-ChatBotApp brings multiple Gemini-powered assistants, persistent conversations, clear image-generation progress, and carefully placed AdMob into one React Native app.',
    architectureFlow: [
      {
        title: 'React Native UI',
        description: 'Chat, assistant selection, and image-creation screens.',
        layer: 'experience',
      },
      {
        title: 'Assistant state',
        description: 'Keep the active assistant and conversation context organized.',
        layer: 'state',
      },
      {
        title: 'Gemini API',
        description: 'Route chat and image-generation requests to the AI service.',
        layer: 'service',
      },
      {
        title: 'History & monetization',
        description: 'Preserve chat history and keep AdMob placements outside core chat actions.',
        layer: 'data',
      },
    ],
    engineeringHighlights: [
      {
        title: 'Independent assistant conversations',
        challenge: 'Switching assistant personas should not mix up their conversation histories.',
        solution: 'Organize assistant and conversation state so each assistant can resume its own persistent chat context.',
      },
      {
        title: 'Async image generation',
        challenge: 'Image generation takes longer than a typical chat response and needs clear feedback.',
        solution: 'Represent the request with explicit progress and completion states so users know when generation is underway and ready.',
      },
      {
        title: 'Ads without interrupting chat',
        challenge: 'Monetization should not compete with composing or reading a conversation.',
        solution: 'Place AdMob in supporting surfaces rather than interrupting the primary chat interaction.',
      },
    ],
    techStack: ['React Native', 'TypeScript', 'Gemini API', 'AdMob'],
    githubUrl: `${profile.github}/AI-ChatBotApp`,
    apkSize: '34 MB',
    apkDownloadUrl: 'https://github.com/muhammadbilawalasif1234-spec/AI-ChatBotApp/releases/download/v1.0.0/app-arm64-v8a-release.apk',
  },
  Spendly: {
    id: 'Spendly',
    name: 'Spendly',
    eyebrow: 'FINTECH · EXPENSE TRACKER',
    problemStatement:
      'Tracking daily expenses across accounts and currencies can make it difficult to understand balances, review activity, and spot spending patterns in one place.',
    productVision:
      'Give people a calm, reliable way to understand their money across accounts, without making everyday expense tracking feel like accounting.',
    solutionOverview:
      'Spendly combines account and transaction entry, ledger views, analytics, Firebase-backed sync, and clear multi-currency upgrade states in a focused mobile experience.',
    architectureFlow: [
      {
        title: 'Mobile screens',
        description: 'Onboarding, accounts, transactions, ledger, and analytics.',
        layer: 'experience',
      },
      {
        title: 'Reusable features',
        description: 'Organize account, category, and transaction interactions into clear flows.',
        layer: 'state',
      },
      {
        title: 'Firebase sync',
        description: 'Keep account and transaction data synchronized with the backend.',
        layer: 'service',
      },
      {
        title: 'Money insights',
        description: 'Present balances, ledger history, analytics, and currency access states.',
        layer: 'data',
      },
    ],
    engineeringHighlights: [
      {
        title: 'Figma to reusable screens',
        challenge: 'Translate detailed designs into a consistent app without duplicating interface patterns.',
        solution: 'Build screens around reusable components and shared interaction patterns to keep the visual system cohesive.',
      },
      {
        title: 'Real-time Firebase sync',
        challenge: 'Account and transaction changes need to stay reflected in the app’s records and summaries.',
        solution: 'Connect the core finance flows to Firebase-backed data sync so updated activity can be reflected across the product.',
      },
      {
        title: 'Multi-currency upgrade states',
        challenge: 'Locked currency options should explain the limitation without derailing the user’s flow.',
        solution: 'Use a focused lock-modal interaction to communicate currency access and guide users toward the upgrade path.',
      },
    ],
    techStack: ['React Native', 'Expo', 'Firebase', 'TypeScript', 'Figma'],
    githubUrl: `${profile.github}/ExpenseTrackerApp`,
    apkSize: '24 MB',
    apkDownloadUrl: 'https://github.com/muhammadbilawalasif1234-spec/Expense-Tracker-App/releases/download/v1.0.0/app-release.apk',
  },
} satisfies Record<ProjectCaseStudyId, ProjectCaseStudy>
