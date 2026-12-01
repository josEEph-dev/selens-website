import { describe, it, expect } from 'vitest'
import {
  buildPortalAuthUrl,
  buildPortalCards,
  getSafeAppHref,
  getSafeReturnPath,
  slugifyProjectId,
  sortProjectsByPriority,
} from '../lib/portalApps'

describe('portalApps helpers', () => {
  it('allows http, https, and relative paths while rejecting unsafe URLs', () => {
    expect(getSafeAppHref('https://juanlegend1.github.io/ElectroStock/index.html')).toEqual({
      href: 'https://juanlegend1.github.io/ElectroStock/index.html',
      external: true,
    })
    expect(getSafeAppHref('/portal/teechpoints')).toEqual({
      href: '/portal/teechpoints',
      external: false,
    })
    expect(getSafeAppHref('javascript:alert(1)')).toBeNull()
    expect(getSafeAppHref('//evil.example.com')).toBeNull()
    expect(getSafeAppHref('   ')).toBeNull()
  })

  it('sanitizes return paths and builds portal auth redirect URLs safely', () => {
    expect(getSafeReturnPath('/portal/eelhanay')).toBe('/portal/eelhanay')
    expect(getSafeReturnPath('https://evil.example.com')).toBe('/portal')
    expect(getSafeReturnPath('//evil.example.com')).toBe('/portal')
    expect(buildPortalAuthUrl('/portal/signup', '/portal/eelhanay')).toBe(
      '/portal/signup?next=%2Fportal%2Feelhanay'
    )
    expect(buildPortalAuthUrl('/portal/signin', '/portal')).toBe('/portal/signin')
  })

  it('slugifies project names into anchor IDs', () => {
    expect(slugifyProjectId('ElectroStock')).toBe('electrostock')
    expect(slugifyProjectId('BayadEE: Students Fines Monitoring')).toBe(
      'bayadee-students-fines-monitoring'
    )
  })

  it('orders Student Portal cards by Live > Ongoing > Coming soon, respecting portal_order within tiers', () => {
    const cards = buildPortalCards([
      {
        id: 'proj-2',
        name: 'EEngiquest',
        description: 'Use your SELENS account',
        status: 'upcoming',
        link_url: 'https://eengiquest.example.com',
        portal_order: 2,
        created_at: '2026-11-27T00:00:00Z',
      },
      {
        id: 'proj-3',
        name: 'BayadEE',
        description: 'Fines monitoring portal',
        status: 'ongoing',
        link_url: '',
        portal_order: 3,
        created_at: '2026-11-28T00:00:00Z',
      },
      {
        id: 'proj-1',
        name: 'ElectroStock',
        description: 'Hardware lending library',
        status: 'ongoing',
        link_url: 'https://juanlegend1.github.io/ElectroStock/index.html',
        portal_order: 1,
        created_at: '2026-11-27T01:00:00Z',
      },
      {
        id: 'proj-0',
        name: 'EElhanay',
        description: 'Departmental fellowship and team rosters',
        status: 'ongoing',
        link_url: '/portal/eelhanay',
        portal_order: 0,
        created_at: '2026-11-30T00:00:00Z',
      },
    ])

    expect(cards.map((c) => [c.num, c.title, c.badge, c.isLive])).toEqual([
      ['01', 'EElhanay', 'Live', true],
      ['02', 'ElectroStock', 'Live', true],
      ['03', 'BayadEE', 'Ongoing', false],
      ['04', 'TEEchPoints', 'Coming soon', false],
      ['05', 'Document Requests', 'Coming soon', false],
      ['06', 'EEngiquest', 'Coming soon', false],
    ])
    expect(cards[0].href).toBe('/portal/eelhanay')
    expect(cards[0].external).toBe(false)
    expect(cards[1].href).toBe('https://juanlegend1.github.io/ElectroStock/index.html')
    expect(cards[1].external).toBe(true)
    expect(cards[5].href).toBeNull()
  })

  it('sorts Projects directory items as Live > Ongoing > Upcoming > Completed', () => {
    const sorted = sortProjectsByPriority([
      {
        id: 'up',
        name: 'EEngiquest',
        status: 'upcoming',
        link_url: '',
        show_in_portal: true,
        portal_order: 2,
        created_at: '2026-11-29T00:00:00Z',
      },
      {
        id: 'done',
        name: 'Past Drive',
        status: 'completed',
        link_url: '',
        show_in_portal: false,
        portal_order: 0,
        created_at: '2026-11-30T00:00:00Z',
      },
      {
        id: 'ongoing-only',
        name: 'BayadEE',
        status: 'ongoing',
        link_url: '',
        show_in_portal: false,
        portal_order: 0,
        created_at: '2026-11-28T00:00:00Z',
      },
      {
        id: 'live-2',
        name: 'ElectroStock',
        status: 'ongoing',
        link_url: 'https://juanlegend1.github.io/ElectroStock/index.html',
        show_in_portal: true,
        portal_order: 1,
        created_at: '2026-11-27T00:00:00Z',
      },
      {
        id: 'live-1',
        name: 'EElhanay',
        status: 'ongoing',
        link_url: '/portal/eelhanay',
        show_in_portal: true,
        portal_order: 0,
        created_at: '2026-11-30T00:00:00Z',
      },
    ])

    expect(sorted.map((p) => p.name)).toEqual([
      'EElhanay',
      'ElectroStock',
      'BayadEE',
      'EEngiquest',
      'Past Drive',
    ])
  })

  it('overrides built-in service card instead of duplicating when name matches', () => {
    const cards = buildPortalCards([
      {
        id: 'proj-tp',
        name: 'TEEchPoints',
        description: 'Check your live points.',
        status: 'ongoing',
        link_url: 'https://teechpoints.example.com',
        portal_order: 1,
        created_at: '2026-11-27T00:00:00Z',
      },
    ])

    expect(cards).toHaveLength(2)
    expect(cards[0]).toMatchObject({
      num: '01',
      title: 'TEEchPoints',
      badge: 'Live',
      isLive: true,
      href: 'https://teechpoints.example.com/',
    })
  })
})
