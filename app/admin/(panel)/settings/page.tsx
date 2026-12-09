import { requireAdmin } from "@/lib/auth";
import { getLeadsSheetUrl } from "@/lib/settings";
import SettingsForm from "./SettingsForm";
import styles from "../../admin.module.css";

export default async function SettingsPage() {
  await requireAdmin();
  const sheetUrl = await getLeadsSheetUrl();

  return (
    <>
      <div className={styles.pageHeader}>
        <h1>Settings</h1>
      </div>
      <div className={styles.card} style={{ maxWidth: 620 }}>
        <h2 className={styles.cardTitle}>Leads sheet</h2>
        <p className={styles.muted} style={{ marginBottom: 16 }}>
          Paste the link of the Google Sheet that collects your leads. It is attached to the Leads sheet button at the top right of every admin page.
        </p>
        <SettingsForm sheetUrl={sheetUrl} />
      </div>
    </>
  );
}
