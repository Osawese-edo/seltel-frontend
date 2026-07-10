import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard'

function renderWithRouter(ui) {
  return render(<MemoryRouter>{ui}</MemoryRouter>)
}

describe('ProductCard', () => {
  const defaultProps = {
    _id: '507f1f77bcf86cd799439011',
    name: 'Test Product',
    description: 'A test product description',
    price: 29.99,
    in_stock: true,
  }

  it('renders product name', () => {
    renderWithRouter(<ProductCard {...defaultProps} />)
    expect(screen.getByText('Test Product')).toBeInTheDocument()
  })

  it('renders product price', () => {
    renderWithRouter(<ProductCard {...defaultProps} />)
    expect(screen.getByText('$29.99')).toBeInTheDocument()
  })

  it('renders product description', () => {
    renderWithRouter(<ProductCard {...defaultProps} />)
    expect(screen.getByText('A test product description')).toBeInTheDocument()
  })

  it('shows out of stock label when not in stock', () => {
    renderWithRouter(<ProductCard {...defaultProps} in_stock={false} />)
    expect(screen.getByText('Out of Stock')).toBeInTheDocument()
  })

  it('does not show out of stock label when in stock', () => {
    renderWithRouter(<ProductCard {...defaultProps} in_stock={true} />)
    expect(screen.queryByText('Out of Stock')).not.toBeInTheDocument()
  })

  it('links to product detail page', () => {
    renderWithRouter(<ProductCard {...defaultProps} />)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/product/507f1f77bcf86cd799439011')
  })
})
