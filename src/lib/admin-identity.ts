/**
 * Supabase Auth identifies users by email, but the admin signs in with a username.
 * The username is mapped to an internal address that never receives mail.
 * Must match scripts/create-admin.mjs.
 */
export const ADMIN_EMAIL_DOMAIN = "admin.udsav.local";
export const adminEmail = (username: string) => `${username.trim().toLowerCase()}@${ADMIN_EMAIL_DOMAIN}`;
