import type { ReactElement } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/auth/Login';
import AppLayout from '../components/layout/AppLayout';
import AdminDashboard from '../pages/dashboard/AdminDashboard';
import PilotDashboard from '../pages/dashboard/PilotDashboard';
import ClientDashboard from '../pages/dashboard/ClientDashboard';
import { useAuthStore } from '../store/authStore';
import VuelosList from '../pages/vuelos/VuelosList';
import UsuariosList from '../pages/usuarios/UsuariosList';
import ClientesList from '../pages/clientes/ClientesList';
import PilotosList from '../pages/pilotos/PilotosList';
import UsuarioForm from '../pages/usuarios/UsuarioForm';
import RememberPassword from '../pages/auth/RememberPassword';
import VueloForm from '../pages/vuelos/VueloForm';

function ProtectedRoute({
  children,
  roles,
}: {
  children: ReactElement;
  roles?: Array<'ADMIN' | 'PILOTO' | 'CLIENTE'>;
}) {
  const user = useAuthStore((state) => state.user);
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.rol)) return <Navigate to="/login" replace />;
  return children;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/remember" element={<RememberPassword />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard">
            <Route index element={<Navigate to="/dashboard/admin" replace />} />
            <Route
              path="admin"
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="piloto"
              element={
                <ProtectedRoute roles={['PILOTO']}>
                  <PilotDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="cliente"
              element={
                <ProtectedRoute roles={['CLIENTE']}>
                  <ClientDashboard />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route
            path="vuelos"
            element={
              <ProtectedRoute roles={['ADMIN', 'PILOTO', 'CLIENTE']}>
                <VuelosList />
              </ProtectedRoute>
            }
          />
                    <Route
            path="vuelos/nuevo"
            element={
              <ProtectedRoute roles={['ADMIN']}>
                <VueloForm />
              </ProtectedRoute>
            }
          />
          <Route
  path="vuelos/:id/editar"
  element={
    <ProtectedRoute roles={['ADMIN']}>
      <VueloForm />
    </ProtectedRoute>
  }
/>
                    <Route
            path="usuarios"
            element={
              <ProtectedRoute roles={['ADMIN']}>
                <UsuariosList />
              </ProtectedRoute>
            }
          />
          <Route
  path="usuarios/nuevo"
  element={
    <ProtectedRoute roles={['ADMIN']}>
      <UsuarioForm />
    </ProtectedRoute>
  }
/>
<Route
  path="usuarios/:id/editar"
  element={
    <ProtectedRoute roles={['ADMIN']}>
      <UsuarioForm />
    </ProtectedRoute>
  }
/>
          <Route
            path="clientes"
            element={
              <ProtectedRoute roles={['ADMIN']}>
                <ClientesList />
              </ProtectedRoute>
            }
          />

          <Route
            path="pilotos"
            element={
              <ProtectedRoute roles={['ADMIN']}>
                <PilotosList />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}