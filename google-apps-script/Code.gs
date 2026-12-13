const SHEET_NAME = "Demandes";
const HEADERS = ["Date", "Nom", "Prénom", "Téléphone", "Wilaya", "Commune / baladiya", "Produit"];

function doPost(e) {
  try {
    const action = e.parameter.action;
    if (action === "order") {
      const sheet = getSheet_();
      const values = getOrderValues_(JSON.parse(e.parameter.order || "{}"));
      sheet.appendRow([new Date(), ...values]);
      return jsonResponse_({success: true});
    }

    if (action === "update") {
      requireAdmin_(e.parameter.key);
      const sheet = getSheet_();
      const rowIndex = Number(e.parameter.rowIndex);
      if (!Number.isInteger(rowIndex) || rowIndex < 1 || rowIndex + 1 > sheet.getLastRow()) {
        throw new Error("Commande introuvable.");
      }
      const values = getOrderValues_(JSON.parse(e.parameter.order || "{}"));
      sheet.getRange(rowIndex + 1, 2, 1, values.length).setValues([values]);
      return jsonResponse_({success: true});
    }

    throw new Error("Action invalide.");
  } catch (error) {
    console.error(error);
    return jsonResponse_({success: false, message: error.message || "Une erreur est survenue."});
  }
}

function doGet(e) {
  const callback = e.parameter.callback || "";
  if (callback !== "stelloraOrdersCallback") {
    return ContentService.createTextOutput("Invalid callback.");
  }
  let result = {success: false, orders: []};
  if (isAdmin_(e.parameter.key)) {
    const sheet = getSheet_();
    const rows = sheet.getDataRange().getValues().slice(1);
    result = {
      success: true,
      orders: rows.map((row, index) => ({row: row, rowIndex: index + 1}))
        .filter(item => item.row[0])
        .map(item => ({
        rowIndex: item.rowIndex,
        createdAt: item.row[0] instanceof Date ? item.row[0].toISOString() : String(item.row[0]),
        lastName: String(item.row[1]),
        firstName: String(item.row[2]),
        phone: String(item.row[3]),
        wilaya: String(item.row[4]),
        municipality: String(item.row[5]),
        product: String(item.row[6])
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

function getOrderValues_(order) {
  const values = [
    clean_(order.lastName, 60),
    clean_(order.firstName, 60),
    clean_(order.phone, 30),
    clean_(order.wilaya, 60),
    clean_(order.municipality, 80),
    clean_(order.product, 150)
  ];
  if (values.some(value => !value)) {
    throw new Error("Les informations de commande sont invalides.");
  }
  return values;
}

function isAdmin_(key) {
  const configuredKey = PropertiesService.getScriptProperties().getProperty("ADMIN_KEY");
  return Boolean(configuredKey && key === configuredKey);
}

function requireAdmin_(key) {
  if (!isAdmin_(key)) throw new Error("Accès administrateur refusé.");
}

function jsonResponse_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
