// src/unitHelper/auth-data.js
export const TEST_USERS = {
  ADMIN: { id: 'u_admin', email: 'admin@lms.com', role: 'admin' },
  GUEST: { id: 'u_guest', email: 'guest@lms.com', role: 'guest' },
  NONE: null,
};

// Reusable DB responses
export const DB_RESPONSES = {
  ROLE_ADMIN: { data: { role: 'admin' }, error: null },
  ROLE_GUEST: { data: { role: 'guest' }, error: null },
  ROLE_ERROR: { data: null, error: { message: 'db failure' } },
};