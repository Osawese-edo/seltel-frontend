import { Link } from 'react-router-dom'

const PLACEHOLDER_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80'

export function ProductCard({ id, name, description, price, image_url, in_stock }) {
  return (
    <Link to={`/product/${id}`} className="card block w-80">
      <div className="w-full h-48 overflow-hidden">
        <img
          src={image_url || PLACEHOLDER_IMAGE}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold capitalize text-gray-900">{name}</h3>
          {price > 0 && (
            <span className="text-primary-600 font-bold text-sm">${price.toFixed(2)}</span>
          )}
        </div>
        <p className="text-sm text-gray-500 line-clamp-2">{description}</p>
        {!in_stock && (
          <span className="inline-block mt-2 text-xs text-red-500 font-medium">Out of Stock</span>
        )}
      </div>
    </Link>
  )
}
