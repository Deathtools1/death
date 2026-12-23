import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LINKS } from '../lib/site'

function CommissionsArt() {
  return (
    <svg className="more-art" viewBox="0 0 120 96" aria-hidden="true">
      <polygon points="20,30 72,14 102,29 50,46" fill="#242424" stroke="#fff" strokeOpacity="0.12" />
      <polygon points="20,30 50,46 50,69 20,53" fill="#151515" />
      <polygon points="50,46 102,29 102,52 50,69" fill="#0e0e0e" />
      <polyline points="28,33 74,18 94,28" fill="none" stroke="#fff" strokeOpacity="0.1" />
      <circle cx="33" cy="30" r="1.8" fill="#23a55a" />
      <circle cx="39" cy="28" r="1.8" fill="#4a4a4a" />
      <circle cx="45" cy="26" r="1.8" fill="#4a4a4a" />
      <polyline points="30,40 43,35 50,38" fill="none" stroke="#fff" strokeOpacity="0.24" strokeWidth="1.5" />
      <polyline points="30,46 52,38 62,43" fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="1.5" />
      <polyline points="30,52 45,47 54,51" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="1.5" />
      <text x="72" y="22" fill="#ededed" fillOpacity="0.75" fontSize="15" fontWeight="600" transform="skewY(-18)">
        {'</>'}
      </text>
      <circle cx="94" cy="22" r="2.6" fill="#23a55a">
        <animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="1;0.45;1" />
      </circle>
    </svg>
  )
}

function DiscordArt() {
  return (
    <svg className="more-art wide-art" viewBox="0 0 120 96" aria-hidden="true">
      <polygon points="18,28 68,16 102,31 52,44" fill="#232323" stroke="#fff" strokeOpacity="0.12" />
      <polygon points="18,28 52,44 52,68 18,52" fill="#161616" />
      <polygon points="52,44 102,31 102,54 52,68" fill="#101010" />
      <polygon points="26,33 49,26 61,32 38,39" fill="#303030" stroke="#fff" strokeOpacity="0.08" />
      <polygon points="31,42 57,34 69,40 43,48" fill="#282828" stroke="#fff" strokeOpacity="0.06" />
      <circle cx="87" cy="26" r="3" fill="#23a55a">
        <animate attributeName="opacity" dur="2.2s" repeatCount="indefinite" values="1;0.4;1" />
      </circle>
      <polyline points="61,55 78,50 88,55" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="1.5" />
    </svg>
  )
}

export default function More() {
  const [copied, setCopied] = useState(false)
  const [videos, setVideos] = useState([])

  useEffect(() => {
    fetch('/api/live')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setVideos(data?.tiktok?.videos || []))
      .catch(() => {})
  }, [])

  async function copyDiscord(event) {
    event.preventDefault()
    event.stopPropagation()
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
      <h1 className="section-title">more</h1>
      <p className="section-sub">everything else, from commissions to discord.</p>

      <div className="more-grid">
        <Link className="more-card" to="/more/commissions">
          <span className="more-copy">
            <h2>commissions</h2>
            <p>scope, pricing, availability</p>
          </span>
          <CommissionsArt />
        </Link>
        <div className="more-card wide">
          <a className="more-hit" href={LINKS.discordService} target="_blank" rel="noreferrer" aria-label="discord" />
          <span className="more-copy">
            <h2>discord</h2>
            <p>direct contact</p>
          </span>
          <DiscordArt />
          <button className="copy-id" type="button" onClick={copyDiscord}>
            {copied ? 'copied' : 'copy discord'}
          </button>
        </div>
      </div>

      {videos.length ? (
        <div className="projects-list">
          {videos.map((video) => (
            <a className="featured" key={video.id} href={video.url} target="_blank" rel="noreferrer">
              {video.cover ? <img className="cover" src={video.cover} alt="" /> : null}
              <span className="featured-shade" />
              <span className="featured-body">
                <span className="featured-top">
                  <span className="lead-icon">
                    {video.cover ? <img src={video.cover} alt="" /> : '▶'}
                  </span>
                  <span className="name-row">
                    <span className="project-name">{video.title}</span>
                  </span>
                </span>
                <span className="project-desc">{video.plays} views</span>
              </span>
            </a>
          ))}
        </div>
      ) : null}

      <div className="more-notes">
        <p>most of my work is python and golang — discord bots, web apps, and custom services.</p>
        <p>discord is the best way to reach me.</p>
        <p>
          bot discord:{' '}
          <a href={LINKS.discordBot} target="_blank" rel="noreferrer">
            discord.gg/qe6n6uTMy
          </a>
        </p>
        <p>
          tiktok:{' '}
          <a href={LINKS.tiktok} target="_blank" rel="noreferrer">
            @death.codes
          </a>
          {' · '}
          website:{' '}
          <a href={LINKS.website} target="_blank" rel="noreferrer">
            bloxify.services
          </a>
        </p>
      </div>
    </div>
  )
}
