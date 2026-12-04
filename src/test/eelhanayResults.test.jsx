import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ScrollToTop from '../components/ScrollToTop'
import {
  EELHANAY_RESULTS_SUMMARY,
  EELHANAY_SCOREBOARD_EVENTS,
  EELHANAY_TEAM_STANDINGS,
  EELHANAY_STANDINGS_BY_TEAM_ID,
} from '../data/eelhanayResults'
import EelhanayResults from '../pages/EelhanayResults'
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

describe('EElhanay Master Scoreboard calculations', () => {
  it('computes exact overall points and ranks matching the official scoreboard sheet', () => {
    expect(EELHANAY_RESULTS_SUMMARY).toEqual({
      totalEvents: 11,
      finalizedEvents: 8,
      pendingEvents: 3,
      majorEvents: 4,
      minorEvents: 4,
    })

    expect(
      EELHANAY_TEAM_STANDINGS.map((t) => [t.rank, t.teamName, t.totalPoints])
    ).toEqual([
      [1, 'TEAM RAHEEL', 119],
      [2, 'TEAM BELA', 108],
      [3, 'TEAM GEHLEE', 99],
      [4, 'TEAM JEO', 97],
    ])

    expect(EELHANAY_STANDINGS_BY_TEAM_ID['bela-rodchael'].counts).toMatchObject({
      champion: 2,
      '1st': 3,
      '2nd': 2,
      '3rd': 1,
    })
    expect(EELHANAY_STANDINGS_BY_TEAM_ID['raheel-justine'].counts).toMatchObject({
      champion: 3,
      '1st': 2,
      '2nd': 0,
      '3rd': 3,
    })
  })

  it('detects tied placements on Pinoy Henyo and marks pending events cleanly', () => {
    const pinoyHenyo = EELHANAY_SCOREBOARD_EVENTS.find((e) => e.id === 'pinoy-henyo')
    expect(pinoyHenyo.byTeamId['raheel-justine'].placement.shortLabel).toBe('Champion')
    expect(pinoyHenyo.byTeamId['bela-rodchael'].placement.shortLabel).toBe('1st')
    expect(pinoyHenyo.byTeamId['bela-rodchael'].isTied).toBe(true)
    expect(pinoyHenyo.byTeamId['jeo-ivan'].placement.shortLabel).toBe('1st')
    expect(pinoyHenyo.byTeamId['jeo-ivan'].isTied).toBe(true)
    expect(pinoyHenyo.byTeamId['gehlee-jay'].placement.shortLabel).toBe('2nd')
    expect(pinoyHenyo.byTeamId['gehlee-jay'].isTied).toBe(false)

    const bahayKubo = EELHANAY_SCOREBOARD_EVENTS.find((e) => e.id === 'bahay-kubo')
    expect(bahayKubo.isPending).toBe(true)
    expect(bahayKubo.byTeamId['bela-rodchael'].placement.shortLabel).toBe('Pending')
  })
})

describe('EelhanayResults page UI', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.spyOn(UseAuthModule, 'useAuth').mockReturnValue(SIGNED_IN_AUTH)
  })

  it('gates full scoreboard behind account-required popup when signed out', () => {
    vi.spyOn(UseAuthModule, 'useAuth').mockReturnValue(SIGNED_OUT_AUTH)

    render(
      <MemoryRouter initialEntries={['/portal/eelhanay/results']}>
        <EelhanayResults />
      </MemoryRouter>
    )

    const dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByText(/To fully view or unlock, kindly create an account/i)
    ).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Create account/i })).toHaveAttribute(
      'href',
      '/portal/signup?next=%2Fportal%2Feelhanay%2Fresults'
    )

    // No team totals exposed in DOM while signed out
    expect(screen.queryByText('119')).not.toBeInTheDocument()
    expect(screen.queryByText('108')).not.toBeInTheDocument()

    // Dismiss popup to view teaser, then click a locked event to reopen
    fireEvent.click(within(dialog).getByRole('button', { name: /View teaser only/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Fun Run/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('renders standings, event filters, and focused team breakdown when signed in without jumping scroll', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

    render(
      <MemoryRouter initialEntries={['/portal/eelhanay/results']}>
        <ScrollToTop />
        <EelhanayResults />
      </MemoryRouter>
    )

    scrollToSpy.mockClear()

    expect(screen.getByRole('heading', { level: 1, name: /EElhanay Results/i })).toBeInTheDocument()
    expect(screen.getAllByText(/As of 9:41 PM, December 01, 2026/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('Your team')).toBeInTheDocument()
    expect(screen.getAllByText('119').length).toBeGreaterThanOrEqual(1)

    // Filter to Pending events
    const eventFilterGroup = screen.getByRole('group', { name: /Filter events/i })
    fireEvent.click(within(eventFilterGroup).getByText('Pending'))
    expect(scrollToSpy).not.toHaveBeenCalled()
    expect(screen.getAllByText('Bahay Kubo').length).toBeGreaterThanOrEqual(1)
    expect(screen.queryByText('Fun Run')).not.toBeInTheDocument()

    // Reset to All events and focus on Team Bela
    fireEvent.click(within(eventFilterGroup).getByText('All events'))
    const teamFilterGroup = screen.getByRole('group', { name: /Filter scoreboard by team/i })
    fireEvent.click(within(teamFilterGroup).getByText('Team Bela'))
    expect(scrollToSpy).not.toHaveBeenCalled()
    expect(screen.getByText(/Led by Rodchael as Bela/i)).toBeInTheDocument()
    expect(screen.getByText('108 pts')).toBeInTheDocument()

    scrollToSpy.mockRestore()
  })
})
