// Genera las firmas en salida/ a partir de equipo.csv (o de equipo.ejemplo.csv si no existe).
// Uso: node previsualizar.js [URL o carpeta de imágenes]
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const caja = { module: { exports: {} } };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'apps-script/Firma.gs'), 'utf8'), caja);
const { buscarPersona, armarFirma } = caja.module.exports;

const imagenes = process.argv[2] || 'https://ecotourcusco.com/firma/v2/';
const datos = ['equipo.csv', 'equipo.ejemplo.csv'].map(f => path.join(__dirname, f)).find(fs.existsSync);
const filas = fs.readFileSync(datos, 'utf8').trim().split(/\r?\n/).map(l => l.split(','));
const plantilla = fs.readFileSync(path.join(__dirname, 'plantilla.html'), 'utf8');

const salida = path.join(__dirname, 'salida');
fs.mkdirSync(salida, { recursive: true });
for (const [correo] of filas.slice(1)) {
  const html = armarFirma(plantilla, buscarPersona(filas, correo), imagenes);
  const nombre = correo.split('@')[0];
  fs.writeFileSync(path.join(salida, `firma-${nombre}.html`),
    `<!DOCTYPE html>\n<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Firma ${nombre}</title></head>\n<body style="margin:0;padding:16px;">\n${html}\n</body></html>\n`);
  console.log(`${nombre}: ${html.length} caracteres`);
}
