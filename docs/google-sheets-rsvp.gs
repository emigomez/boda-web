const SPREADSHEET_ID = "1a9spZ7l085RZjAjq93Xsnzlwi7CpGQc0f5BlkWaCeT0";
const HEADERS = [
  "Fecha de envío",
  "Nombre",
  "Asistencia",
  "Acompañante",
  "Adultos",
  "Niños",
  "Alergias o intolerancias",
  "Autobús",
  "Canción",
  "Mensaje",
  "Nombres de acompañantes",
  "Habitación El Chiscón",
  "Autobús ida/vuelta",
  "Personas El Chiscón",
  "ID de envío"
];

function getSheet_() {
  return SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    return;
  }

  const current = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const needsUpdate = HEADERS.some((header, index) => current[index] !== header);
  if (needsUpdate) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
    const data = JSON.parse(e.postData.contents);
    ensureHeaders_(sheet);

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.attendance || "",
      data.companion || "",
      data.adults || "",
      data.children || "",
      data.allergies || "",
      data.bus || "",
      data.song || "",
      data.message || "",
      data.companionNames || "",
      data.hotel || "",
      data.busTrip || "",
      data.hotelPeople || "",
      data.submissionId || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const submissionId = String((e.parameter && e.parameter.submissionId) || "");
  const callback = String((e.parameter && e.parameter.callback) || "");
  let found = false;

  if (submissionId) {
    const sheet = getSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const ids = sheet.getRange(2, HEADERS.length, lastRow - 1, 1).getValues();
      found = ids.some((row) => String(row[0]) === submissionId);
    }
  }

  const payload = JSON.stringify({ ok: found });
  const isSafeCallback = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback);
  return ContentService
    .createTextOutput(isSafeCallback ? `${callback}(${payload});` : payload)
    .setMimeType(isSafeCallback ? ContentService.MimeType.JAVASCRIPT : ContentService.MimeType.JSON);
}
