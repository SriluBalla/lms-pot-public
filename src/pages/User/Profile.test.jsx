// src/pages/User/Profile.test.jsx
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { mockSupabase, resetAllMocks } from '@unit/supabase-mocks.jsx';
import { renderProtected } from '@unit/test-utils.jsx';
import { TEST_USERS } from '@unit/auth-data.js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Profile from './Profile';

vi.mock('@components/Input/Input_LexicalEditor', () => ({
  default: ({ value, onChange, label }) => (
    <div><label>{label}</label><textarea data-testid="lexical-mock" value={value} onChange={(e) => onChange(e.target.value)} /></div>
  ),
}));

vi.mock('@components/BackendCalc/Upload_Helper', () => ({
  default: ({ onUpload }) => (
    <input data-testid="uploader-input" type="file" onChange={(e) => onUpload(e.target.files[0])} />
  ),
}));

describe('Profile Component', () => {
  beforeEach(() => {
    resetAllMocks();
    mockSupabase.auth.getUser.mockResolvedValue({ data: { user: TEST_USERS.ADMIN }, error: null });
    
    mockSupabase.from.mockImplementation((table) => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue(
        table === 'user_admin_view' 
        ? { data: { first_name: 'Srilu', last_name: 'B', profile_img_url: 'old.png' }, error: null }
        : { data: { id: TEST_USERS.ADMIN.id }, error: null }
      ),
      upsert: vi.fn().mockResolvedValue({ error: null }),
    }));
  });

  it.skip('loads profile and handles image upload', async () => {
    const mockUpsert = vi.fn().mockResolvedValue({ error: null });
    mockSupabase.from.mockImplementation((table) => ({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn().mockResolvedValue({ data: { first_name: 'Srilu' }, error: null }),
        upsert: table === 'profiles' ? mockUpsert : vi.fn().mockReturnThis(),
    }));

    renderProtected(<Profile />);

    const fileInput = await screen.findByTestId('uploader-input');
    const file = new File(['img'], 'test.png', { type: 'image/png' });
    fireEvent.change(fileInput, { target: { files: [file] } });

    fireEvent.click(screen.getByRole('button', { name: /save profile/i }));

    await waitFor(() => {
      expect(mockSupabase.storage.from).toHaveBeenCalledWith('profile-pictures');
      expect(mockUpsert).toHaveBeenCalled();
    });
  });
});