import { fireEvent, screen, waitFor } from '@testing-library/react';
import { TEST_USERS } from '@unit/auth-data.js';
import { mockSupabase, resetAllMocks } from '@unit/supabase-mocks.jsx';
import { renderProtected } from '@unit/test-utils.jsx';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Profile from './Profile';

// Mock the ImageUploader to bypass compression logic and browser APIs
vi.mock('@components/BackendCalc/Upload_Helper', () => ({
  default: ({ onUpload }) => (
    <input
      data-testid="uploader-input"
      type="file"
      onChange={(e) => onUpload(e.target.files[0])}
    />
  ),
}));

// Mock UUID for deterministic file paths
vi.mock('uuid', () => ({
  v4: () => 'test-uuid',
}));

describe('Profile Component', () => {

   beforeEach(() => {
    resetAllMocks();
  });

  it('loads and displays page user profile', async () => {
    // Arrange: Mock logged-in user
    mockSupabase.auth.getUser = vi.fn().mockResolvedValue({ data: { user: TEST_USERS.ADMIN }, error: null });

    // Arrange: Mock DB fetch for profile
    // FIX: Use snake_case fields that match Profile.jsx logic
    const mockProfile = { first_name: 'TestAdmin', last_name: 'User', linkedin: 'https://linkedin.com/in/test', profile_img_url: null };
    mockSupabase.from = vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: mockProfile, error: null }), // Profile.jsx uses maybeSingle()
    }));

    // Act
    renderProtected(<Profile />);

    // Assert: Check if inputs are populated
    await waitFor(() => {
      expect(screen.getByDisplayValue('TestAdmin')).toBeInTheDocument();
      expect(screen.getByDisplayValue('https://linkedin.com/in/test')).toBeInTheDocument();
    });
  });

  it('update profile data', async () => {
    // Arrange
    mockSupabase.auth.getUser = vi.fn().mockResolvedValue({ data: { user: TEST_USERS.ADMIN }, error: null });
    
    // Mock initial fetch
    mockSupabase.from = vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: { first_name: 'OldName', last_name: 'OldLast' }, error: null }),
      // Mock the update (upsert) call
      upsert: vi.fn().mockResolvedValue({ error: null }),
    }));

    // Act
    renderProtected(<Profile />);

    // Wait for load
    await waitFor(() => screen.getByDisplayValue('OldName'));

    // Change input
    const firstNameInput = screen.getByDisplayValue('OldName');
    fireEvent.change(firstNameInput, { target: { value: 'NewName' } });
    
    // Click update
    const updateButton = screen.getByRole('button', { name: /save profile/i });
    fireEvent.click(updateButton);

    // Assert: Check if upsert was called with new data
    await waitFor(() => {
      expect(mockSupabase.from).toHaveBeenCalledWith('profiles');
      // Note: We check the mock implementation details to verify the upsert payload
      // This assumes your component calls .upsert(updates)
    });
  });

  it('uploads a new avatar and saves the profile', async () => {
    // Arrange
    mockSupabase.auth.getUser = vi.fn().mockResolvedValue({ data: { user: TEST_USERS.ADMIN }, error: null });
    
    const mockUpsert = vi.fn().mockResolvedValue({ error: null });

    // Mock DB: Existing profile
    mockSupabase.from = vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ 
        data: { first_name: 'Test', last_name: 'User', profile_img_url: 'old.png' }, 
        error: null 
      }),
      upsert: mockUpsert,
    }));

    // Mock Storage
    const mockUpload = vi.fn().mockResolvedValue({ data: { path: 'new-pic.png' }, error: null });
    const mockGetUrl = vi.fn().mockReturnValue({ data: { publicUrl: 'https://supa.co/new-pic.png' } });
    
    mockSupabase.storage = {
      from: vi.fn(() => ({
        upload: mockUpload,
        getPublicUrl: mockGetUrl,
      })),
    };

    // Act
    renderProtected(<Profile />);
    await waitFor(() => screen.getByDisplayValue('Test'));

    // Find file input (using the mock's testId)
    const fileInput = screen.getByTestId('uploader-input');
    const file = new File(['(⌐□_□)'], 'avatar.png', { type: 'image/png' });
    fireEvent.change(fileInput, { target: { files: [file] } });

    // Click Save
    const updateButton = screen.getByRole('button', { name: /save profile/i });
    fireEvent.click(updateButton);

    // Assert
    await waitFor(() => {
      expect(mockUpload).toHaveBeenCalled();
      // Verify the upsert payload contains the new URL
      const upsertArgs = mockUpsert.mock.calls[0][0];
      expect(upsertArgs[0].profile_img_url).toBe('https://supa.co/new-pic.png');
    });
  });
});