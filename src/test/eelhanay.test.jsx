import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ScrollToTop from '../components/ScrollToTop'
import {
  EELHANAY_EVENT,
  EELHANAY_TEAMS,
  EELHANAY_STATS,
  formatMemberName,
  searchEelhanayMembers,
  findRosterMatchesForProfile,
} from '../data/eelhanay'
import Eelhanay from '../pages/Eelhanay'
import * as UseAuthModule from '../context/useAuth'

const SIGNED_IN_AUTH = {
  user: {
    id: 'user-1',
    email: 'jonathan.cabansay@msugensan.edu.ph',
    user_metadata: { full_name: 'Jonathan Buyser Cabansay' },
  },
  profile: {
    full_name: 'Jonathan Buyser Cabansay',
    first_name: 'Jonathan Buyser',
    surname: 'Cabansay',
  },
  loading: false,
  isOfficer: false,
}

const SIGNED_OUT_AUTH = {
  user: null,
  profile: null,
  loading: false,
  isOfficer: false,
}

describe('EElhanay roster data and lookup helpers', () => {
  it('contains all 4 official teams with exact roster counts totaling 230 unique entries', () => {
    expect(EELHANAY_TEAMS.map((t) => [t.name, t.portrayalLabel, t.colorName, t.memberCount])).toEqual([
      ['TEAM BELA', 'Rodchael as Bela', 'Green', 58],
      ['TEAM JEO', 'Ivan as Jeo', 'Black', 55],
      ['TEAM RAHEEL', 'Justine as Raheel', 'Blue', 58],
      ['TEAM GEHLEE', 'Jay as Gehlee', 'Pink', 59],
    ])
    expect(EELHANAY_STATS.teamCount).toBe(4)
    expect(EELHANAY_STATS.totalRosterEntries).toBe(230)
    expect(EELHANAY_STATS.uniqueParticipants).toBe(230)
  })

  it('normalizes Last, First, ALL CAPS, lowercase, initials, and suffixes cleanly', () => {
    expect(formatMemberName('Cawasa, Mitchiku B.')).toBe('Mitchiku B. Cawasa')
    expect(formatMemberName('DAGSAN, AVRILYN M.')).toBe('Avrilyn M. Dagsan')
    expect(formatMemberName('LIBASA, MG ARNAN L')).toBe('MG Arnan L. Libasa')
    expect(formatMemberName('JAKE II D. GRAPANI')).toBe('Jake II D. Grapani')
    expect(formatMemberName('FG San Juan')).toBe('FG San Juan')
    expect(formatMemberName('khristina montilla')).toBe('Khristina Montilla')
    expect(formatMemberName('Jovanie M. Donaire Jr.')).toBe('Jovanie M. Donaire Jr.')
    expect(formatMemberName('Al-Harthy D. Gampong')).toBe('Al-Harthy D. Gampong')
    expect(formatMemberName('Kristoffer D. Estaño')).toBe('Kristoffer D. Estaño')
  })

  it('supports accent-insensitive and raw-order search across teams', () => {
    const estano = searchEelhanayMembers('estano')
    expect(estano).toHaveLength(1)
    expect(estano[0].displayName).toBe('Kristoffer D. Estaño')
    expect(estano[0].teamId).toBe('bela-rodchael')

    const cawasa = searchEelhanayMembers('cawasa mitchiku')
    expect(cawasa).toHaveLength(1)
    expect(cawasa[0].displayName).toBe('Mitchiku B. Cawasa')

    const parillaAll = searchEelhanayMembers('Rajaint Parilla')
    expect(parillaAll).toHaveLength(1)
    expect(parillaAll[0].teamId).toBe('gehlee-jay')

    const parillaOtherTeam = searchEelhanayMembers('Rajaint Parilla', 'raheel-justine')
    expect(parillaOtherTeam).toHaveLength(0)
  })

  it('matches signed-in Student Portal profile names with or without middle initials', () => {
    const matchesWithMi = findRosterMatchesForProfile(
      { full_name: 'Jonathan Buyser Cabansay' },
      null
    )
    expect(matchesWithMi).toHaveLength(1)
    expect(matchesWithMi[0].teamId).toBe('gehlee-jay')

    const matchesWithoutMi = findRosterMatchesForProfile(
      { first_name: 'Brent Ezekiel', surname: 'Magsano' },
      null
    )
    expect(matchesWithoutMi).toHaveLength(1)
    expect(matchesWithoutMi[0].teamId).toBe('jeo-ivan')
  })
})

