import { useState } from 'react'
import { LINKS, PROFILE } from '../lib/site'
import CommissionsModal from './CommissionsModal.jsx'

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.3 5.2A17 17 0 0 0 15.5 4l-.4.8a15.6 15.6 0 0 1 3.4 1.1 12.6 12.6 0 0 0-10.9 0A15 15 0 0 1 11 4.8L10.6 4a17 17 0 0 0-3.8 1.2C3.7 9.1 3 13 3.3 16.8A16.7 16.7 0 0 0 8 19.2l.8-1.3a10.6 10.6 0 0 1-1.3-.6l.3-.2a12 12 0 0 0 10.4 0l.3.2c-.4.2-.8.4-1.3.6l.8 1.3a16.6 16.6 0 0 0 4.7-2.4c.4-4.4-.6-8.2-3.4-11.6ZM9.7 14.7c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.7.8 1.6 1.8-.7 1.8-1.6 1.8Zm4.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
    </svg>
  )
}

export default function Home() {
  const [open, setOpen] = useState(false)

  return (
    <div className="page home">
      <div>
        <a className="profile" href={LINKS.tiktok} target="_blank" rel="noreferrer">
          <span className="avatar-wrap">
            <img src="/avatar.jpg" alt="" />
            <span className="status" />
          </span>
          <span className="profile-name">{PROFILE.name}</span>
          <span className="profile-clan" title={PROFILE.tag}>
            <img src={PROFILE.badge} alt="" />
            <span>{PROFILE.tag}</span>
          </span>
        </a>
        <p className="bio">
          Developer building Discord bots, web apps, and custom projects. I code in Python,
          Golang and more. Custom work starts in DMs and on the website.
        </p>
        <ul className="socials">
          <li>
            <a href={LINKS.discordService} target="_blank" rel="noreferrer">
              <DiscordIcon /> Discord
            </a>
          </li>
          <li>
            <a href={LINKS.website} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm6.9 8h-3.1a13 13 0 0 0-1.2-5 7 7 0 0 1 4.3 5ZM12 5c.8 1.3 1.5 3.4 1.8 6H10.2C10.5 8.4 11.2 6.3 12 5ZM5.1 13h3.1c.2 1.8.6 3.5 1.2 5A7 7 0 0 1 5.1 13Zm3.1-2H5.1A7 7 0 0 1 9.4 6a13 13 0 0 0-1.2 5ZM12 19c-.8-1.3-1.5-3.4-1.8-6h3.6c-.3 2.6-1 4.7-1.8 6Zm2.6-1a13 13 0 0 0 1.2-5h3.1a7 7 0 0 1-4.3 5Z" />
              </svg>
              Website
            </a>
          </li>
          <li>
            <a href={LINKS.tiktok} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14.5 4c.4 2.4 1.8 4 4.2 4.3v2.6c-1.5 0-2.8-.4-4.1-1.3v5.7A5.7 5.7 0 1 1 9 9.7v2.7a3 3 0 1 0 2.6 3V4h2.9Z" />
              </svg>
              TikTok
            </a>
          </li>
          <li>
            <button type="button" onClick={() => setOpen(true)}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9ZM8 6V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" />
              </svg>
              Commissions
            </button>
          </li>
        </ul>
        <p className="credit">© 2026 InfiniteDEV Coding</p>
      </div>

      {open ? <CommissionsModal onClose={() => setOpen(false)} /> : null}
    </div>
  )
}
