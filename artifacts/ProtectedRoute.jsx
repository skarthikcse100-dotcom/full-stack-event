import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useApp } from './AppContext'

export default function ProtectedRoute({ allowedRoles }) {
  const { currentUser } = useApp()
  const location = useLocation()

  if (!currentUser) return <Navigate to="/login" state={{ from: location }} replace />
  if (!allowedRoles.includes(currentUser.role)) {
    return <Navigate to={'/' + currentUser.role} replace />
  }
  return <Outlet />
}
