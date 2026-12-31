// Arma el HTML de una firma a partir de la plantilla y los datos de una persona.
// Este archivo también lo usa previsualizar.js, así la vista previa es idéntica a lo que se instala.

var LIMITE_GMAIL = 10000; // Gmail no acepta firmas de más de 10 000 caracteres.
var COLUMNAS = ['correo', 'nombre', 'cargo', 'whatsapp', 'foto'];

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// filas: la hoja completa, con los títulos de columna en la primera fila.
function buscarPersona(filas, correo) {
  var titulos = filas[0].map(function (t) { return String(t).trim().toLowerCase(); });
  COLUMNAS.forEach(function (c) {
    if (titulos.indexOf(c) === -1) throw new Error('Falta la columna "' + c + '" en la hoja.');
  });
  for (var i = 1; i < filas.length; i++) {
    var persona = {};
    COLUMNAS.forEach(function (c) { persona[c] = String(filas[i][titulos.indexOf(c)]).trim(); });
    if (persona.correo.toLowerCase() === correo.toLowerCase()) return persona;
  }
  return null;
}

function armarFirma(plantilla, persona, imagenes) {
  COLUMNAS.forEach(function (c) {
    if (!persona[c]) throw new Error('Falta "' + c + '" para ' + persona.correo + '.');
  });
  var datos = {
    imagenes: imagenes,
    correo: persona.correo,
    nombre: persona.nombre,
    cargo: persona.cargo,
    whatsapp: persona.whatsapp,
    whatsapp_numero: persona.whatsapp.replace(/\D/g, ''),
    foto: persona.foto
  };
  ['nombre', 'cargo', 'correo', 'whatsapp', 'foto'].forEach(function (c) {
    if (plantilla.indexOf('{{' + c + '}}') === -1) throw new Error('La plantilla no tiene {{' + c + '}}.');
  });
  var html = plantilla.replace(/\{\{(\w+)\}\}/g, function (_, clave) {
    if (!(clave in datos)) throw new Error('La plantilla pide un dato que no existe: ' + clave);
    return escaparHtml(datos[clave]);
  }).replace(/>\s*\n\s*</g, '><').trim();
  if (html.length > LIMITE_GMAIL) throw new Error('La firma supera el límite de Gmail: ' + html.length + ' caracteres.');
  return html;
}

if (typeof module !== 'undefined') module.exports = { buscarPersona: buscarPersona, armarFirma: armarFirma };
