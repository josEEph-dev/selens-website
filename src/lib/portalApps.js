export const BUILT_IN_PORTAL_SERVICES = [
  {
    id: 'builtin-teechpoints',
    title: 'TEEchPoints',
    description: 'Track your participation and activity points across SELENS events.',
    status: 'upcoming',
    link_url: '',
  },
  {
    id: 'builtin-documents',
    title: 'Document Requests',
    description: 'Request official organization certificates and endorsements online.',
    status: 'upcoming',
    link_url: '',
  },
]

export function normalizeAppKey(value) {
  return (value || '').trim().toLowerCase().replace(/\s+/g, ' ')
}

export function slugifyProjectId(name) {
  return (name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getSafeReturnPath(rawPath, fallback = '/portal') {
  const trimmed = (rawPath || '').trim()
  if (!trimmed || !trimmed.startsWith('/') || trimmed.startsWith('//')) {
    return fallback
  }
  return trimmed
}

export function buildPortalAuthUrl(basePath, nextPath) {
  const safeNext = getSafeReturnPath(nextPath, '')
  if (!safeNext || safeNext === '/portal') return basePath
  return `${basePath}?next=${encodeURIComponent(safeNext)}`
}

export function getSafeAppHref(rawUrl) {
  const trimmed = (rawUrl || '').trim()
  if (!trimmed) return null

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return { href: trimmed, external: false }
  }

  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { href: parsed.href, external: true }
    }
    return null
  } catch {
    return null
  }
}

export function getProjectPriorityRank(item) {
  const status = (item?.status || 'ongoing').toLowerCase()
  const hasLink = Boolean(getSafeAppHref(item?.link_url))
  const isLive = hasLink && status !== 'upcoming'

  if (isLive && status !== 'completed') return 0
  if (isLive && status === 'completed') return 1
  if (status === 'ongoing' || status === 'active') return 2
  if (status === 'upcoming') return 3
  return 4
}

export function sortProjectsByPriority(projects = []) {
  return [...(projects || [])].sort((a, b) => {
    const rankDiff = getProjectPriorityRank(a) - getProjectPriorityRank(b)
    if (rankDiff !== 0) return rankDiff

    const aPortalOrder = a?.show_in_portal ? Number(a.portal_order) || 0 : Number.POSITIVE_INFINITY
    const bPortalOrder = b?.show_in_portal ? Number(b.portal_order) || 0 : Number.POSITIVE_INFINITY
    if (aPortalOrder !== bPortalOrder) return aPortalOrder - bPortalOrder

    return new Date(b?.created_at || 0).getTime() - new Date(a?.created_at || 0).getTime()
  })
}

function toPortalCard(item) {
  const status = (item.status || 'ongoing').toLowerCase()
  const linkInfo = getSafeAppHref(item.link_url)
  const isLive = Boolean(linkInfo) && status !== 'upcoming'
  const isOngoing = !isLive && (status === 'ongoing' || status === 'active')

  return {
    id: item.id,
    title: item.name || item.title || 'SELENS App',
    description: item.description || '',
    status,
    href: isLive ? linkInfo.href : null,
    external: isLive ? linkInfo.external : false,
    isLive,
    badge: isLive ? 'Live' : isOngoing ? 'Ongoing' : 'Coming soon',
    _rank: getProjectPriorityRank(item),
    _portalOrder: item.portal_order !== undefined && item.portal_order !== null
      ? Number(item.portal_order) || 0
      : Number.POSITIVE_INFINITY,
  }
}

export function buildPortalCards(portalProjects = []) {
  const visibleProjects = (portalProjects || [])
    .filter((item) => item && item.status !== 'archived')
    .sort((a, b) => {
      const orderDiff = (Number(a.portal_order) || 0) - (Number(b.portal_order) || 0)
      if (orderDiff !== 0) return orderDiff
      return new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime()
    })

  const projectByKey = new Map()
  visibleProjects.forEach((project) => {
    const key = normalizeAppKey(project.name)
    if (key && !projectByKey.has(key)) {
      projectByKey.set(key, project)
    }
  })

  const consumedKeys = new Set()
  const merged = BUILT_IN_PORTAL_SERVICES.map((service) => {
    const key = normalizeAppKey(service.title)
    const override = projectByKey.get(key)
    if (override) {
      consumedKeys.add(key)
      return toPortalCard(override)
    }
    return toPortalCard(service)
  })

  visibleProjects.forEach((project) => {
    const key = normalizeAppKey(project.name)
    if (consumedKeys.has(key)) return
    merged.push(toPortalCard(project))
  })

  return merged
    .map((card, originalIndex) => ({ card, originalIndex }))
    .sort((a, b) => {
      const rankDiff = a.card._rank - b.card._rank
      if (rankDiff !== 0) return rankDiff

      const orderDiff = a.card._portalOrder - b.card._portalOrder
      if (orderDiff !== 0 && Number.isFinite(orderDiff)) return orderDiff

      return a.originalIndex - b.originalIndex
    })
    .map(({ card }, index) => {
      const { _rank, _portalOrder, ...publicCard } = card
      void _rank
      void _portalOrder
      return {
        ...publicCard,
        num: String(index + 1).padStart(2, '0'),
      }
    })
}
