// Mock file content (e.g., in component-mocks.jsx)

import { vi } from 'vitest';

// Mock non-standard component imports from SignUpIn.jsx
vi.mock('@components/Layout/Layout', () => ({ default: ({ children }) => <div data-testid="Layout">{children}</div> }));
vi.mock('@components/Input/Input_TextField', () => ({ default: (props) => <input data-testid={props.id} {...props} /> }));
vi.mock('@components/Message/Msg_in_Body', () => ({ default: () => <div data-testid="ConfirmMessage" /> }));

// NOTE: If you decide to add these to the supabase-mocks.jsx file, ensure you keep the file extension as .jsx.