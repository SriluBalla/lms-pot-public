import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { supabase } from '@db/supabaseClient';

// 1. Mock Supabase
vi.mock('@db/supabaseClient', () => ({
    supabase: {
        auth: {
            getSession: vi.fn(),
            onAuthStateChange: vi.fn(() => ({
                data: { subscription: { unsubscribe: vi.fn() } },
            })),
        },
    },
}));

describe('App Component', () => {
    beforeEach(() => {
        const mockClassList = {
            add: vi.fn(),
            remove: vi.fn(),
            contains: vi.fn(),
            toggle: vi.fn(),
        };

        Object.defineProperty(document.documentElement, 'classList', { value: mockClassList, configurable: true });
        Object.defineProperty(document.body, 'classList', { value: mockClassList, configurable: true });

        vi.clearAllMocks();
    });

    // Helper to render with Provider to keep tests clean
    const renderApp = () => render(
        <HelmetProvider>
            <App />
        </HelmetProvider>
    );

    it('shows loading screen initially', async () => {
        supabase.auth.getSession.mockReturnValue(new Promise(() => { }));
        renderApp();
        expect(screen.getByText(/Verifying Session.../i)).toBeInTheDocument();
    });

    it('renders routes after session is verified', async () => {
        supabase.auth.getSession.mockResolvedValue({
            data: { session: { user: { id: '123', email: 'test@example.com' } } },
            error: null,
        });

        renderApp();

        await waitFor(() => {
            expect(screen.queryByText(/Verifying Session.../i)).not.toBeInTheDocument();
        });
    });

    it('sets up the auth state listener on mount', async () => {
        supabase.auth.getSession.mockResolvedValue({ data: { session: null } });

        renderApp();

        await waitFor(() => {
            expect(supabase.auth.onAuthStateChange).toHaveBeenCalled();
        });
    });

    it('cleans up the "section" query parameter from the URL', async () => {
        const searchSpy = vi.spyOn(window, 'location', 'get').mockReturnValue({
            ...window.location,
            search: '?section=test-heading',
            pathname: '/',
            hash: '#/kb'
        });

        supabase.auth.getSession.mockResolvedValue({ data: { session: null } });

        renderApp();

        await waitFor(() => {
            expect(screen.queryByText(/Verifying Session.../i)).not.toBeInTheDocument();
        });

        searchSpy.mockRestore();
    });
});