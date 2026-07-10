import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Header } from '../../components/Header'
import { AuthProvider } from '../../providers/AuthProvider'

vi.mock('../../services/auth', () => ({
  authService: {
    getMe: vi.fn().mockRejectedValue(new Error('Not authenticated')),
    login: vi.fn(),
    signup: vi.fn(),
  },
}))

function renderWithProviders(ui) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>{ui}</AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

describe('Header', () => {
  it('renders the brand name', () => {
    renderWithProviders(<Header />)
    expect(screen.getByText('Selt')).toBeInTheDocument()
    expect(screen.getByText('el')).toBeInTheDocument()
  })

  it('renders login link when not authenticated', () => {
    renderWithProviders(<Header />)
    expect(screen.getByText('Login')).toBeInTheDocument()
  })

  it('renders products link', () => {
    renderWithProviders(<Header />)
    expect(screen.getByText('Products')).toBeInTheDocument()
  })
})
