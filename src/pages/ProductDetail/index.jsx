import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { productsService } from '@/services/products'
import { LoadingSpinner } from '@/components/LoadingSpinner'

const PLACEHOLDER_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'

export function ProductDetail() {
  const { id } = useParams()

  const { isLoading, error, data: product } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productsService.getProduct(id),
  })

  if (isLoading) return <LoadingSpinner />

  if (error) {
    return (
      <div className="container py-12 text-center">
        <p className="text-red-500 text-lg">Product not found</p>
        <Link to="/" className="btn-primary rounded-lg mt-4 inline-flex">
          Back to Products
        </Link>
      </div>
    )
  }

  return (
    <section className="container py-8">
      <Link to="/" className="text-primary-500 hover:text-primary-600 text-sm mb-4 inline-block">
        &larr; Back to Products
      </Link>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/2">
          <img
            src={product.image_url || PLACEHOLDER_IMAGE}
            alt={product.name}
            className="w-full h-auto rounded-xl object-cover"
          />
        </div>
        <div className="w-full md:w-1/2 py-4">
          <h1 className="text-3xl font-bold capitalize mb-4">{product.name}</h1>
          {product.price > 0 && (
            <p className="text-2xl text-primary-600 font-bold mb-4">
              ${product.price.toFixed(2)}
            </p>
          )}
          {product.category && (
            <span className="inline-block bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full mb-4">
              {product.category}
            </span>
          )}
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
          <div className="flex items-center gap-4">
            <span
              className={`text-sm font-medium ${
                product.in_stock ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {product.in_stock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
