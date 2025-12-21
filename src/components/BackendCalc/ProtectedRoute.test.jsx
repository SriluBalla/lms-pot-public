import { screen, waitFor } from '@testing-library/react';
import { DB_RESPONSES, TEST_USERS } from '@unit/auth-data.js';
import { mockSupabase, resetAllMocks } from '@unit/supabase-mocks.jsx';
import { renderProtected } from '@unit/test-utils.jsx';
import { beforeEach, describe, it, vi } from 'vitest';

describe('ProtectedRoute', () => {
  beforeEach(() => {
    resetAllMocks();
  });

  it('redirects to /signin when no session is present', async () => {
    // Arrange: ensure getUser returns null user
    mockSupabase.auth.getUser = vi.fn().mockResolvedValue({ data: { user: TEST_USERS.NONE }, error: null });

    // Act
    renderProtected(<div data-testid="child">secret</div>);

    // Assert: wait for navigation to occur
    await waitFor(() => {
      expect(screen.getByTestId('signin-page')).toBeInTheDocument();
    });
  });

  it('renders children when user has allowed role', async () => {
    // Arrange: mock a logged-in user
    mockSupabase.auth.getUser = vi.fn().mockResolvedValue({ data: { user: TEST_USERS.ADMIN }, error: null });

    // Mock DB role query to return role 'admin'
    mockSupabase.from = vi.fn(() => ({
      select: () => ({
        eq: () => ({ maybeSingle: () => Promise.resolve(DB_RESPONSES.ROLE_ADMIN) }),
      }),
    }));

    // Act
    renderProtected(<div data-testid="child">secret</div>);

    // Assert: child is shown
    await waitFor(() => {
      expect(screen.getByTestId('child')).toBeInTheDocument();
    });
  });

  it('redirects when user has a role that is not allowed', async () => {
    // Arrange: logged-in user
    mockSupabase.auth.getUser = vi.fn().mockResolvedValue({ data: { user: TEST_USERS.GUEST }, error: null });

    // DB returns role 'guest'
    mockSupabase.from = vi.fn(() => ({
      select: () => ({
        eq: () => ({ maybeSingle: () => Promise.resolve(DB_RESPONSES.ROLE_GUEST) }),
      }),
    }));

    // Act: require 'admin' role
    renderProtected(<div data-testid="child">secret</div>, {
      allowedRoles: ['admin'],
    });

    // Assert: redirected to signin
    await waitFor(() => {
      expect(screen.getByTestId('signin-page')).toBeInTheDocument();
    });
  });

  it('handles role-fetch errors and denies access when role cannot be determined', async () => {
    // Spy on console.error to ensure error path is exercised
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    mockSupabase.auth.getUser = vi.fn().mockResolvedValue({ data: { user: TEST_USERS.ADMIN }, error: null });

    // Simulate DB error
    mockSupabase.from = vi.fn(() => ({
      select: () => ({
        eq: () => ({ maybeSingle: () => Promise.resolve(DB_RESPONSES.ROLE_ERROR) }),
      }),
    }));

    // Act: require 'admin' role
    renderProtected(<div data-testid="child">secret</div>, {
      allowedRoles: ['admin'],
    });

    await waitFor(() => {
      expect(screen.getByTestId('signin-page')).toBeInTheDocument();
    });

    expect(errSpy).toHaveBeenCalled();
    errSpy.mockRestore();
  });
});
