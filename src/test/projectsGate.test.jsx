import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Projects from '../pages/Projects'
import * as UseAuthModule from '../context/useAuth'

const MOCK_PROJECTS = [
  {
    id: 'p-1',
    name: 'EElhanay',
    description:
      'Sparking Connections and Wiring the EE-Youths Together — December 1–3, 2026 at the H-Court and OSLA Grounds, MSU–General Santos. Explore what the event is all about, find your squad, and view all four official team rosters.',
    status: 'ongoing',
    cover_image_url: '',
    link_url: '/portal/eelhanay',
    academic_year: '2026-2027',
    committee: 'General',
    show_in_portal: true,
    portal_order: 0,
    created_at: '2026-11-30T15:00:00Z',
  },
  {
    id: 'p-2',
    name: 'ElectroStock',
    description: 'Hardware lending library for EE students.',
    status: 'ongoing',
    cover_image_url: '',
    link_url: 'https://juanlegend1.github.io/ElectroStock/index.html',
    academic_year: '2026-2027',
    committee: '3rd Year Representative',
    show_in_portal: true,
    portal_order: 1,
    created_at: '2026-11-27T01:00:00Z',
  },
]

vi.mock('../lib/supabaseClient', () => ({
  supabase: {
    from: () => ({
      select: (columns) => {
        if (columns === 'academic_year') {
          return Promise.resolve({
            data: [{ academic_year: '2026-2027' }],
            error: null,
          })
        }
        return {
          order: () => ({
            eq: () =>
              Promise.resolve({
                data: MOCK_PROJECTS,
                error: null,
              }),
          }),
        }
      },
    }),
  },
}))

describe('Projects page guest teaser and account gate', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('shows teasers and account-required popup instead of direct app links when signed out', async () => {
    vi.spyOn(UseAuthModule, 'useAuth').mockReturnValue({
      user: null,
      profile: null,
      loading: false,
      isOfficer: false,
    })

    render(
      <MemoryRouter initialEntries={['/projects']}>
        <Projects />
      </MemoryRouter>
    )

    expect(await screen.findByText('EElhanay')).toBeInTheDocument()
    expect(screen.getByText('ElectroStock')).toBeInTheDocument()

    // Direct live links are hidden for guests
    expect(screen.queryByRole('link', { name: /Open app/i })).not.toBeInTheDocument()

    const unlockButtons = screen.getAllByRole('button', { name: /Unlock app/i })
    expect(unlockButtons).toHaveLength(2)

    fireEvent.click(unlockButtons[0])
    const dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByText(/To fully view or unlock, kindly create an account/i)
    ).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Create account/i })).toHaveAttribute(
      'href',
      '/portal/signup?next=%2Fportal%2Feelhanay'
    )
  })

  it('unlocks full descriptions and live app links when signed in', async () => {
    vi.spyOn(UseAuthModule, 'useAuth').mockReturnValue({
      user: { id: 'usr-1', email: 'student@msugensan.edu.ph' },
      profile: { full_name: 'Student Member' },
      loading: false,
      isOfficer: false,
    })

    render(
      <MemoryRouter initialEntries={['/projects']}>
        <Projects />
      </MemoryRouter>
    )

    expect(await screen.findByText('EElhanay')).toBeInTheDocument()
    const openLinks = screen.getAllByRole('link', { name: /Open app/i })
    expect(openLinks).toHaveLength(2)
    expect(openLinks[0]).toHaveAttribute('href', '/portal/eelhanay')
    expect(openLinks[1]).toHaveAttribute(
      'href',
      'https://juanlegend1.github.io/ElectroStock/index.html'
    )
  })
})
