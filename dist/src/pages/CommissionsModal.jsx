import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { COMMISSIONS } from '../lib/commissions'
import { LINKS } from '../lib/site'

function Icon({ name }) {
  const common = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true }
  if (name === 'bot') {
    return (
      <svg {...common}>
        <path d="M12 3.5a1 1 0 0 1 1 1V6h2.5A3.5 3.5 0 0 1 19 9.5v6A3.5 3.5 0 0 1 15.5 19h-7A3.5 3.5 0 0 1 5 15.5v-6A3.5 3.5 0 0 1 8.5 6H11V4.5a1 1 0 0 1 1-1Zm-3.2 8.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm6.4 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM9 16.2h6v1.2H9v-1.2Z" />
      </svg>
    )
  }
  if (name === 'server') {
    return (
      <svg {...common}>
        <path d="M5.5 4h13A1.5 1.5 0 0 1 20 5.5v4A1.5 1.5 0 0 1 18.5 11h-13A1.5 1.5 0 0 1 4 9.5v-4A1.5 1.5 0 0 1 5.5 4Zm1.2 2.4a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8ZM5.5 13h13a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-4A1.5 1.5 0 0 1 5.5 13Zm1.2 2.4a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z" />
      </svg>
    )
  }
  if (name === 'code') {
    return (
      <svg {...common}>
        <path d="M8.4 6.3 3.7 12l4.7 5.7 1.5-1.2L6.3 12l3.6-4.5-1.5-1.2Zm7.2 0-1.5 1.2L17.7 12l-3.6 4.5 1.5 1.2L20.3 12l-4.7-5.7Z" />
      </svg>
    )
  }
  if (name === 'layers') {
    return (
      <svg {...common}>
        <path d="M12 4 3.5 8.2 12 12.4 20.5 8.2 12 4Zm-8.5 7.2 8.5 4.2 8.5-4.2v1.8L12 17.2 3.5 13v-1.8Zm0 4.1 8.5 4.2 8.5-4.2V17L12 21.2 3.5 17v-1.7Z" />
      </svg>
    )
  }
  if (name === 'chat') {
    return (
      <svg {...common}>
        <path d="M5.5 5h13A2.5 2.5 0 0 1 21 7.5v7A2.5 2.5 0 0 1 18.5 17H10l-4.4 3.1A.8.8 0 0 1 4.3 19.5V17A2.5 2.5 0 0 1 3 14.5v-7A2.5 2.5 0 0 1 5.5 5Z" />
      </svg>
    )
  }
  if (name === 'eye') {
    return (
      <svg {...common}>
        <path d="M12 6.2c4.4 0 8 3.2 9.2 5.8-1.2 2.6-4.8 5.8-9.2 5.8S4 14.6 2.8 12C4 9.4 7.6 6.2 12 6.2Zm0 2.3A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5Zm0 1.7a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Z" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M7.2 6.2h9.6A3.2 3.2 0 0 1 20 9.4v7.2a3.2 3.2 0 0 1-3.2 3.2H7.2A3.2 3.2 0 0 1 4 16.6V9.4A3.2 3.2 0 0 1 7.2 6.2Zm8.6 5.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.47 19.53a.75.75 0 0 0 1.06-1.06L13.06 12l6.47-6.47a.75.75 0 0 0-1.06-1.06L12 10.94 5.53 4.47A.75.75 0 0 0 4.47 5.53L10.94 12l-6.47 6.47a.75.75 0 1 0 1.06 1.06L12 13.06l6.47 6.47Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.3 5.2A17 17 0 0 0 15.5 4l-.4.8a15.6 15.6 0 0 1 3.4 1.1 12.6 12.6 0 0 0-10.9 0A15 15 0 0 1 11 4.8L10.6 4a17 17 0 0 0-3.8 1.2C3.7 9.1 3 13 3.3 16.8A16.7 16.7 0 0 0 8 19.2l.8-1.3a10.6 10.6 0 0 1-1.3-.6l.3-.2a12 12 0 0 0 10.4 0l.3.2c-.4.2-.8.4-1.3.6l.8 1.3a16.6 16.6 0 0 0 4.7-2.4c.4-4.4-.6-8.2-3.4-11.6ZM9.7 14.7c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.7.8 1.6 1.8-.7 1.8-1.6 1.8Zm4.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
    </svg>
  )
}

export default function CommissionsModal({ onClose }) {
  const [openFaq, setOpenFaq] = useState(() => new Set())

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function toggleFaq(index) {
    setOpenFaq((current) => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return createPortal(
    <div className="commissions-back" onClick={onClose}>
      <div
        className="commissions-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="commissions-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header>
          <h2 id="commissions-title">commissions</h2>
          <button className="commissions-close" type="button" onClick={onClose} aria-label="Close commissions">
            <CloseIcon />
          </button>
        </header>
        <div className="commissions-body">
          <section>
            <p className="commissions-lead">{COMMISSIONS.lead}</p>
            <dl className="commissions-stats">
              {COMMISSIONS.stats.map((stat) => (
                <div key={stat.label}>
                  <dd>{stat.value}</dd>
                  <dt>{stat.label}</dt>
                </div>
              ))}
            </dl>
            <div className="commissions-pills">
              {COMMISSIONS.clients.map((client) => (
                <a key={client.href} href={client.href} target="_blank" rel="noreferrer">
                  {client.label}
                </a>
              ))}
            </div>
          </section>

          <section>
            <h3>what i take</h3>
            <ul className="commissions-grid">
              {COMMISSIONS.services.map((item) => (
                <li key={item.title}>
                  <span className="commissions-icon">
                    <Icon name={item.icon} />
                  </span>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3>how it works</h3>
            <ol className="commissions-steps">
              {COMMISSIONS.steps.map((step, index) => (
                <li key={step.title}>
                  <span>{index + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="commissions-note">{COMMISSIONS.note}</p>
          </section>

          <section>
            <h3>policies</h3>
            <ul className="commissions-policies">
              {COMMISSIONS.policies.map((item) => (
                <li key={item.title}>
                  <span className="commissions-icon">
                    <Icon name={item.icon} />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3>faq</h3>
            <div className="commissions-faq">
              {COMMISSIONS.faq.map((item, index) => {
                const open = openFaq.has(index)
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => toggleFaq(index)}
                    >
                      <span>{item.question}</span>
                      <span className="commissions-faq-mark" data-open={open ? '' : undefined} />
                    </button>
                    {open ? <p>{item.answer}</p> : null}
                  </div>
                )
              })}
            </div>
          </section>

          <section>
            <h3>start a commission</h3>
            <ul className="commissions-start">
              <li>
                <a className="primary" href={LINKS.discordService} target="_blank" rel="noreferrer">
                  <DiscordIcon />
                  <span>discord</span>
                  <ArrowIcon />
                </a>
              </li>
              <li>
                <a href={`mailto:${LINKS.email}`}>
                  <span>email</span>
                  <ArrowIcon />
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>,
    document.body,
  )
}