describe('Eelhanay page UI', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.spyOn(UseAuthModule, 'useAuth').mockReturnValue(SIGNED_IN_AUTH)
  })

  it('shows only overview teaser and account-required popup when signed out', () => {
    vi.spyOn(UseAuthModule, 'useAuth').mockReturnValue(SIGNED_OUT_AUTH)

    render(
      <MemoryRouter initialEntries={['/portal/eelhanay']}>
        <Eelhanay />
      </MemoryRouter>
    )

    // Popup prompts account creation right away
    const dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByText(/To fully view or unlock, kindly create an account/i)
    ).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Create account/i })).toHaveAttribute(
      'href',
      '/portal/signup?next=%2Fportal%2Feelhanay'
    )

    // Full member roster is not exposed in DOM for guests
    expect(screen.queryByText('Jonathan Buyser Cabansay')).not.toBeInTheDocument()
    expect(screen.queryByText('Louie Daniel T. Llamera')).not.toBeInTheDocument()

    // Dismiss popup to view teaser, then click a locked squad teaser to reopen
    fireEvent.click(within(dialog).getByRole('button', { name: /View teaser only/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByText(/What EElhanay is all about/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /TEAM BELA/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('does not scroll to top when switching team filters or opening a member card', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

    render(
      <MemoryRouter initialEntries={['/portal/eelhanay']}>
        <ScrollToTop />
        <Eelhanay />
      </MemoryRouter>
    )

    scrollToSpy.mockClear()

    // Click a team filter button
    const filterGroup = screen.getByRole('group', { name: /Filter by team/i })
    fireEvent.click(within(filterGroup).getByText('Team Jeo (Ivan)'))
    expect(scrollToSpy).not.toHaveBeenCalled()

    // Open and close a member recognition card
    fireEvent.click(screen.getByText('Brent Ezekiel J. Magsano'))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(scrollToSpy).not.toHaveBeenCalled()

    fireEvent.click(within(dialog).getByLabelText(/Close participant card/i))
    expect(scrollToSpy).not.toHaveBeenCalled()

    scrollToSpy.mockRestore()
  })

  it('renders event details, auto-matched student banner, search, empty state, and recognition modal', () => {
    render(
      <MemoryRouter initialEntries={['/portal/eelhanay']}>
        <Eelhanay />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { level: 1, name: /EElhanay/i })).toBeInTheDocument()
    expect(screen.getByText(EELHANAY_EVENT.tagline)).toBeInTheDocument()
    expect(screen.getByText(/Matched to your Student Portal account/i)).toBeInTheDocument()
    expect(screen.getByText(/You're on Team Gehlee, Jonathan Buyser Cabansay/i)).toBeInTheDocument()
    expect(screen.getAllByText(/Led by Jay as Gehlee/i).length).toBeGreaterThanOrEqual(1)

    const searchInput = screen.getByLabelText(/Find your name or squad/i)
    fireEvent.change(searchInput, { target: { value: 'Dagsan' } })
    expect(screen.getByRole('button', { name: /Avrilyn M. Dagsan/i })).toBeInTheDocument()

    // Open personalized recognition modal
    fireEvent.click(screen.getByRole('button', { name: /Avrilyn M. Dagsan/i }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(within(dialog).getByText(/Official EElhanay Recognition Citation/i)).toBeInTheDocument()
    expect(within(dialog).getByText(/Given this 3rd day of December at the OSLA Grounds/i)).toBeInTheDocument()

    // Close modal
    fireEvent.click(screen.getByRole('button', { name: /Close participant card/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // Empty state on unmatched query
    fireEvent.change(searchInput, { target: { value: 'zzzz-no-such-student' } })
    expect(screen.getByText(/No matching member found/i)).toBeInTheDocument()
  })
})
