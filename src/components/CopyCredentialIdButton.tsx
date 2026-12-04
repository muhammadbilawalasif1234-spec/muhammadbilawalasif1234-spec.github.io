import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

interface CopyCredentialIdButtonProps {
  credentialId: string
}

export default function CopyCredentialIdButton({ credentialId }: CopyCredentialIdButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
  }, [])

  const copyId = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable')
      await navigator.clipboard.writeText(credentialId)
      setStatus('copied')
    } catch (error) {
      console.error('Unable to copy credential ID:', error)
      setStatus('failed')
    }

    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => setStatus('idle'), 1800)
  }

  return (
    <button
      className="credential-copy-id"
      type="button"
      onClick={copyId}
      aria-label={`Copy credential ID ${credentialId}`}
    >
      {status === 'copied' ? <Check size={12} /> : <Copy size={12} />}
      <span aria-live="polite">
        {status === 'copied' ? 'Copied!' : status === 'failed' ? 'Copy failed' : 'Copy ID'}
      </span>
    </button>
  )
}
