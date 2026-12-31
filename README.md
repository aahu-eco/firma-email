# Firmas de correo · Eco Tour Cusco

Un solo diseño para todo el equipo.

- `plantilla.html`: el diseño. Los datos de cada persona entran en los espacios `{{nombre}}`, `{{cargo}}`, etc.
- `v2/`: imágenes del diseño nuevo. Van en `https://ecotourcusco.com/firma/v2/`. Los PNG de la raíz son los de la firma anterior.
- `generar.js`: crea `salida/firmas.html`, una página con cada firma y un botón para copiarla.
- `equipo.ejemplo.csv`: modelo de los datos. Los reales van en `equipo.csv`, que no se sube.

Este repositorio es público: los correos y teléfonos del equipo no van aquí.

## Generar las firmas

1. Copia `equipo.ejemplo.csv` como `equipo.csv` y completa una fila por persona. No uses comas dentro de los datos.
2. Ejecuta `node generar.js`.
3. Abre `salida/firmas.html` en el navegador. No hace falta publicarla.

## Instalar una firma

1. Sube la carpeta `v2` al servidor web, dentro de `firma`. Sin esto las imágenes no se ven.
2. Abre `firmas.html`, pulsa «Copiar firma» y pégala en los ajustes de firma del programa de correo.

## Cambios

- **Cargo, teléfono o diseño:** vuelve a generar la página y a pegar la firma.
- **Foto o ícono nuevo:** súbelo con otro nombre. El servidor guarda las imágenes en caché un año, así que reemplazar el archivo no basta.
