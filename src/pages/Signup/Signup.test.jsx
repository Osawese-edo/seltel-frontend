import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Signup } from '../../pages/Signup'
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
      <MemoryRouter>
        <AuthProvider>{ui}</AuthProvider>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('Signup Page', () => {
  it('renders the signup form', () => {
    renderWithProviders(<Signup />)
    expect(screen.getByText('Create Account')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument()
  })

  it('renders login link', () => {
    renderWithProviders(<Signup />)
    expect(screen.getByText(/already have an account/i)).toBeInTheDocument()
    expect(screen.getByText('Sign in')).toHaveAttribute('href', '/login')
  })

  it('allows typing in all fields', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Signup />)

    await user.type(screen.getByLabelText('Full Name'), 'John Doe')
    await user.type(screen.getByLabelText('Email'), 'john@example.com')
    await user.type(screen.getByLabelText('Password'), 'password123')
    await user.type(screen.getByLabelText('Confirm Password'), 'password123')

    expect(screen.getByLabelText('Full Name')).toHaveValue('John Doe')
    expect(screen.getByLabelText('Email')).toHaveValue('john@example.com')
  })
})
