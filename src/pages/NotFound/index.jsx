import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
        <p className="text-gray-500 text-lg mb-6">Page not found</p>
        <Link to="/" className="btn-primary rounded-lg inline-flex">
          Go Home
        </Link>
      </div>
    </section>
  )
}
