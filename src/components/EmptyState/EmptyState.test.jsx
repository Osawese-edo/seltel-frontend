import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { EmptyState } from '../../components/EmptyState'

describe('EmptyState', () => {
  it('renders default message', () => {
    render(<EmptyState />)
    expect(screen.getByText('No items found')).toBeInTheDocument()
  })

  it('renders custom message', () => {
    render(<EmptyState message="No products yet" />)
    expect(screen.getByText('No products yet')).toBeInTheDocument()
  })

  it('renders action link when provided', () => {
    render(
      <EmptyState
        message="Nothing here"
        actionText="Go Home"
        actionTo="/"
      />
    )
    const link = screen.getByText('Go Home')
    expect(link).toBeInTheDocument()
    expect(link.closest('a')).toHaveAttribute('href', '/')
  })

  it('does not render action link when not provided', () => {
    render(<EmptyState message="Nothing here" />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
