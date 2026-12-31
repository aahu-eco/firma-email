# Firmas de correo · Eco Tour Cusco

Un solo diseño para todo el equipo, que se actualiza solo en Gmail.

| Qué quieres cambiar | Dónde se cambia | Cuándo se ve |
|---|---|---|
| Nombre, cargo, WhatsApp o foto de alguien | Hoja de cálculo del equipo | Al día siguiente |
| El diseño de todas las firmas | `plantilla.html`, en la rama `main` | Al día siguiente |

Los cambios valen para los correos nuevos. Los ya enviados conservan la firma que tenían.

## Archivos

- `plantilla.html`: el diseño. Los datos de cada persona entran en los espacios `{{nombre}}`, `{{cargo}}`, etc.
- `v2/`: imágenes que usa el diseño nuevo. Los PNG de la raíz son los de la firma anterior.
- `apps-script/`: el programa que instala y actualiza la firma en Gmail.
- `previsualizar.js`: genera una vista previa en `salida/`.

Este repositorio es público. Los correos y teléfonos del equipo van en la hoja de cálculo, no aquí.

## Puesta en marcha (una sola vez)

Requiere que el equipo use Gmail con Google Workspace.

1. **Imágenes.** Sube la carpeta `v2` al servidor web, dentro de `firma`. Comprueba que abra `https://ecotourcusco.com/firma/v2/logo.png`.
2. **Diseño.** Pasa estos cambios a la rama `main`; el programa lee la plantilla desde ahí.
3. **Hoja del equipo.** Crea una hoja de cálculo de Google con las columnas `correo`, `nombre`, `cargo`, `whatsapp` y `foto` (ver `equipo.ejemplo.csv`). Dale formato de texto a la columna `whatsapp` para que el `+` no se interprete como fórmula. Compártela con el equipo solo como lector.
4. **Programa.** En [script.google.com](https://script.google.com) crea un proyecto y copia los tres archivos de `apps-script/`. Para ver `appsscript.json`, activa la opción de mostrar el archivo de manifiesto en Configuración del proyecto. En `Codigo.gs`, pega el ID de la hoja.
5. **Publicar.** Implementar → Nueva implementación → Aplicación web. Ejecutar como: el usuario que accede. Acceso: tu organización.
6. **Probar.** Abre el enlace con tu cuenta, acepta los permisos y envíate un correo. Si se ve bien, comparte el enlace con el equipo.

Cada persona abre el enlace una vez. En el celular, la firma para móviles de la app de Gmail debe estar vacía: así usa la misma firma que la web.

### Permisos que pide

- Ajustes básicos de Gmail, para escribir la firma. También abarca filtros y respuesta automática, que el programa no toca. No permite leer ni enviar correos.
- Hojas de cálculo, para leer la hoja del equipo. El permiso de Google abarca todas las hojas de la persona; el programa solo abre esa y no la modifica.
- Conexión externa, para leer la plantilla.
- Activadores, para la revisión diaria.
- Dirección de correo, para saber de quién es la firma.

## Tareas frecuentes

- **Entra alguien:** sube su foto a `firma/v2/` (cuadrada, 220 px, esquinas redondeadas), agrega su fila en la hoja y pásale el enlace.
- **Sale alguien:** borra su fila. La firma ya instalada en su cuenta no se borra; eso se resuelve al cerrar la cuenta.
- **Cambia una foto o un ícono:** súbelo con un nombre nuevo (`foto-claudia-2.png`) y actualiza el nombre en la hoja o la plantilla. El servidor guarda las imágenes en caché un año, así que reemplazar el archivo no basta.

## Fuera de Gmail

Outlook, Apple Mail y otros programas usan su propia firma. Ahí hay que copiarla a mano: abre la firma generada en `salida/`, selecciónala y pégala en los ajustes del programa.
