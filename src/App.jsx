import { useEffect, useState } from 'react'

const LINKS = {
  discordService: 'https://discord.gg/rPUZ6f5CC',
  discordBot: 'https://discord.gg/qe6n6uTMy',
  website: 'https://bloxify.services',
  tiktok: 'https://www.tiktok.com/@death.codes',
  email: 'bloxifyservices.noreply@gmail.com',
}

const FALLBACK = {
  tiktok: {
    followers: 1,
    likes: 0,
    videoCount: 0,
    videos: [],
  },
  discord: {
    service: { name: 'Bloxify Services', members: 77, online: 3, boosts: 24 },
    bot: { name: 'BoostBot.cc Support Center', members: 35, online: 1, boosts: 28 },
  },
}

const NAV = [
  { href: '#s-package', label: 'Services', pill: true },
  { href: '#s-links', label: 'Find me' },
  { href: '#s-numbers', label: 'In numbers' },
  { href: '#s-videos', label: 'Most watched' },
  { href: '#s-work', label: 'Work with me' },
  { href: '#legal-notice', label: 'Legal', muted: true },
]

function compact(value) {
  const n = Number(value) || 0
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 2).replace(/\.00$/, '')}M`
  if (n >= 10_000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`
  return n.toLocaleString('en-US')
}

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {children}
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

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.5 3c.4 2.6 1.9 4.4 4.5 4.7v3.1c-1.5 0-2.9-.5-4.1-1.3v6.7A6.2 6.2 0 1 1 8.6 10v3.2a3.1 3.1 0 1 0 2.2 3V3h3.7Z" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3Z" />
    </Icon>
  )
}

function MailIcon() {
  return (
    <Icon>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Icon>
  )
}

function CopyIcon() {
  return (
    <Icon>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M4 16V6a2 2 0 0 1 2-2h10" />
    </Icon>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  )
}

function Count({ value }) {
  return compact(value)
}

