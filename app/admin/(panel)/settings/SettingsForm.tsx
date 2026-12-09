"use client";

import { useActionState } from "react";
import { saveLeadsSheetUrl } from "../../_actions/settings";
import styles from "../../admin.module.css";
import { useLoadingToast } from "../LoadingToast";

export default function SettingsForm({ sheetUrl }: { sheetUrl: string }) {
  const [state, formAction, pending] = useActionState(saveLeadsSheetUrl, undefined);
  useLoadingToast(pending, "Saving…");

  return (
    <form action={formAction}>
      {state?.error && <p className={styles.error}>{state.error}</p>}
      {state?.success && <p className={styles.success}>{state.success}</p>}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="sheet_url">
          Leads Google Sheet link <span className={styles.hint}>leave empty to remove</span>
        </label>
        <input
          id="sheet_url"
          name="sheet_url"
          type="url"
          className={styles.input}
          placeholder="https://docs.google.com/spreadsheets/d/..."
          defaultValue={sheetUrl}
          autoComplete="off"
        />
      </div>
      <button type="submit" className={styles.buttonPrimary} disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
