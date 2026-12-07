// Receives website form leads (app/api/lead/route.js) and appends them to the
// "emsphere organic leads" sheet. Deploy as a Web app (Execute as: Me, Who has
// access: Anyone) and put the /exec URL in WEBSITE_SHEETS_URL on the server.
// The landing pages use a separate script: google-sheet-leads.gs.
//
// To create the column headers, select setupSheet in the editor and click Run.

const SPREADSHEET_ID = '1Zx3-RT3HmZHSfeB0pE_T6tqGtfqh9Yy9YWSW6BglAFk';
const SHEET_NAME = 'Sheet1';
// [field sent by the website, column header], in sheet order.
const COLUMNS = [
  ['timestamp', 'Timestamp'],
  ['name', 'Name'],
  ['email', 'Email'],
  ['mobile', 'Mobile'],
  ['company', 'Company'],
  ['product', 'Product'],
  ['message', 'Message'],
  ['lead_source', 'Lead Source'],
  ['page', 'Page'],
  ['landing_page', 'Landing Page'],
  ['referrer', 'Referrer'],
  ['utm_source', 'UTM Source'],
  ['utm_medium', 'UTM Medium'],
  ['utm_campaign', 'UTM Campaign'],
  ['utm_term', 'UTM Term'],
  ['utm_content', 'UTM Content'],
  ['utm_id', 'UTM ID'],
  ['gclid', 'GCLID'],
  ['fbclid', 'FBCLID'],
  ['msclkid', 'MSCLKID'],
  ['li_fat_id', 'LI FAT ID']
];

// Writes the headers in row 1 and formats the columns. Safe to run again: rows
// already in the sheet are kept and move below the header row.
function setupSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  const headers = COLUMNS.map(function (column) { return column[1]; });

  ensureHeaders(sheet);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#fce8b2');
  // Plain text, so numbers and dates are stored exactly as submitted.
  sheet.getRange(2, 1, sheet.getMaxRows() - 1, headers.length).setNumberFormat('@');
  sheet.setColumnWidths(1, headers.length, 160);
  const message = headers.indexOf('Message') + 1;
  sheet.setColumnWidth(message, 320);
  sheet.getRange(1, message, sheet.getMaxRows()).setWrap(true);
}

function ensureHeaders(sheet) {
  const headers = COLUMNS.map(function (column) { return column[1]; });
  if (sheet.getMaxColumns() < headers.length) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), headers.length - sheet.getMaxColumns());
  }
  const range = sheet.getRange(1, 1, 1, headers.length);
  const current = range.getValues()[0];
  if (current.join('|') === headers.join('|')) return;
  if (current.join('') !== '') sheet.insertRowBefore(1);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    return jsonResponse({ result: 'error', error: 'Could not acquire the sheet lock.' });
  }

  try {
    const data = JSON.parse(e.postData.contents);
    if (!data.name || !data.email) throw new Error('name and email are required.');

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
    ensureHeaders(sheet);

    sheet.appendRow(COLUMNS.map(function (column) {
      return safeSheetValue(String(data[column[0]] || ''));
    }));
    return jsonResponse({ result: 'success' });
  } catch (error) {
    return jsonResponse({ result: 'error', error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// Stops a submitted value from being run as a formula.
function safeSheetValue(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
