import "server-only";

// File builders for Admin -> Leads -> Export. No dependencies: CSV for
// importing into Google Sheets / Excel, a minimal .docx table and a simple
// landscape PDF table.

export type ExportLead = {
  received: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  form: string;
  pageTitle: string;
  pageUrl: string;
  message: string;
};

const COLUMNS: { label: string; get: (l: ExportLead) => string }[] = [
  { label: "Received (IST)", get: (l) => l.received },
  { label: "Name", get: (l) => l.name },
  { label: "Email", get: (l) => l.email },
  { label: "Phone", get: (l) => l.phone },
  { label: "Company", get: (l) => l.company },
  { label: "Form", get: (l) => l.form },
  { label: "Page", get: (l) => l.pageTitle },
  { label: "Page URL", get: (l) => l.pageUrl },
  { label: "Message", get: (l) => l.message },
];

// ---- CSV -------------------------------------------------------------------

// Stops cells such as "=HYPERLINK(...)" from running as formulas in a sheet.
const safeCell = (v: string) => (/^[=@]|^[+\-][^0-9\s()]/.test(v) ? `'${v}` : v);
const csvCell = (v: string) => `"${safeCell(v).replace(/"/g, '""')}"`;

export function buildCsv(leads: ExportLead[]): Buffer {
  const lines = [COLUMNS.map((c) => csvCell(c.label)).join(",")];
  for (const lead of leads) lines.push(COLUMNS.map((c) => csvCell(c.get(lead))).join(","));
  return Buffer.from("\uFEFF" + lines.join("\r\n") + "\r\n", "utf8"); // BOM so Excel reads UTF-8
}

// ---- DOCX ------------------------------------------------------------------

const xmlEscape = (v: string) =>
  v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

let crcTable: Uint32Array | null = null;
function crc32(buf: Buffer): number {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

// Minimal ZIP writer (stored, no compression).
function zip(files: { name: string; data: Buffer }[]): Buffer {
  const parts: Buffer[] = [];
  const central: Buffer[] = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, "utf8");
    const crc = crc32(f.data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // UTF-8 names
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(f.data.length, 18);
    local.writeUInt32LE(f.data.length, 22);
    local.writeUInt16LE(name.length, 26);
    parts.push(local, name, f.data);

    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(f.data.length, 20);
    cen.writeUInt32LE(f.data.length, 24);
    cen.writeUInt16LE(name.length, 28);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, name);
    offset += 30 + name.length + f.data.length;
  }
  const centralBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, centralBuf, end]);
}

export function buildDocx(leads: ExportLead[], title: string): Buffer {
  const cell = (text: string, width: number, bold = false) =>
    `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${bold ? '<w:shd w:val="clear" w:color="auto" w:fill="F3EFE3"/>' : ""}</w:tcPr>` +
    `<w:p><w:pPr><w:spacing w:after="0"/></w:pPr><w:r><w:rPr>${bold ? "<w:b/>" : ""}<w:sz w:val="16"/></w:rPr>` +
    `<w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r></w:p></w:tc>`;
  // Landscape A4 with 0.5in margins leaves about 15400 twips.
  const widths = [1400, 1500, 2200, 1400, 1500, 1500, 2000, 0, 3900];
  const cols = COLUMNS.map((c, i) => ({ ...c, w: widths[i] })).filter((c) => c.w > 0); // the URL column is CSV-only
  const row = (cells: string[], bold = false, header = false) =>
    `<w:tr>${header ? "<w:trPr><w:tblHeader/></w:trPr>" : ""}${cells.map((t, i) => cell(t, cols[i].w, bold)).join("")}</w:tr>`;
  const rows = [row(cols.map((c) => c.label), true, true), ...leads.map((l) => row(cols.map((c) => c.get(l))))].join("");
  const borders = ["top", "left", "bottom", "right", "insideH", "insideV"]
    .map((b) => `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="C9C5B8"/>`)
    .join("");
  const document =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>` +
    `<w:p><w:r><w:rPr><w:b/><w:sz w:val="32"/></w:rPr><w:t>${xmlEscape(title)}</w:t></w:r></w:p>` +
    `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>${borders}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr>` +
    `<w:tblGrid>${cols.map((c) => `<w:gridCol w:w="${c.w}"/>`).join("")}</w:tblGrid>${rows}</w:tbl>` +
    `<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="360" w:footer="360" w:gutter="0"/></w:sectPr>` +
    `</w:body></w:document>`;
  const files = [
    {
      name: "[Content_Types].xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`,
    },
    {
      name: "_rels/.rels",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    },
    { name: "word/document.xml", data: document },
  ];
  return zip(files.map((f) => ({ name: f.name, data: Buffer.from(f.data, "utf8") })));
}

