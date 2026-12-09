// "Possible spam" is a label shown in Admin -> Leads. Such leads are still
// emailed and saved, but the lead APIs keep them out of the Google Sheet.
// Nothing is blocked, hidden or deleted.

const JUNK_WORDS = /^(hacker|hack|test|testing|asdf+|qwerty|xxx+|abc+|hi|hii+|hello)[\s.!?]*$/i;

export function looksLikeSpam(name: string, message: string, company: string): boolean {
  // A whole field that is a junk word, so "Hello, we need a demo" is not flagged.
  if ([name, message, company].some((value) => JUNK_WORDS.test((value || "").trim()))) return true;
  const text = (message || "").trim();
  return text.length > 0 && text.length < 5;
}

// Splits the stored text block (see app/api/lead/route.js) into the company
// and the visitor's own message.
export function messageParts(stored: string): { company: string; message: string } {
  let company = "";
  const rest: string[] = [];
  for (const line of stored.split("\n")) {
    if (!rest.length && /^(Company|Product|Landing page|Campaign|City|Workforce|Job title):/.test(line)) {
      if (!company && line.startsWith("Company:")) company = line.slice("Company:".length).trim();
    } else rest.push(line);
  }
  return { company, message: rest.join("\n").trim() };
}

// Stand-in for leads saved without a page title.
export function pagePath(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return "";
  }
}
