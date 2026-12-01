// Creates the single admin account, or resets its password if it already exists.
//   npm run create-admin -- <username>
// The password is typed at a hidden prompt (or read from ADMIN_PASSWORD).
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
const username = (process.argv[2] ?? "").trim().toLowerCase();

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!url || !key) fail("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY in .env.local first.");
if (!/^[a-z0-9._-]{3,40}$/.test(username))
  fail("Usage: npm run create-admin -- <username>   (3-40 characters: a-z, 0-9, . _ -)");

function askHidden(question) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    if (!stdin.isTTY) fail("No terminal available. Set ADMIN_PASSWORD instead.");
    stdout.write(question);
    let value = "";
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    const onData = (chunk) => {
      for (const char of chunk) {
        if (char === "\r" || char === "\n") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off("data", onData);
          stdout.write("\n");
          return resolve(value);
        }
        if (char === "\u0003") process.exit(130);
        if (char === "\u007f") value = value.slice(0, -1);
        else value += char;
      }
    };
    stdin.on("data", onData);
  });
}

const password = process.env.ADMIN_PASSWORD || (await askHidden("New admin password (min 10 characters): "));
if (password.length < 10) fail("Password must be at least 10 characters.");

// Must match ADMIN_EMAIL_DOMAIN in src/lib/admin-identity.ts
const email = `${username}@admin.udsav.local`;
const supabase = createClient(url, key, { auth: { persistSession: false } });

const { data: list, error: listError } = await supabase.auth.admin.listUsers({ perPage: 1000 });
if (listError) fail(`Could not reach Supabase: ${listError.message}`);

const existing = list.users.find((user) => user.email === email);
const attributes = { password, email_confirm: true, app_metadata: { role: "admin" } };
const { error } = existing
  ? await supabase.auth.admin.updateUserById(existing.id, attributes)
  : await supabase.auth.admin.createUser({ email, ...attributes });

if (error) fail(`Failed: ${error.message}`);
console.log(`${existing ? "Password updated" : "Admin created"}. Sign in at /admin/login with username "${username}".`);