export default function App() {
  const [live, setLive] = useState(null)
  const [copied, setCopied] = useState(false)
  const [active, setActive] = useState('#s-package')

  useEffect(() => {
    let cancelled = false
    fetch('/api/live')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!cancelled) setLive(data)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const ids = ['s-package', 's-links', 's-numbers', 's-videos', 's-work', 'legal-notice']
    const onScroll = () => {
      const y = window.scrollY + 90
      let current = '#s-package'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = `#${id}`
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const tiktok = live?.tiktok || FALLBACK.tiktok
  const discord = live?.discord || FALLBACK.discord
  const videos = tiktok.videos || []
  const today = '22 December 2026'

  async function copyEmail() {
    const fallback = () => {
      const input = document.createElement('textarea')
      input.value = LINKS.email
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.left = '-9999px'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }

    try {
      await Promise.race([
        navigator.clipboard.writeText(LINKS.email),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 800)),
      ])
    } catch {
      fallback()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  const findMe = [
    {
      href: LINKS.discordService,
      label: 'Discord Service',
      detail: 'discord.gg/rPUZ6f5CC',
      icon: <DiscordIcon />,
    },
    {
      href: LINKS.discordBot,
      label: 'Discord Bot',
      detail: 'discord.gg/qe6n6uTMy',
      icon: <DiscordIcon />,
    },
    {
      href: LINKS.website,
      label: 'Website',
      detail: 'bloxify.services',
      icon: <GlobeIcon />,
    },
    {
      href: LINKS.tiktok,
      label: 'TikTok',
      detail: 'tiktok.com/@death.codes',
      icon: <TikTokIcon />,
    },
    {
      href: `mailto:${LINKS.email}`,
      label: 'Email',
      detail: LINKS.email,
      icon: <MailIcon />,
    },
  ]

  return (
    <div className="paper">
      <header className="header">
        <div className="wrap header-inner">
          <a className="brand" href="#top">
            <img src="/avatar.jpg" alt="" />
            Death
          </a>
          <nav className="nav" aria-label="Sections">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`${item.pill ? 'pill' : ''} ${item.muted ? 'muted' : ''} ${
                      active === item.href ? 'active' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="hero wrap">
          <div className="hero-card rise" style={{ '--i': 0 }}>
            <img className="hero-avatar" src="/avatar.jpg" alt="Death" />
            <p className="handle">@death.codes</p>
            <h1>Death</h1>
            <p className="tagline">I code in Python, Golang & more</p>
            <p className="lede">
              Custom projects in DMs and on the website. Discord services, bots, and full coding
              work built to actually ship.
            </p>
            <div className="hero-actions">
              <a className="btn btn-ink" href={LINKS.discordService} target="_blank" rel="noreferrer">
                <DiscordIcon /> Discord
              </a>
              <a className="btn btn-ink" href={LINKS.discordBot} target="_blank" rel="noreferrer">
                <DiscordIcon /> Bot Discord
              </a>
              <a className="btn btn-ink" href={LINKS.website} target="_blank" rel="noreferrer">
                <GlobeIcon /> Website
              </a>
              <a className="btn btn-tile" href={LINKS.tiktok} target="_blank" rel="noreferrer">
                <TikTokIcon /> TikTok
              </a>
            </div>
          </div>
          <div className="chips rise" style={{ '--i': 1 }}>
            <span className="label">built with:</span>
            {['Python', 'Golang', 'Discord bots', 'Custom projects', 'Bloxify Services'].map(
              (chip) => (
                <span className="chip" key={chip}>
                  {chip}
                </span>
              ),
            )}
          </div>
        </section>

        <section id="s-package" className="section wrap">
          <div className="package rise" style={{ '--i': 0 }}>
            <span className="badge">
              <DiscordIcon /> Discord
            </span>
            <h2>Business Package</h2>
            <p className="sub">For Discord Services</p>
            <p className="copy">
              Servers, bots, and custom coding for people who want Discord work that actually
              holds up. Not a template dump. Real setups you can run.
            </p>
            <div className="feature-grid" style={{ marginTop: '1.5rem' }}>
              <div className="feature">
                <Icon>
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                  <path d="M8 9h8M8 12h8M8 15h5" />
                </Icon>
                <strong>Discord servers and bots</strong>
              </div>
              <div className="feature">
                <Icon>
                  <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 5l-2 14" />
                </Icon>
                <strong>Custom Python and Golang work</strong>
              </div>
              <div className="feature">
                <Icon>
                  <path d="M5 6h14v9H8l-3 3V6Z" />
                </Icon>
                <strong>Help through Discord and the site</strong>
              </div>
            </div>
            <div className="package-cta">
              <a className="btn btn-ink" href={LINKS.discordService} target="_blank" rel="noreferrer">
                <DiscordIcon /> Open Discord
              </a>
              <span className="note">
                {discord.service?.members
                  ? `${discord.service.members} members in the coding server`
                  : 'Main coding service on Discord'}
              </span>
            </div>
          </div>
        </section>

        <section id="s-links" className="section wrap">
          <div className="section-head">
            <h2>Find me</h2>
          </div>
          <div className="link-grid">
            {findMe.map((item, index) => (
              <a
                key={item.label}
                className="link-card lift rise"
                style={{ '--i': index }}
                href={item.href}
                target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'}
              >
                <span className="link-icon">{item.icon}</span>
                <span className="link-copy">
                  <strong>{item.label}</strong>
                  <span>{item.detail}</span>
                </span>
                <ArrowIcon />
              </a>
            ))}
          </div>
        </section>

        <section id="s-numbers" className="section wrap">
          <div className="section-head">
            <h2>In numbers</h2>
            <span className="as-of">as of {today}</span>
          </div>
          <div className="stat-grid">
            <div className="stat-card lift rise" style={{ '--i': 0 }}>
              <div className="k">Followers</div>
              <div className="v">
                <Count value={tiktok.followers} />
              </div>
              <div className="s">on TikTok</div>
            </div>
            <div className="stat-card lift rise" style={{ '--i': 1 }}>
              <div className="k">Likes</div>
              <div className="v">
                <Count value={tiktok.likes} />
              </div>
              <div className="s">across TikTok</div>
            </div>
            <div className="stat-card lift rise" style={{ '--i': 2 }}>
              <div className="k">Discord members</div>
              <div className="v">
                <Count value={discord.service?.members} />
              </div>
              <div className="s">Bloxify Services</div>
            </div>
            <div className="stat-card lift rise" style={{ '--i': 3 }}>
              <div className="k">Online now</div>
              <div className="v">
                <Count value={discord.service?.online} />
              </div>
              <div className="s">in the coding server</div>
            </div>
          </div>
        </section>

        <section id="s-videos" className="section wrap">
          <div className="section-head">
            <h2>Most watched</h2>
          </div>
          {videos.length ? (
            <ul className="video-grid" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {videos.map((video, index) => (
                <li key={video.id} className={index === 0 ? 'featured' : ''}>
                  <a className="video-card" href={video.url} target="_blank" rel="noreferrer">
                    <span className="video-shift">
                      <span className="window">
                        <span className="chrome">
                          <span className="dot r" />
                          <span className="dot y" />
                          <span className="dot g" />
                          <span className="url">tiktok.com</span>
                        </span>
                        <span className="thumb">
                          {video.cover ? <img src={video.cover} alt="" /> : null}
                          <span className="play-layer">
                            <span className="play">
                              <PlayIcon />
                            </span>
                          </span>
                        </span>
                      </span>
                      <span className="video-title">{video.title}</span>
                      <span className="video-meta">{compact(video.plays)} views</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-videos lift">
              <div className="window" style={{ maxWidth: 420, margin: '0 auto' }}>
                <div className="chrome">
                  <span className="dot r" />
                  <span className="dot y" />
                  <span className="dot g" />
                  <span className="url">tiktok.com/@death.codes</span>
                </div>
                <div className="thumb" style={{ display: 'grid', placeItems: 'center' }}>
                  <img
                    src="/avatar.jpg"
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
                  />
                </div>
              </div>
              <p>
                No TikToks are published yet. Once videos go up on @death.codes, the most popular
                ones will show here automatically.
              </p>
              <div className="package-cta">
                <a className="btn btn-ink" href={LINKS.tiktok} target="_blank" rel="noreferrer">
                  <TikTokIcon /> Open TikTok
                </a>
              </div>
            </div>
          )}
        </section>

        <section id="s-work" className="section wrap">
          <div className="work rise">
            <h2>Work with me</h2>
            <p>
              Need a Discord server, bot, or custom project in Python or Golang? Send the details
              and I will build it. Email is the fastest way to start.
            </p>
            <a className="email" href={`mailto:${LINKS.email}`}>
              {LINKS.email}
            </a>
            <div className="work-actions">
              <a className="btn btn-light" href={`mailto:${LINKS.email}`}>
                <MailIcon /> Email me
              </a>
              <button className="btn btn-ghost" type="button" onClick={copyEmail}>
                <CopyIcon /> {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </section>

        <section id="legal-notice" className="section wrap">
          <div className="legal">
            <div>
              <h2>Legal notice</h2>
              <p className="hint">Contact and site information</p>
            </div>
            <dl>
              <div>
                <dt>Provider</dt>
                <dd>InfiniteDEV Coding</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  Email: <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
                  <br />
                  Website:{' '}
                  <a href={LINKS.website} target="_blank" rel="noreferrer">
                    bloxify.services
                  </a>
                </dd>
              </div>
              <div>
                <dt>Discord</dt>
                <dd>
                  Coding service:{' '}
                  <a href={LINKS.discordService} target="_blank" rel="noreferrer">
                    discord.gg/rPUZ6f5CC
                  </a>
                  <br />
                  Bot support:{' '}
                  <a href={LINKS.discordBot} target="_blank" rel="noreferrer">
                    discord.gg/qe6n6uTMy
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© 2026 InfiniteDEV Coding</span>
        <nav aria-label="Legal">
          <a href="#legal-notice">Legal notice</a>
          <a href={LINKS.website} target="_blank" rel="noreferrer">
            Website
          </a>
        </nav>
      </footer>
    </div>
  )
}
