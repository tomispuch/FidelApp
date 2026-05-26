import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

import Landing from './pages/Landing'
import Login from './pages/Login'
import FiltroPagina from './pages/public/FiltroPagina'

import AdminNegocios from './pages/admin/AdminNegocios'
import AdminCrearNegocio from './pages/admin/AdminCrearNegocio'
import AdminMetricas from './pages/admin/AdminMetricas'

import Dashboard from './pages/dashboard/Dashboard'
import Feedbacks from './pages/feedbacks/Feedbacks'
import QRPage from './pages/qr/QRPage'
import Configuracion from './pages/configuracion/Configuracion'

import ProtectedRoute from './components/ProtectedRoute'

function RootRedirect() {
  const { user, rol, loading } = useAuth()
  if (loading) return null
  if (!user) return <Landing />
  if (rol === 'admin') return <Navigate to="/admin" replace />
  return <Navigate to="/dashboard" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/r/:negocio_id" element={<FiltroPagina />} />

          {/* Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminNegocios />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/nuevo-negocio"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminCrearNegocio />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/metricas"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminMetricas />
              </ProtectedRoute>
            }
          />

          {/* Dueño */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredRole="duenio">
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/feedbacks"
            element={
              <ProtectedRoute requiredRole="duenio">
                <Feedbacks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/qr"
            element={
              <ProtectedRoute requiredRole="duenio">
                <QRPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/configuracion"
            element={
              <ProtectedRoute requiredRole="duenio">
                <Configuracion />
              </ProtectedRoute>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
