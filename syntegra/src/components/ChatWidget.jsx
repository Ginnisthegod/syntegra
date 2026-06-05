import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useConsultation } from './ConsultationContext'
import styles from './ChatWidget.module.css'

const GREETING = "Good day. I'm the Syntegra virtual assistant. How can I help you today?"

const QUICK_REPLIES = [
  { label: 'Explore Our Services',    action: 'services' },
  { label: 'Book a Consultation',     action: 'consult' },
  { label: 'View Open Roles',         action: 'careers' },
  { label: 'Contact the Team',        action: 'contact' },
]

const BOT_RESPONSES = {
  services: "We offer DevOps Consulting, Cloud Solutions, CI/CD Automation, Security, and more. Directing you there now.",
  consult:  "Our free consultation is a 30-minute call with a senior engineer. Opening the booking form now.",
  careers:  "We have open roles across Engineering, Infrastructure, Security, and Operations. Taking you to our listings.",
  contact:  "You can reach us at info.syntegradtv@gmail.com or call +234 916 155 4000. Taking you to our contact page.",
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }])
  const [input, setInput] = useState('')
  const [hasUnread, setHasUnread] = useState(true)
  const bottomRef = useRef(null)
  const navigate = useNavigate()
  const { setOpen: setConsultOpen } = useConsultation()

  useEffect(() => {
    if (open) { setHasUnread(false); setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 80) }
  }, [open, messages])

  const addMessage = (from, text) => setMessages(prev => [...prev, { from, text }])

  const handleQuickReply = (action) => {
    const label = QUICK_REPLIES.find(r => r.action === action)?.label
    addMessage('user', label)
    setTimeout(() => {
      addMessage('bot', BOT_RESPONSES[action])
      setTimeout(() => {
        if (action === 'services') navigate('/services')
        else if (action === 'consult') { setConsultOpen(true); setOpen(false) }
        else if (action === 'careers') navigate('/career')
        else if (action === 'contact') navigate('/contact')
      }, 900)
    }, 400)
  }

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    addMessage('user', trimmed)
    setInput('')
    setTimeout(() => {
      addMessage('bot', "Thanks for your message! Our team will get back to you within 24 hours. In the meantime, feel free to browse our services or book a free consultation.")
    }, 500)
  }

  return (
    <div className={styles.wrapper}>
      {/* Chat Panel */}
      {open && (
        <div className={styles.panel}>
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <div className={styles.avatar}>S</div>
              <div>
                <div className={styles.agentName}>Syntegra Support</div>
                <div className={styles.status}>We reply within 24 hours</div>
              </div>
            </div>
            <button className={styles.closeBtn} onClick={() => setOpen(false)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <div className={styles.messages}>
            {messages.map((msg, i) => (
              <div key={i} className={msg.from === 'bot' ? styles.msgBot : styles.msgUser}>
                {msg.from === 'bot' && <div className={styles.msgAvatar}>S</div>}
                <div className={styles.bubble}>{msg.text}</div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className={styles.quickReplies}>
                {QUICK_REPLIES.map(({ label, action }) => (
                  <button key={action} className={styles.qBtn} onClick={() => handleQuickReply(action)}>{label}</button>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className={styles.inputRow}>
            <input
              className={styles.input}
              placeholder="Type a message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button className={styles.sendBtn} onClick={handleSend}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button className={styles.fab} onClick={() => setOpen(o => !o)} aria-label="Chat support">
        {hasUnread && !open && <span className={styles.badge}>1</span>}
        {open
          ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
        }
      </button>
    </div>
  )
}
