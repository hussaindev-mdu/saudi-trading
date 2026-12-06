import { useEffect, useRef, useState } from 'react'
import { config } from '../config'

const QUICK_REPLIES = ['Request a quote', 'Corporate gifts', 'Logo branding', 'Bulk order']

// Greeting bubble sequence: [phase, duration in ms]
const STEPS = [
  ['hidden', 2200],
  ['hi', 3000],
  ['typing', 1700],
  ['message', 3800],
  ['hidden', 7000],
]

export default function WhatsAppButton() {
  const [step, setStep] = useState(0)
  const [tucked, setTucked] = useState(false)
  const lastY = useRef(0)
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState([])
  const bodyRef = useRef(null)
  const pinned = useRef(false)
  const closeTimer = useRef(null)

  const hoverOpen = () => {
    clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hoverClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => {
      if (!pinned.current) setOpen(false)
    }, 300)
  }
  const closeChat = () => {
    pinned.current = false
    setOpen(false)
  }
  const toggleChat = () => {
    // A click pins the chat open (needed on touch screens); a second click closes it.
    if (open && pinned.current) closeChat()
    else {
      pinned.current = true
      setOpen(true)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEPS[step][1])
    return () => clearTimeout(timer)
  }, [step])

  useEffect(() => {
    let idle
    lastY.current = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y > lastY.current + 4 && y > 200) setTucked(true)
      else if (y < lastY.current - 4) setTucked(false)
      lastY.current = y
      clearTimeout(idle)
      idle = setTimeout(() => setTucked(false), 700)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(idle)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && closeChat()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [sent, open])

  if (!config.whatsapp) return null
  const number = config.whatsapp.replace(/\D/g, '')

  const send = (text) => {
    const message = text.trim()
    if (!message) return
    setSent((m) => [...m, message])
    setDraft('')
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }
  const phase = STEPS[step][0]

  return (
    <>
    {open && (
      <section aria-label="WhatsApp chat" className="chat-modal" onBlur={hoverClose} onFocus={hoverOpen} onMouseEnter={hoverOpen} onMouseLeave={hoverClose} role="dialog">
        <header className="chat-head">
          <img alt="" height="32" src={`${import.meta.env.BASE_URL}hb-gift-sales-logo-192.jpg`} width="32" />
          <div>
            <strong>HB Gift Sales</strong>
            <small><i /> Online · replies on WhatsApp</small>
          </div>
          <button aria-label="Close chat" className="chat-close" onClick={closeChat} type="button">×</button>
        </header>
        <div className="chat-body" ref={bodyRef}>
          <p className="chat-msg chat-in">Hello! 👋 How can we help you today?</p>
          <div className="chat-chips">
            {QUICK_REPLIES.map((q) => (
              <button key={q} onClick={() => send(q)} type="button">{q}</button>
            ))}
          </div>
          {sent.map((m, i) => (
            <p className="chat-msg chat-out" key={i}>{m}</p>
          ))}
          {sent.length > 0 && <p className="chat-msg chat-in">Thanks! Continue in WhatsApp ✅</p>}
        </div>
        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(draft) }}>
          <input aria-label="Type your message" onChange={(e) => setDraft(e.target.value)} placeholder="Type a message…" value={draft} />
          <button aria-label="Send on WhatsApp" type="submit">➤</button>
        </form>
      </section>
    )}
    <button
      aria-expanded={open}
      aria-label="Chat with HB Gift Sales on WhatsApp"
      className={`whatsapp-float${tucked && !open ? ' is-tucked' : ''}${open ? ' is-open' : ''}`}
      onBlur={hoverClose}
      onClick={toggleChat}
      onFocus={hoverOpen}
      onMouseEnter={hoverOpen}
      onMouseLeave={hoverClose}
      type="button"
    >
      <span aria-hidden="true" className={`whatsapp-greeting${phase === 'hidden' || tucked || open ? '' : ' is-shown'}`}>
        {phase === 'typing' ? (
          <span className="typing-dots"><i /><i /><i /></span>
        ) : phase === 'message' ? (
          <>Need a quote? 🎁</>
        ) : (
          <><span className="greeting-wave">👋</span> Hi</>
        )}
      </span>
      <span aria-hidden="true" className="whatsapp-pulse" />
      <svg aria-hidden="true" className="whatsapp-icon" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
    </button>
    </>
  )
}
