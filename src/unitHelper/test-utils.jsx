// src/unitHelper/test-utils.jsx
import ProtectedRoute from '@components/BackendCalc/SQL_Role_Assignment';
import { render } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

/**
 * A specialized render fixture for Protected Routes.
 * It sets up the Router, the Routes, and the ProtectedRoute wrapper automatically.
 */

export const renderProtected = (ui, { 
  route = '/protected', 
  allowedRoles, 
  initialEntries = ['/protected'] 
} = {}) => {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          {/* 👈 CHANGED: Match the path in SQL_Role_Assignment.jsx */}
          <Route path="/signup-signin" element={<div data-testid="signin-page">signin</div>} />
          <Route
            path={route}
            element={<ProtectedRoute allowedRoles={allowedRoles}>{ui}</ProtectedRoute>}
          />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>
  );
};

/**
 * A generic render fixture for Public Routes (Login, Register, Landing).
 * It wraps the component in a Router without the ProtectedRoute gatekeeper.
 */
export const renderWithRouter = (ui, { 
  route = '/', 
  initialEntries = [route] 
} = {}) => {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path={route} element={ui} />
          {/* Common redirect targets we might expect */}
          <Route path="/dashboard" element={<div data-testid="dashboard-page">Dashboard</div>} />
          <Route path="/signin" element={<div data-testid="signin-page">Sign In</div>} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>
  );
};