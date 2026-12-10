import ivHome from '../assets/IV Editor/home.webp'
import ivPhoto from '../assets/IV Editor/imageEditor.webp'
import ivVideo from '../assets/IV Editor/videoEditor.webp'
import ivCamera from '../assets/IV Editor/liveCamera.webp'
import ivSettings from '../assets/IV Editor/Settings.webp'

export interface ProjectImage {
  src: string
  label: string
}

export interface ProjectMedia {
  images: ProjectImage[]
  videoSrc?: string
}

const spendlyImageModules = import.meta.glob('../assets/spendly/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const aiChatbotImageModules = import.meta.glob('../assets/ai-chatbot/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const spendlyVideoModules = import.meta.glob('../assets/spendly/*.{mp4,webm}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const aiChatbotVideoModules = import.meta.glob('../assets/ai-chatbot/*.{mp4,webm}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const spendlyOrder = [
  'splash.png',
  'login.png',
  'register.png',
  'onboarding1.png',
  'onboarding2.png',
  'onboarding3.png',
  'Welcome.png',
  'currencyLocked.png',
  'homescreen.png',
  'accounts.png',
  'recordsscreen.png',
  'statistics.png',
  'ledgerscreen.png',
  'ledgermonthly.png',
  'ledgertotalscreen.png',
  'addAccount.png',
  'editAccount.png',
  'addExpense.png',
  'addIncome.png',
  'addTransfer.png',
  'chooseExpenseCategory.png',
  'addCategory.png',
  'editCategory.png',
  'categories.png',
  'addSubcategory.png',
  'editSubcategory.png',
  'chooseIcon.png',
  'staticticsExpensePeriod.png',
  'statisticsExpenseBar.png',
  'statisticsExpenseBar1.png',
  'statisticsIncome.png',
  'statisticsIncomePeriod.png',
  'statisticsIncomeBar.png',
  'statisticsIncomeBar1.png',
  'ledgerCalender.png',
  'ledgerNote.png',
  'ledgerNoteAdd.png',
  'ledgerNoteUpdate.png',
  'calender.png',
  'editRecord.png',
  'accountType.png',
  'selectBaseCurrency.png',
  'selectCurrency.png',
  'profile.png',
  'profile1.png',
  'settings.png',
]

const aiChatbotOrder = [
  'splash.png',
  'onboarding1.png',
  'onboarding2.png',
  'onboarding3.png',
  'onboarding1screen.png',
  'selectLanguage.png',
  'primium.png',
  'main.png',
  'chatScreen.png',
  'chatScreen1.png',
  'assistants.png',
  'history.png',
  'imageGenerator.png',
  'imageGenerator1.png',
  'generatedImage.png',
  'generatedImage1.png',
  'createVideos.png',
  'profile.png',
  'settings.png',
]

const labels: Record<string, string> = {
  'Welcome.png': 'Welcome',
  'splash.png': 'Splash Screen',
  'onboarding1.png': 'Onboarding 1',
  'onboarding2.png': 'Onboarding 2',
  'onboarding3.png': 'Onboarding 3',
  'login.png': 'Login',
  'register.png': 'Create Account',
  'homescreen.png': 'Dashboard',
  'accounts.png': 'Accounts',
  'addAccount.png': 'Add Account',
  'editAccount.png': 'Edit Account',
  'recordsscreen.png': 'Records',
  'addExpense.png': 'Add Expense',
  'addIncome.png': 'Add Income',
  'addTransfer.png': 'Add Transfer',
  'chooseExpenseCategory.png': 'Choose Expense Category',
  'addCategory.png': 'Add Category',
  'editCategory.png': 'Edit Category',
  'categories.png': 'Categories',
  'addSubcategory.png': 'Add Subcategory',
  'editSubcategory.png': 'Edit Subcategory',
  'chooseIcon.png': 'Choose Icon',
  'statistics.png': 'Analytics',
  'staticticsExpensePeriod.png': 'Expense Period',
  'statisticsExpenseBar.png': 'Expense Breakdown',
  'statisticsExpenseBar1.png': 'Expense Details',
  'statisticsIncome.png': 'Income Analytics',
  'statisticsIncomePeriod.png': 'Income Period',
  'statisticsIncomeBar.png': 'Income Breakdown',
  'statisticsIncomeBar1.png': 'Income Details',
  'ledgerscreen.png': 'Ledger',
  'ledgermonthly.png': 'Monthly Ledger',
  'ledgertotalscreen.png': 'Ledger Totals',
  'ledgerNote.png': 'Ledger Note',
  'ledgerNoteAdd.png': 'Add Ledger Note',
  'ledgerNoteUpdate.png': 'Edit Ledger Note',
  'selectBaseCurrency.png': 'Base Currency',
  'selectCurrency.png': 'Select Currency',
  'currencyLocked.png': 'Multi-Currency Modal',
  'calender.png': 'Calendar',
  'ledgerCalender.png': 'Ledger Calendar',
  'editRecord.png': 'Edit Record',
  'accountType.png': 'Account Type',
  'profile.png': 'Profile',
  'profile1.png': 'Profile Details',
  'settings.png': 'Settings',
  'onboarding1screen.png': 'Onboarding Screen',
  'selectLanguage.png': 'Select Language',
  'primium.png': 'Premium',
  'main.png': 'Main Dashboard',
  'chatScreen.png': 'AI Chat',
  'chatScreen1.png': 'AI Chat · Conversation',
  'assistants.png': 'AI Assistants',
  'history.png': 'Chat History',
  'imageGenerator.png': 'Image Generator',
  'imageGenerator1.png': 'Image Generator · Options',
  'generatedImage.png': 'Generated Image',
  'generatedImage1.png': 'Generated Image · Details',
  'createVideos.png': 'Create Videos',
}

function imageLabel(path: string) {
  const filename = path.split('/').pop() ?? path
  if (labels[filename]) return labels[filename]

  return filename
    .replace(/\.(png|jpe?g|webp)$/i, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (character) => character.toUpperCase())
}

function orderedImages(modules: Record<string, string>, order?: string[]): ProjectImage[] {
  return Object.entries(modules)
    .sort(([left], [right]) => {
      if (!order) return left.localeCompare(right)
      const leftIndex = order.indexOf(left.split('/').pop() ?? '')
      const rightIndex = order.indexOf(right.split('/').pop() ?? '')
      return (leftIndex < 0 ? order.length : leftIndex) - (rightIndex < 0 ? order.length : rightIndex)
    })
    .map(([path, src]) => ({ src, label: imageLabel(path) }))
}

function firstVideo(modules: Record<string, string>) {
  return Object.values(modules).sort()[0]
}

export const projectMedia: Record<'Spendly' | 'AI-ChatBotApp' | 'IV-Editor', ProjectMedia> = {
  'IV-Editor': { images: [ { src: ivHome, label: 'Home' }, { src: ivPhoto, label: 'Photo editor' }, { src: ivVideo, label: 'Video editor' }, { src: ivCamera, label: 'Live camera' }, { src: ivSettings, label: 'Settings' } ] },
  Spendly: {
    images: orderedImages(spendlyImageModules, spendlyOrder),
    videoSrc: firstVideo(spendlyVideoModules),
  },
  'AI-ChatBotApp': {
    images: orderedImages(aiChatbotImageModules, aiChatbotOrder),
    videoSrc: firstVideo(aiChatbotVideoModules),
  },
}
