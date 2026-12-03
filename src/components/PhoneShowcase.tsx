import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, MessageCircle, Wallet } from 'lucide-react'

const apps = [
  {
    name: 'AI Chatbot',
    short: 'AI CHAT',
    description: 'A calmer space to think, create, and get things done with AI.',
    detail: 'Multiple assistants · Gemini-powered · Persistent chat',
    icon: MessageCircle,
    accent: 'showcase-blue',
    assistant: 'Nova',
    prompt: 'Give me three ideas for a mindful morning routine.',
    answer: 'Start gently: hydrate before your coffee, take five quiet minutes away from your screen, then write down one intention for the day.',
  },
  {
    name: 'Spendly',
    short: 'FINANCE',
    description: 'Everyday money, made a little easier to understand.',
    detail: 'Live Firebase sync · Multi-currency · Expo',
    icon: Wallet,
    accent: 'showcase-violet',
    assistant: 'This month',
    prompt: 'Monthly spending',
    answer: 'You have spent Rs 42,680 so far. That is 18% less than this time last month. Nice work staying on track.',
  },
]

export default function PhoneShowcase() {
  const [active, setActive] = useState(0)
  const app = apps[active]
  const Icon = app.icon

  return (
    <section className="showcase-section section-space" id="showcase">
      <div className="page-shell showcase-layout">
        <div className="showcase-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> PRODUCT IN FOCUS</span>
          <h2>Small details.<br /><span>Big difference.</span></h2>
          <p>Two products, one shared belief: great mobile software should feel effortless. Take a closer look at how the interfaces come together.</p>
          <div className="app-switcher" role="tablist" aria-label="Choose an app preview">
            {apps.map((item, index) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={active === index}
                className={active === index ? 'app-tab app-tab-active' : 'app-tab'}
                onClick={() => setActive(index)}
              >
                <item.icon size={16} /> {item.name}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              className="showcase-app-info"
              key={app.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <span className="app-type">{app.short}</span>
              <p>{app.description}</p>
              <div className="app-detail"><Check size={15} /> {app.detail}</div>
            </motion.div>
          </AnimatePresence>
          <a className="text-link" href="#work">Explore the case studies <ArrowUpRight size={16} /></a>
        </div>
        <div className={`showcase-preview ${app.accent}`}>
          <div className="preview-caption"><span>LIVE PREVIEW</span><span>0{active + 1} / 02</span></div>
          <AnimatePresence mode="wait">
            <motion.div
              className="showcase-phone"
              key={app.name}
              initial={{ opacity: 0, y: 18, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -12, rotate: -1 }}
              transition={{ duration: 0.28 }}
            >
              <div className="showcase-phone-notch" />
              <div className="showcase-phone-head"><span>9:41</span><span>●●● ▰</span></div>
              <div className="preview-title"><Icon size={18} /><span>{app.name}</span><span className="preview-menu">•••</span></div>
              <div className="preview-subtitle">{active === 0 ? 'Your thoughtful AI assistant' : 'A clearer view of your money'}</div>
              <div className="assistant-intro"><span className="assistant-avatar">{active === 0 ? '✦' : 'S'}</span><div><b>{app.assistant}</b><small>{active === 0 ? 'Here to help' : 'Your overview'}</small></div><i /></div>
              <div className="chat-question">{app.prompt}</div>
              <div className="chat-answer">{app.answer}</div>
              <div className="chat-composer"><span>Message {app.assistant}...</span><b>↑</b></div>
              <div className="showcase-home-indicator" />
            </motion.div>
          </AnimatePresence>
          <div className="preview-note"><span>✦</span> Crafted for real-world use</div>
        </div>
      </div>
    </section>
  )
}
