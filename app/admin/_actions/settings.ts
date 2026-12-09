"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { LEADS_SHEET_KEY, normalizeSheetUrl, setSetting } from "@/lib/settings";
import type { FormState } from "./auth";

export async function saveLeadsSheetUrl(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const raw = String(formData.get("sheet_url") ?? "").trim();

  let value = "";
  if (raw) {
    const url = normalizeSheetUrl(raw);
    if (!url) return { error: "Enter a Google Sheets link (https://docs.google.com/spreadsheets/...)." };
    value = url;
  }

  try {
    await setSetting(LEADS_SHEET_KEY, value);
  } catch (err) {
    console.error("[admin saveLeadsSheetUrl]", err);
    return { error: "Could not save the setting. Please try again." };
  }

  revalidatePath("/admin", "layout");
  return { success: value ? "Saved. The Leads sheet button now opens this sheet." : "Sheet link removed." };
}
