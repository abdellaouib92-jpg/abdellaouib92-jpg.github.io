const SHEET_NAME = "Demandes";
const HEADERS = ["Date", "Nom", "Téléphone", "Wilaya / commune", "Produit", "Quantité", "Détails"];

function doPost(e) {
  try {
    if (e.parameter.action !== "order") throw new Error("Action invalide.");
    const order = JSON.parse(e.parameter.order || "{}");
    const name = clean_(order.name, 100);
    const phone = clean_(order.phone, 30);
    const location = clean_(order.location, 120);
    const product = clean_(order.product, 150);
    const details = clean_(order.details, 500);
    const quantity = Number(order.quantity);
    if (!name || !phone || !location || !product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      throw new Error("Les informations de commande sont invalides.");
    }
    const sheet = getSheet_();
    sheet.appendRow([new Date(), name, phone, location, product, quantity, details]);
    return ContentService.createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    console.error(error);
    return ContentService.createTextOutput(JSON.stringify({success: false}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const callback = e.parameter.callback || "";
  if (callback !== "stelloraOrdersCallback") {
    return ContentService.createTextOutput("Invalid callback.");
  }
  let result = {success: false, orders: []};
  const configuredKey = PropertiesService.getScriptProperties().getProperty("ADMIN_KEY");
  if (configuredKey && e.parameter.key === configuredKey) {
    const sheet = getSheet_();
    const rows = sheet.getDataRange().getValues().slice(1);
    result = {
      success: true,
      orders: rows.filter(row => row[0]).map(row => ({
        createdAt: row[0] instanceof Date ? row[0].toISOString() : String(row[0]),
        name: String(row[1]),
        phone: String(row[2]),
        location: String(row[3]),
        product: String(row[4]),
        quantity: String(row[5]),
        details: String(row[6] || "")
      }))
    };
  }
  return ContentService.createTextOutput(callback + "(" + JSON.stringify(result) + ");")
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function getSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function clean_(value, maxLength) {
  const text = String(value || "").trim().slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
