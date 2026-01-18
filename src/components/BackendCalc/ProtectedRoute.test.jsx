// src/components/BackendCalc/ProtectedRoute.test.jsx
import { screen, waitFor } from '@testing-library/react';
import { DB_RESPONSES, TEST_USERS } from '@unit/auth-data.js';
import { mockSupabase, resetAllMocks } from '@unit/supabase-mocks.jsx';
import { renderProtected } from '@unit/test-utils.jsx';
import { beforeEach, describe, it, vi, expect } from 'vitest';

describe('ProtectedRoute', () => {
  beforeEach(() => {
    resetAllMocks();
  });

  it('redirects to /signup-signin when no session is present', async () => {
    // Arrange: Mock no user session
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user: null }, error: null });

    // Act
    renderProtected(<div data-testid="child">Secret</div>);

    // Assert: We look for the login container/page. 
    // Note: Ensure your Mock Sign-In page has data-testid="signin-page"
    await waitFor(() => {
      expect(screen.getByTestId('signin-page')).toBeInTheDocument();
    });
  });

  it('renders children when user has allowed role', async () => {
    // Arrange: Mock admin user
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user: TEST_USERS.ADMIN }, error: null });

    // Mock DB role query: matching your Supabase helper logic
    mockSupabase.from.mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue(DB_RESPONSES.ROLE_ADMIN)
    });

    // Act
    renderProtected(<div data-testid="child">secret content</div>, {
      allowedRoles: ['admin', 'superadmin']
    });

    // Assert
    await waitFor(() => {
      expect(screen.getByTestId('child')).toBeInTheDocument();
      expect(screen.queryByTestId('signin-page')).not.toBeInTheDocument();
    });
  });

  it('redirects to login when user has a role that is NOT allowed', async () => {
    // Arrange: User is a 'user', but we require 'admin'
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user: TEST_USERS.GUEST }, error: null });

    mockSupabase.from.mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue(DB_RESPONSES.ROLE_GUEST)
    });

    // Act
    renderProtected(<div data-testid="child">admin only content</div>, {
      allowedRoles: ['admin'],
    });

    // Assert
    await waitFor(() => {
      expect(screen.getByTestId('signin-page')).toBeInTheDocument();
      expect(screen.queryByTestId('child')).not.toBeInTheDocument();
    });
  });

  it('denies access if Supabase role fetch fails', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user: TEST_USERS.ADMIN }, error: null });

    // Simulate database failure
    mockSupabase.from.mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: null, error: { message: 'DB Error' } })
    });

    renderProtected(<div data-testid="child">secret</div>, { allowedRoles: ['admin'] });

    await waitFor(() => {
      expect(screen.getByTestId('signin-page')).toBeInTheDocument();
    });

    expect(errSpy).toHaveBeenCalled();
    errSpy.mockRestore();
  });
});