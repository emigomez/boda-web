function doPost(e) {
  const spreadsheet = SpreadsheetApp.openById("1a9spZ7l085RZjAjq93Xsnzlwi7CpGQc0f5BlkWaCeT0");
  const sheet = spreadsheet.getSheets()[0];
  const data = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Fecha de envío",
      "Nombre",
      "Asistencia",
      "Acompañante",
      "Adultos",
      "Niños",
      "Alergias o intolerancias",
      "Autobús",
      "Canción",
      "Mensaje"
    ]);
  }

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
    data.message || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
