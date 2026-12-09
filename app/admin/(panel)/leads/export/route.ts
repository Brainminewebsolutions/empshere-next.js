import { getCurrentStaff } from "@/lib/auth";
import { query, toIso } from "@/lib/db";
import { leadsWhere, parseLeadFilters } from "@/lib/leads-filter";
import { messageParts } from "@/lib/lead-quality";
import { buildCsv, buildDocx, buildPdf, type ExportLead } from "@/lib/leads-export";

const MAX_ROWS = 10_000;

type Row = {
  created_at: string; form_name: string; name: string; email: string; phone: string; message: string; page_title: string; page_url: string;
};

const formatDate = (value: string) =>
  new Date(toIso(value) ?? "").toLocaleString("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

// Exports every lead that matches the current search / date filters.
// ?format=csv (for Google Sheets / Excel), docx or pdf. Admins only.
export async function GET(request: Request) {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") return new Response("Unauthorized", { status: 401 });

  const sp = new URL(request.url).searchParams;
  const format = sp.get("format") ?? "csv";
  if (!["csv", "docx", "pdf"].includes(format)) return new Response("Unknown format", { status: 400 });

  const { clause, args } = leadsWhere(parseLeadFilters({ q: sp.get("q") ?? "", from: sp.get("from") ?? "", to: sp.get("to") ?? "" }));
  let rows: Row[];
  try {
    rows = await query<Row>(
      `SELECT created_at, form_name, name, email, phone, message, page_title, page_url FROM leads ${clause}
        ORDER BY created_at DESC, id ASC LIMIT ?`,
      [...args, MAX_ROWS],
    );
  } catch (err) {
    console.error("[admin leads export]", err);
    return new Response("Could not load leads", { status: 500 });
  }

  const leads: ExportLead[] = rows.map((r) => {
    const { company, message } = messageParts(r.message || "");
    return {
      received: formatDate(r.created_at),
      name: r.name,
      email: r.email,
      phone: r.phone,
      company,
      form: r.form_name,
      pageTitle: r.page_title,
      pageUrl: r.page_url,
      message,
    };
  });

  const stamp = new Date().toISOString().slice(0, 10);
  const title = `Emsphere leads (${leads.length}) - ${stamp}`;
  const body = format === "csv" ? buildCsv(leads) : format === "docx" ? buildDocx(leads, title) : buildPdf(leads, title);
  const type =
    format === "csv"
      ? "text/csv; charset=utf-8"
      : format === "pdf"
        ? "application/pdf"
        : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": type,
      "Content-Disposition": `attachment; filename="emsphere-leads-${stamp}.${format}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
