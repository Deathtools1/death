const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const TIKTOK_USER = 'death.codes'
const DISCORD_INVITES = {
  service: 'rPUZ6f5CC',
  bot: 'qe6n6uTMy',
}

function cookieHeader(response) {
  const cookies =
    typeof response.headers.getSetCookie === 'function'
      ? response.headers.getSetCookie()
      : []
  return cookies.map((part) => part.split(';')[0]).filter(Boolean).join('; ')
}

function parseUniversal(html) {
  const match = html.match(
    /<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/,
  )
  if (!match) return null
  try {
    return JSON.parse(match[1])
  } catch {
    return null
  }
}

function pickUser(universal) {
  return universal?.__DEFAULT_SCOPE__?.['webapp.user-detail']?.userInfo || null
}

function videoFromItem(item) {
  if (!item) return null
  const id = String(item.id || item.aweme_id || '')
  if (!id) return null
  const stats = item.stats || item.statistics || {}
  const video = item.video || {}
  const cover =
    video.cover ||
    video.originCover ||
    video.dynamicCover ||
    item.cover ||
    ''
  const desc = (item.desc || item.title || 'TikTok video').trim() || 'TikTok video'
  const plays = Number(stats.playCount || stats.play_count || 0)
  return {
    id,
    title: desc.replace(/\s+/g, ' ').slice(0, 90),
    plays,
    likes: Number(stats.diggCount || stats.digg_count || 0),
    cover,
    url: `https://www.tiktok.com/@${TIKTOK_USER}/video/${id}`,
  }
}

function videosFromUniversal(universal) {
  const scope = universal?.__DEFAULT_SCOPE__ || {}
  const buckets = [
    scope['webapp.user-post']?.itemList,
    scope['webapp.user-detail']?.itemList,
    scope['webapp.user-detail']?.userInfo?.itemList,
  ]
  const items = buckets.find((list) => Array.isArray(list) && list.length) || []
  return items.map(videoFromItem).filter(Boolean)
}

async function fetchItemList(secUid, cookie) {
  if (!secUid) return []
  const params = new URLSearchParams({
    aid: '1988',
    app_language: 'en',
    app_name: 'tiktok_web',
    browser_language: 'en-US',
    browser_name: 'Mozilla',
    browser_online: 'true',
    browser_platform: 'Win32',
    channel: 'tiktok_web',
    cookie_enabled: 'true',
    count: '16',
    cursor: '0',
    device_platform: 'web_pc',
    focus_state: 'true',
    from_page: 'user',
    history_len: '2',
    is_fullscreen: 'false',
    is_page_visible: 'true',
    os: 'windows',
    priority_region: '',
    referer: '',
    region: 'US',
    screen_height: '1080',
    screen_width: '1920',
    secUid,
    tz_name: 'America/New_York',
    webcast_language: 'en',
  })
  const response = await fetch(
    `https://www.tiktok.com/api/post/item_list/?${params}`,
    {
      headers: {
        'User-Agent': UA,
        Accept: 'application/json, text/plain, */*',
        Referer: `https://www.tiktok.com/@${TIKTOK_USER}`,
        Cookie: cookie,
      },
    },
  )
  if (!response.ok) return []
  const text = await response.text()
  if (!text) return []
  try {
    const json = JSON.parse(text)
    const items = json.itemList || json.items || []
    return items.map(videoFromItem).filter(Boolean)
  } catch {
    return []
  }
}

export async function fetchTikTok() {
  const response = await fetch(`https://www.tiktok.com/@${TIKTOK_USER}`, {
    headers: {
      'User-Agent': UA,
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  })
  const html = await response.text()
  const cookie = cookieHeader(response)
  const universal = parseUniversal(html)
  const info = pickUser(universal)
  const user = info?.user || {}
  const stats = info?.stats || info?.statsV2 || {}
  let videos = videosFromUniversal(universal)
  if (!videos.length) {
    videos = await fetchItemList(user.secUid, cookie)
  }
  videos.sort((a, b) => b.plays - a.plays)
  return {
    username: user.uniqueId || TIKTOK_USER,
    nickname: user.nickname || 'Death',
    signature: user.signature || '',
    followers: Number(stats.followerCount || 0),
    following: Number(stats.followingCount || 0),
    likes: Number(stats.heartCount || stats.heart || 0),
    videoCount: Number(stats.videoCount || videos.length || 0),
    videos: videos.slice(0, 5),
    fetchedAt: new Date().toISOString(),
  }
}

async function fetchInvite(code) {
  const response = await fetch(
    `https://discord.com/api/v9/invites/${code}?with_counts=true`,
    { headers: { 'User-Agent': UA, Accept: 'application/json' } },
  )
  if (!response.ok) return null
  const json = await response.json()
  return {
    name: json.guild?.name || json.profile?.name || code,
    members: Number(
      json.approximate_member_count || json.profile?.member_count || 0,
    ),
    online: Number(
      json.approximate_presence_count || json.profile?.online_count || 0,
    ),
    boosts: Number(json.guild?.premium_subscription_count || 0),
    icon: json.guild?.icon
      ? `https://cdn.discordapp.com/icons/${json.guild.id}/${json.guild.icon}.${
          String(json.guild.icon).startsWith('a_') ? 'gif' : 'png'
        }?size=128`
      : '',
  }
}

export async function fetchDiscord() {
  const [service, bot] = await Promise.all([
    fetchInvite(DISCORD_INVITES.service),
    fetchInvite(DISCORD_INVITES.bot),
  ])
  return { service, bot, fetchedAt: new Date().toISOString() }
}

export async function fetchLive() {
  const [tiktok, discord] = await Promise.allSettled([
    fetchTikTok(),
    fetchDiscord(),
  ])
  return {
    tiktok: tiktok.status === 'fulfilled' ? tiktok.value : null,
    discord: discord.status === 'fulfilled' ? discord.value : null,
  }
}

export function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300')
  res.end(JSON.stringify(payload))
}
