import { Link } from 'react-router-dom'

export function EmptyState({ message = 'No items found', actionText, actionTo }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <p className="text-gray-500 text-lg mb-4">{message}</p>
      {actionText && actionTo && (
        <Link to={actionTo} className="btn-primary rounded-lg">
          {actionText}
        </Link>
      )}
    </div>
  )
}
