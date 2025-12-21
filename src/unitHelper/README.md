# 🧪 Unit Testing Framework

This directory (`@unit`) contains the infrastructure for our Vitest unit and component tests.

We follow a **"Playwright-style" architecture** where setup logic, data, and mocks are abstracted away from the test files. This keeps our actual test specs clean, readable, and focused on behavior rather than boilerplate.

---

## 📂 Directory Structure

| Directory / File | Purpose | Equivalent in Playwright |
| :--- | :--- | :--- |
| **`auth-data.js`** | Centralized static data (Users, DB responses). | `test.use({ ... })` / `.json` files |
| **`test-utils.jsx`** | Custom render functions and wrappers. | Fixtures / Page Object setup |
| **`mocks/`** | Global module mocks (Supabase, external libs). | `page.route()` / Network interception |
| **`setupTests.js`** | Global Vitest configuration (runs before tests). | `playwright.config.ts` (globalSetup) |

---

## 🚀 How to Write a Test

Instead of manually creating routers or user objects in every test file, use the helpers.

### 1. Import the Helpers
```javascript
import { renderProtected } from '@unit/test-utils';
import { TEST_USERS, DB_RESPONSES } from '@unit/auth-data';
import { mockSupabase } from '@unit/supabase-mocks';
```

### 2. Arrange (Mock Data)
Use the centralized `TEST_USERS` to ensure consistency across the suite.
```javascript
mockSupabase.auth.getUser.mockResolvedValue({ 
  data: { user: TEST_USERS.ADMIN }, 
  error: null 
});
```

### 3. Act (Render)
Use `renderProtected` (or other custom renders) to handle Router context automatically.
```javascript
renderProtected(<MyComponent />);
```

---

## 🛠 Maintenance & Extension

### Adding New Test Data
If you need a new user role or a specific DB error state, **do not hardcode it in the test file**.
1. Open `src/unitHelper/fixtures/auth-data.js`.
2. Add the new state to `TEST_USERS` or `DB_RESPONSES`.
3. Reuse it everywhere.

### Updating Global Mocks
If a library (like Supabase or a UI component) changes its API:
1. Update the mock in `src/unitHelper/mocks/`.
2. All tests using that mock will automatically use the new structure.

### Custom Renders
If a component requires a specific Context Provider (e.g., Theme, Redux):
1. Open `src/unitHelper/utils/test-utils.jsx`.
2. Create or update a render helper to wrap the component in that provider.
```