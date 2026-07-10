import { useQuery } from '@tanstack/react-query'
import { productsService } from '@/services/products'
import { ProductCard } from '@/components/ProductCard'
import { EmptyState } from '@/components/EmptyState'
import { LoadingSpinner } from '@/components/LoadingSpinner'

export function Home() {
  const { isLoading, error, data: products } = useQuery({
    queryKey: ['products'],
    queryFn: () => productsService.getProducts(),
  })

  if (isLoading) return <LoadingSpinner />

  if (error) {
    return (
      <div className="container py-12">
        <div className="text-center text-red-500">
          <p className="text-lg">Failed to load products</p>
          <p className="text-sm mt-2">{error.message}</p>
        </div>
      </div>
    )
  }

  if (!products?.length) {
    return (
      <EmptyState
        message="No products available yet"
        actionText="Browse later"
        actionTo="/"
      />
    )
  }

  return (
    <section className="container py-8">
      <h1 className="text-2xl font-bold mb-6">Products</h1>
      <div className="flex flex-wrap gap-6 justify-center">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  )
}
