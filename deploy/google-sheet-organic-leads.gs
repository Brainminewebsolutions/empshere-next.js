// Receives website form leads (app/api/lead/route.js) and appends them to the
// "emsphere organic leads" sheet. Deploy as a Web app (Execute as: Me, Who has
// access: Anyone) and put the /exec URL in WEBSITE_SHEETS_URL on the server.
// The landing pages use a separate script: google-sheet-leads.gs.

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
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS.map(function (column) { return column[1]; }));
      sheet.setFrozenRows(1);
    }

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
