// Genera salida/firmas.html: una página con la firma de cada persona y un botón para copiarla.
// Uso: node generar.js [URL o carpeta de imágenes]
const fs = require('fs');
const path = require('path');

const ruta = (...p) => path.join(__dirname, ...p);
const imagenes = process.argv[2] || 'https://ecotourcusco.com/firma/v2/';
const escapar = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const datos = ['equipo.csv', 'equipo.ejemplo.csv'].map(f => ruta(f)).find(fs.existsSync);
const [titulos, ...filas] = fs.readFileSync(datos, 'utf8').trim().split(/\r?\n/).map(l => l.split(',').map(c => c.trim()));
const plantilla = fs.readFileSync(ruta('plantilla.html'), 'utf8');

const personas = filas.map(fila => {
  const persona = Object.fromEntries(titulos.map((t, i) => [t, fila[i]]));
  const valores = { ...persona, imagenes, whatsapp_numero: (persona.whatsapp || '').replace(/\D/g, '') };
  const html = plantilla.replace(/\{\{(\w+)\}\}/g, (_, clave) => {
    if (!valores[clave]) throw new Error(`Falta "${clave}" para ${persona.correo}`);
    return escapar(valores[clave]);
  }).replace(/>\s*\n\s*</g, '><').trim();
  return { nombre: persona.nombre, html };
});

const pagina = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Firmas de correo · Eco Tour Cusco</title>
<style>
body{margin:0;padding:32px 16px;background:#f3f4f6;color:#111827;font:16px/1.5 Arial,Helvetica,sans-serif}
main{max-width:560px;margin:0 auto}
h1{font-size:24px;line-height:1.25;margin:0 0 8px}
p{margin:0 0 24px;color:#4b5563}
section{background:#fff;border:1px solid #d1d5db;border-radius:12px;padding:16px;margin:0 0 16px}
.firma{overflow-x:auto}
button{margin-top:16px;min-height:44px;padding:0 20px;border:0;border-radius:8px;background:#111827;color:#fff;font:bold 15px Arial,Helvetica,sans-serif;cursor:pointer}
button:focus-visible{outline:3px solid #019938;outline-offset:2px}
#aviso{background:#fef3c7;color:#78350f;border-radius:8px;padding:12px 16px}
</style>
</head>
<body>
<main>
<h1>Firmas de correo</h1>
<p>Copia tu firma y pégala en los ajustes de firma de tu programa de correo.</p>
<p id="aviso" role="alert" hidden>Las imágenes no cargan. Revisa tu conexión y que la carpeta v2 esté subida al servidor antes de copiar.</p>
${personas.map(p => `<section aria-label="${escapar(p.nombre)}"><div class="firma">${p.html}</div><button type="button">Copiar firma de ${escapar(p.nombre.split(' ')[0])}</button></section>`).join('\n')}
</main>
<script>
var firmas = ${JSON.stringify(personas.map(p => p.html)).replace(/</g, '\\u003c')};
document.querySelectorAll('.firma img').forEach(function (img) {
  function fallo() { document.getElementById('aviso').hidden = false; }
  if (img.complete && !img.naturalWidth) fallo(); else img.addEventListener('error', fallo);
});
document.querySelectorAll('button').forEach(function (boton, i) {
  var texto = boton.textContent;
  boton.addEventListener('click', function () {
    var firma = boton.previousElementSibling, copiado = false;
    function alCopiar(e) {
      e.clipboardData.setData('text/html', firmas[i]);
      e.clipboardData.setData('text/plain', firma.innerText);
      e.preventDefault();
      copiado = true;
    }
    var seleccion = getSelection();
    seleccion.removeAllRanges();
    var rango = document.createRange();
    rango.selectNodeContents(firma);
    seleccion.addRange(rango);
    document.addEventListener('copy', alCopiar);
    document.execCommand('copy');
    document.removeEventListener('copy', alCopiar);
    if (copiado) seleccion.removeAllRanges();
    boton.textContent = copiado ? 'Firma copiada' : 'No se pudo copiar: usa Ctrl+C o Cmd+C';
    setTimeout(function () { boton.textContent = texto; }, 3000);
  });
});
</script>
</body>
</html>
`;
fs.mkdirSync(ruta('salida'), { recursive: true });
fs.writeFileSync(ruta('salida', 'firmas.html'), pagina);
console.log(`salida/firmas.html: ${personas.map(p => p.nombre).join(', ')}`);
