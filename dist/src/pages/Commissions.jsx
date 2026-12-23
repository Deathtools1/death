import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LINKS } from '../lib/site'

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polyline points="15.3333 20.3333 7 12 15.3333 3.6667" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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

const TIERS = [
  {
    n: '01',
    title: 'discord bots & servers',
    detail: 'custom bots, ticket systems, moderation, automation, and full discord server setups.',
  },
  {
    n: '02',
    title: 'python & golang work',
    detail: 'scripts, apis, backends, and custom tools built around what you need.',
  },
  {
    n: '03',
    title: 'websites & business package',
    detail: 'landing pages, service sites, and the business package for discord services.',
  },
]

export default function Commissions() {
  const [copied, setCopied] = useState(false)

  async function copyDiscord() {
    try {
      await navigator.clipboard.writeText('discord.gg/rPUZ6f5CC')
    } catch {
      // Clipboard can fail in embedded browsers.
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="page">
      <p className="crumb">
        <Link to="/more">
          <BackIcon />
          more
        </Link>
      </p>
      <h1 className="section-title">commissions</h1>
      <p className="section-sub">scope, pricing, availability</p>

      <div className="commish-page">
        <section className="commish-status">
          <span />
          <p>status: open — taking discord and custom builds</p>
        </section>

        <section className="commish-tiers" aria-label="Service tiers">
          {TIERS.map((tier) => (
            <article className="commish-tier" key={tier.n}>
              <span>{tier.n}</span>
              <h2>{tier.title}</h2>
              <p>{tier.detail}</p>
            </article>
          ))}
        </section>

        <section className="commish-card">
          <h2>how it works</h2>
          <ol>
            <li>
              <span>01</span>
              <span>
                send a short brief on discord with scope & timeline
                <i>→</i>
              </span>
            </li>
            <li>
              <span>02</span>
              <span>
                get a quote & turnaround estimate
                <i>→</i>
              </span>
            </li>
            <li>
              <span>03</span>
              <span>build, preview & handoff</span>
            </li>
          </ol>
        </section>

        <section className="commish-card">
          <h2>contact</h2>
          <p>fastest on discord. email works too — {LINKS.email}</p>
          <div className="commish-actions">
            <a href={LINKS.discordService} target="_blank" rel="noreferrer">
              <DiscordIcon />
              message me on discord
              <ArrowIcon />
            </a>
            <button type="button" onClick={copyDiscord}>
              {copied ? 'copied' : 'copy discord'}
            </button>
            <a href={`mailto:${LINKS.email}`}>email</a>
          </div>
        </section>
      </div>
    </div>
  )
}
