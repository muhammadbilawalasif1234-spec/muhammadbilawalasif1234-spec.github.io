import { useEffect, useRef, useState } from 'react'
import { Copy } from 'lucide-react'
import { profile } from '../data/portfolioData'

export default function CopyEmailButton() {
  const [message, setMessage] = useState('')
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
  }, [])

  const showMessage = (nextMessage: string) => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    setMessage(nextMessage)
    timeoutRef.current = window.setTimeout(() => setMessage(''), 2200)
  }

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable')
      await navigator.clipboard.writeText(profile.email)
      showMessage('Copied!')
    } catch (error) {
      console.error('Unable to copy email address:', error)
      showMessage('Unable to copy email')
    }
  }

  return (
    <span className="copy-email-control">
      <button className="button button-secondary copy-email-button" type="button" onClick={copyEmail}>
        <Copy size={15} /> Copy Email
      </button>
      <span className="copy-email-toast" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </span>
    </span>
  )
}
