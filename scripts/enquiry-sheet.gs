// Deploy this script as a web app from the Google account that can edit the sheet.
// The website must be configured with the resulting deployment URL separately.
const SPREADSHEET_ID = '1dTPY1QWcXE82G4-5ZTDTZhISsqGtua4hqMT2ry5T_xM';
const SHEET_GID = 0;

function doPost(e) {
  try {
    const data = e.parameter || {};
    const fields = ['name', 'company', 'email', 'phone', 'product', 'message'];
    const values = fields.map((field) => String(data[field] || '').trim());
    if (!values[0] || !values[2] || !values[5]) throw new Error('Missing required fields');
    if (values.some((value) => value.length > 5000)) throw new Error('Field too long');
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets().find((item) => item.getSheetId() === SHEET_GID);
    if (!sheet) throw new Error('Sheet not found');
    // Prefix formula-like entries so customer text is never evaluated as a formula.
    const safe = values.map((value) => /^[\s]*[=+\-@]/.test(value) ? "'" + value : value);
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try { sheet.appendRow([new Date(), ...safe]); } finally { lock.releaseLock(); }
    return ContentService.createTextOutput('OK');
  } catch (error) {
    return ContentService.createTextOutput('ERROR');
  }
}
