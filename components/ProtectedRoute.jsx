import { Navigate, useLocation } from 'react-router-dom'
import { getAccessToken, getCurrentUser } from '../utils/storage'

export default function ProtectedRoute({ children, requiredRole }) {
  const location = useLocation()
  const token = getAccessToken()
  const user = getCurrentUser()

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (requiredRole) {
    const roles = user?.roles || []
    if (!roles.includes(requiredRole) && !roles.includes('ROLE_ADMIN')) {
      return <Navigate to="/dashboard" replace />
    }
  }

  return children
}
