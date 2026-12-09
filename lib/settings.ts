import "server-only";
import { exec, query, queryOne } from "@/lib/db";

// Small key/value store for admin settings (Admin -> Settings). The table is
// created on first use so no manual migration is needed; the same statement is
// also in database/mysql.sql and database/postgres.sql.
let ready: Promise<unknown> | null = null;
function ensureTable() {
  ready ??= exec(
    "CREATE TABLE IF NOT EXISTS settings (setting_key VARCHAR(100) NOT NULL PRIMARY KEY, setting_value TEXT NOT NULL)",
  ).catch((err) => {
    ready = null;
    throw err;
  });
  return ready;
}

export const LEADS_SHEET_KEY = "leads_sheet_url";

export async function getSetting(key: string): Promise<string> {
  await ensureTable();
  const row = await queryOne<{ setting_value: string }>("SELECT setting_value FROM settings WHERE setting_key = ?", [key]);
  return row?.setting_value ?? "";
}

export async function setSetting(key: string, value: string): Promise<void> {
  await ensureTable();
  const existing = await query("SELECT setting_key FROM settings WHERE setting_key = ?", [key]);
  if (existing.length) await exec("UPDATE settings SET setting_value = ? WHERE setting_key = ?", [value, key]);
  else await exec("INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)", [key, value]);
}

// Never throws: the top-bar button should not break every admin page if the
// database is briefly unavailable.
export async function getLeadsSheetUrl(): Promise<string> {
  try {
    return await getSetting(LEADS_SHEET_KEY);
  } catch (err) {
    console.error("[settings]", err);
    return "";
  }
}

// Only Google Sheets links are accepted, and only over https.
export function normalizeSheetUrl(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:" || url.hostname !== "docs.google.com" || !url.pathname.startsWith("/spreadsheets/")) return null;
    return url.toString();
  } catch {
    return null;
  }
}
