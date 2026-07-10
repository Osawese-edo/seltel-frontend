import { Link } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import { useAuth } from '@/providers/AuthProvider'

export function Header() {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <header className="w-full h-16 border-b border-gray-100">
      <nav className="container h-full flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">
          <span className="text-primary-500">Selt</span>el
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            Products
          </Link>

          <div className="text-xl text-gray-400">
            <FaShoppingCart />
          </div>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">{user?.email}</span>
              <button
                onClick={logout}
                className="btn-secondary text-sm rounded-lg"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="btn-primary text-sm rounded-lg"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}
