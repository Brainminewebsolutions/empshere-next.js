import "server-only";

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// Midnight at the start of an Indian calendar day ("2026-10-28") as a UTC
// instant (IST is a fixed UTC+5:30), so the filter matches the dates shown.
function istMidnight(day: string): Date {
  return new Date(new Date(`${day}T00:00:00Z`).getTime() - 5.5 * 3600_000);
}

function nextDay(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export type LeadFilters = { q: string; from: string; to: string };

export function parseLeadFilters(params: { q?: string; from?: string; to?: string }): LeadFilters {
  return {
    q: (params.q ?? "").trim().slice(0, 100),
    from: DATE_RE.test(params.from ?? "") ? params.from! : "",
    to: DATE_RE.test(params.to ?? "") ? params.to! : "",
  };
}

export function leadsWhere({ q, from, to }: LeadFilters): { clause: string; args: (string | Date)[] } {
  const where: string[] = [];
  const args: (string | Date)[] = [];
  if (q) {
    const like = `%${q.replace(/[\%_]/g, (c) => "\\" + c)}%`;
    where.push("(name LIKE ? OR email LIKE ? OR phone LIKE ?)");
    args.push(like, like, like);
  }
  if (from) { where.push("created_at >= ?"); args.push(istMidnight(from)); }
  if (to) { where.push("created_at < ?"); args.push(istMidnight(nextDay(to))); }
  return { clause: where.length ? `WHERE ${where.join(" AND ")}` : "", args };
}
