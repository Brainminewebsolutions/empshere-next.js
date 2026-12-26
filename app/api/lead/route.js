import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { count, exec } from "@/lib/db";
import { leadBcc, sendMail } from "@/lib/email/mailer";
import { formatIndiaTime, leadEmail, leadSource, thankYouEmail } from "@/lib/email/templates";
import { looksLikeSpam } from "@/lib/lead-quality";
import { UTM_FIELDS } from "@/lib/utm";
import { verifyTurnstile } from "@/lib/turnstile";

/* --------------------------------------------------------------------
   POST /api/lead/ — receives the JSON from components/LeadForm.jsx.

   1. Validates the fields (same rules as the form).
   2. Verifies the Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is set.
   3. Emails the lead to LEAD_TO, with hidden copies to LEAD_BCC
      (table layout, Reply-To = the visitor).
   4. Saves a copy in the database (Admin -> Leads). A database problem is
      logged and never blocks the email.
   5. Emails the visitor a thank-you. If only this one fails, the lead is
      already delivered, so the request still succeeds.
   6. Appends the lead to the Google Sheet unless it looks like spam (WEBSITE_SHEETS_URL, script in
      deploy/google-sheet-organic-leads.gs). Runs after the response, so it
      never delays or blocks the visitor.
   -------------------------------------------------------------------- */

const LIMITS = { name: 120, email: 160, mobile: 20, company: 160, product: 120, message: 5000, page: 500, page_title: 200 };
for (const key of UTM_FIELDS) LIMITS[key] = 200;
LIMITS.landing_page = 500;
LIMITS.referrer = 500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Flood guard: at most this many saved leads per IP in the window.
const FLOOD_MAX = 5;
const FLOOD_WINDOW_MS = 15 * 60 * 1000;

const hasDatabase = () => Boolean(process.env.DB_NAME || process.env.DATABASE_URL);

// A database problem must never block a real lead, so errors let it through.
async function isFlooding(ip) {
  if (!ip || !hasDatabase()) return false;
  try {
    const recent = await count("SELECT COUNT(*) AS n FROM leads WHERE ip = ? AND created_at >= ?", [ip.slice(0, 64), new Date(Date.now() - FLOOD_WINDOW_MS)]);
    return recent >= FLOOD_MAX;
  } catch (error) {
    console.error("[api/lead] flood check failed:", error?.message || error);
    return false;
  }
}

const pathOf = (url) => {
  try {
    return new URL(url).pathname;
  } catch {
    return "";
  }
};

const fail = (status, error, extra) => Response.json({ ok: false, error, ...extra }, { status });

async function logToSheet(lead) {
  const url = process.env.WEBSITE_SHEETS_URL;
  if (!url) return;
  const { tracking, submittedAt, pageTitle, ...fields } = lead;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, ...tracking, timestamp: formatIndiaTime(submittedAt), lead_source: leadSource(tracking) }),
      signal: AbortSignal.timeout(15_000),
    });
    const data = await res.json();
    if (!res.ok || data?.result !== "success") throw new Error(data?.error || `HTTP ${res.status}`);
  } catch (error) {
    console.error("[api/lead] Google Sheet logging failed:", error?.message || error);
  }
}

function clean(input, key) {
  const value = typeof input[key] === "string" ? input[key].trim() : "";
  return value.slice(0, LIMITS[key]);
}

export async function POST(request) {
  let input;
  try {
    input = await request.json();
  } catch {
    return fail(400, "bad_request");
  }
  if (!input || typeof input !== "object") return fail(400, "bad_request");

  // Honeypot: real people never fill it. Pretend it worked.
  if (input.website) return Response.json({ ok: true });

  const lead = {
    name: clean(input, "name"),
    email: clean(input, "email"),
    mobile: clean(input, "mobile").replace(/\D/g, ""),
    company: clean(input, "company"),
    product: clean(input, "product"),
    message: clean(input, "message"),
    page: clean(input, "page"),
    pageTitle: clean(input, "page_title"),
    submittedAt: new Date(),
    // UTM tags, ad click IDs, landing page and referrer (lib/utm.js).
    tracking: Object.fromEntries([...UTM_FIELDS, "landing_page", "referrer"].map((key) => [key, clean(input, key)])),
  };
  // Only keep http(s) URLs; they are rendered as links in the email.
  const isHttp = (url) => /^https?:\/\//i.test(url);
  if (!isHttp(lead.page)) lead.page = "";
  if (!isHttp(lead.tracking.landing_page)) lead.tracking.landing_page = "";
  if (!isHttp(lead.tracking.referrer)) lead.tracking.referrer = "";

  const fields = [];
  if (!lead.name) fields.push("name");
  if (!EMAIL_RE.test(lead.email)) fields.push("email");
  if (lead.mobile.length !== 10) fields.push("mobile");
  if (!lead.company) fields.push("company");
  if (!lead.message) fields.push("message");
  if (fields.length) return fail(422, "invalid", { fields });

  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (await isFlooding(ip)) return fail(429, "too_many_requests");
  if (!(await verifyTurnstile(input["cf-turnstile-response"], ip))) return fail(403, "captcha_failed");

  const leadTo = process.env.LEAD_TO || process.env.SMTP_USER;
  // Registered before the email so the sheet still gets the lead if mail fails.
  // Junk such as name "test" is kept out of the sheet; it still goes to the
  // email and Admin -> Leads (where it is labelled "Possible spam").
  if (!looksLikeSpam(lead.name, lead.message, lead.company)) after(() => logToSheet(lead));

  if (hasDatabase()) {
    try {
      const campaign = UTM_FIELDS.filter((key) => lead.tracking[key])
        .map((key) => `${key}=${lead.tracking[key]}`)
        .join(", ");
      // Header lines are split back out by Admin -> Leads. They come before the
      // message so that a long message cannot push them past the column limit.
      const details = [
        lead.company && `Company: ${lead.company}`,
        lead.product && `Product: ${lead.product}`,
        lead.tracking.landing_page && `Landing page: ${lead.tracking.landing_page}`,
        campaign && `Campaign: ${campaign.replace(/[\r\n]+/g, " ")}`,
        lead.message,
      ]
        .filter(Boolean)
        .join("\n");
      await exec(
        `INSERT INTO leads (id, created_at, form_name, name, email, phone, message, page_title, page_url, referrer, device, ip)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          randomUUID(),
          lead.submittedAt,
          (lead.product ? `Website: ${lead.product}` : "Website lead form").slice(0, 100),
          lead.name.slice(0, 150),
          lead.email.slice(0, 190),
          lead.mobile.slice(0, 40),
          details.slice(0, 2000),
          (lead.pageTitle || pathOf(lead.page)).slice(0, 200),
          lead.page.slice(0, 500),
          (lead.tracking.referrer || "").slice(0, 500),
          (request.headers.get("user-agent") || "").slice(0, 255),
          (ip || "").slice(0, 64),
        ],
      );
    } catch (error) {
      console.error("[api/lead] could not save the lead to the database:", error?.message || error);
    }
  }

  try {
    await sendMail({ to: leadTo, bcc: leadBcc(process.env.LEAD_BCC), replyTo: { name: lead.name, address: lead.email }, ...leadEmail(lead) });
  } catch (error) {
    console.error("[api/lead] lead email failed:", error);
    return fail(500, "mail_failed");
  }

  try {
    await sendMail({ to: { name: lead.name, address: lead.email }, replyTo: leadTo, ...thankYouEmail(lead) });
  } catch (error) {
    console.error("[api/lead] thank-you email failed:", error);
  }

  return Response.json({ ok: true });
}