// ---- PDF -------------------------------------------------------------------

// Standard Helvetica only covers Latin-1; anything else prints as "?".
const pdfText = (v: string) =>
  v
    .replace(/\s+/g, " ")
    .replace(/[^\x20-\x7e\xa0-\xff]/g, "?")
    .replace(/[\\()]/g, (c) => "\\" + c);

export function buildPdf(leads: ExportLead[], title: string): Buffer {
  const W = 842, H = 595, M = 28, FONT = 7.5, LINE = 15;
  // [label, x offset, max characters] - long values are cut with "...".
  const cols: [string, number, number, (l: ExportLead) => string][] = [
    ["Received", 0, 19, (l) => l.received],
    ["Name", 90, 22, (l) => l.name],
    ["Email", 200, 34, (l) => l.email],
    ["Phone", 370, 18, (l) => l.phone],
    ["Form", 462, 28, (l) => l.form],
    ["Page", 602, 34, (l) => l.pageTitle || l.pageUrl],
  ];
  const clip = (v: string, n: number) => (v.length > n ? v.slice(0, n - 3) + "..." : v);
  const perPage = Math.floor((H - M * 2 - 40) / LINE);
  const pages: string[] = [];
  const total = Math.max(1, Math.ceil(leads.length / perPage));
  for (let p = 0; p < total; p++) {
    let y = H - M;
    let s = `BT /F2 13 Tf ${M} ${y} Td (${pdfText(title)}) Tj ET\n`;
    y -= 28;
    s += `BT /F2 ${FONT} Tf ${cols.map(([label, x], i) => `${i === 0 ? M + x : x - cols[i - 1][1]} ${i === 0 ? y : 0} Td (${label}) Tj`).join(" ")} ET\n`;
    y -= 6;
    s += `0.7 w ${M} ${y} m ${W - M} ${y} l S\n`;
    y -= LINE - 4;
    for (const lead of leads.slice(p * perPage, (p + 1) * perPage)) {
      s += `BT /F1 ${FONT} Tf ${cols.map(([, x, n, get], i) => `${i === 0 ? M + x : x - cols[i - 1][1]} ${i === 0 ? y : 0} Td (${pdfText(clip(get(lead), n))}) Tj`).join(" ")} ET\n`;
      y -= LINE;
    }
    s += `BT /F1 7 Tf ${W / 2 - 20} 14 Td (Page ${p + 1} of ${total}) Tj ET\n`;
    pages.push(s);
  }

  // Objects: 1 catalog, 2 pages, 3 Helvetica, 4 Helvetica-Bold, then a page + content stream per page.
  const objs: string[] = [];
  const kids = pages.map((_, i) => `${5 + i * 2} 0 R`).join(" ");
  objs[1] = `<< /Type /Catalog /Pages 2 0 R >>`;
  objs[2] = `<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`;
  objs[3] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`;
  objs[4] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`;
  pages.forEach((content, i) => {
    objs[5 + i * 2] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`;
    objs[6 + i * 2] = `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}endstream`;
  });
  let out = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (let i = 1; i < objs.length; i++) {
    offsets[i] = Buffer.byteLength(out, "latin1");
    out += `${i} 0 obj\n${objs[i]}\nendobj\n`;
  }
  const xref = Buffer.byteLength(out, "latin1");
  out += `xref\n0 ${objs.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objs.length; i++) out += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  out += `trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, "latin1");
}
