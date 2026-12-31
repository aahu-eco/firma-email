// Mantiene al día la firma de Gmail de cada persona del equipo.
// Cada persona abre el enlace de la aplicación UNA vez; desde ahí su firma se revisa sola cada día.

// Lo único que hay que completar: el ID de la hoja de cálculo con los datos del equipo.
// Está en su dirección: docs.google.com/spreadsheets/d/ESTE_ES_EL_ID/edit
var ID_HOJA = 'PEGAR_AQUI_EL_ID';

var URL_PLANTILLA = 'https://raw.githubusercontent.com/aahu-eco/firma-email/main/plantilla.html';
var URL_IMAGENES = 'https://ecotourcusco.com/firma/v2/';

function doGet() {
  var mensaje;
  try {
    var correo = actualizarFirma(true);
    programarRevisionDiaria();
    mensaje = 'Listo. La firma de ' + correo + ' quedó instalada y se actualizará sola.';
  } catch (e) {
    mensaje = 'No se pudo instalar la firma. ' + e.message;
  }
  return HtmlService.createHtmlOutput(
    '<p style="font:16px/1.5 Arial,sans-serif;max-width:480px;margin:48px auto;padding:0 16px">' +
    escaparHtml(mensaje) + '</p>'
  ).setTitle('Firma de correo').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// La ejecuta el activador diario. Si algo falla, la firma anterior queda como estaba.
function revisionDiaria() {
  actualizarFirma(false);
}

function actualizarFirma(forzar) {
  var correo = Session.getActiveUser().getEmail() || Session.getEffectiveUser().getEmail();
  var filas = SpreadsheetApp.openById(ID_HOJA).getSheets()[0].getDataRange().getDisplayValues();
  var persona = buscarPersona(filas, correo);
  if (!persona) throw new Error('El correo ' + correo + ' no está en la hoja del equipo.');

  var plantilla = UrlFetchApp.fetch(URL_PLANTILLA).getContentText('UTF-8');
  var html = armarFirma(plantilla, persona, URL_IMAGENES);

  // Solo se escribe en Gmail cuando cambió el diseño o los datos.
  var huella = Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, html, Utilities.Charset.UTF_8));
  var memoria = PropertiesService.getUserProperties();
  if (forzar || memoria.getProperty('huella') !== huella) {
    Gmail.Users.Settings.SendAs.patch({ signature: html }, 'me', correo);
    memoria.setProperty('huella', huella);
  }
  return correo;
}

function programarRevisionDiaria() {
  var existe = ScriptApp.getProjectTriggers().some(function (t) {
    return t.getHandlerFunction() === 'revisionDiaria';
  });
  if (!existe) ScriptApp.newTrigger('revisionDiaria').timeBased().everyDays(1).atHour(6).create();
}
