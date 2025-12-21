// src/codeChecks/unitHelper/test-harness.jsx

import { fireEvent, render, screen } from '@testing-library/react';
// 🚨 CRITICAL FIX: Import HelmetProvider
import SignUpIn from '@pages/Auth/SignUpIn';
import { HelmetProvider } from 'react-helmet-async';
import { mockSupabase } from './supabase-mocks';
// ... (Define SELECTORS)

/**
 * Renders the SignUpIn component and provides tools for interaction.
 */
export const renderSignUpIn = (initialProps = {}) => {
    
    // 1. RENDER the component, wrapped in HelmetProvider
    const renderResult = render(
        // The HelmetProvider must wrap the entire component tree 
        // that uses react-helmet-async (Layout, Header, etc.)
        <HelmetProvider> 
            <SignUpIn {...initialProps} />
        </HelmetProvider>
    );
    
    // 2. DEFINE interaction handler
    const submitForm = () => {
        const form = screen.getByRole('form', { name: /Auth Form/i }); 
        fireEvent.submit(form);
    };

    // 3. RETURN the useful elements and helpers
    return {
        ...renderResult, 
        form: screen.getByRole('form', { name: /Auth Form/i }),
        emailInput: screen.getByLabelText(/Email/i),
        submitButton: screen.getByRole('button', { name: /Send Login Link/i }),
        submitForm,
        mockSupabase,
    };
};
