# Camila & Emilio | Web de boda

Web de boda de Camila y Emilio, creada con React y Vite. Incluye:

- Fecha y cuenta atrás hasta la boda.
- Historia de la pareja y galería de fotos.
- Información de la finca, horarios, transporte, alojamiento y dress code.
- Reproductor de música.
- Formulario de confirmación de asistencia (RSVP).
- Datos para el regalo.

## Requisitos

- Node.js 18 o superior.
- npm.

## Desarrollo local

Instala las dependencias y arranca Vite:

```bash
npm install
npm run dev
```

Abre la dirección que muestre Vite, normalmente `http://localhost:5173/boda-web/`.

Para probar la web desde un móvil, conecta ambos dispositivos a la misma red Wi-Fi y abre la dirección de red que aparece en la salida de Vite. En Windows puede ser necesario permitir Vite en el firewall para redes privadas.

## Producción

Web publicada: https://emigomez.github.io/boda-web/

Genera la versión optimizada:

```bash
npm run build
```

El resultado se crea en `dist/`. Para previsualizarlo localmente:

```bash
npm run preview
```

La aplicación está configurada con la base `/boda-web/`, adecuada para publicarla en GitHub Pages bajo ese nombre de repositorio. Si se publica en otra ruta, actualiza `base` en `vite.config.js`.

## Personalización

La información principal de la boda está en `src/data/weddingData.js`. Allí se pueden modificar nombres, fecha, textos, horarios, ubicación, enlaces, fecha límite del RSVP y datos del regalo.

Los recursos que se sirven públicamente están en `data/public/` porque `vite.config.js` la define como `publicDir`. Las rutas de las imágenes y de la música se construyen con `import.meta.env.BASE_URL`, por lo que deben conservarse los nombres de archivo al sustituir recursos.

Los materiales de trabajo se guardan en `data/private/` y no forman parte de la web pública.

## RSVP y Google Sheets

El formulario envía las respuestas al valor `formEndpoint` de `src/data/weddingData.js`. El proyecto incluye el script de Google Apps Script en `docs/google-sheets-rsvp.gs`; este script recibe los campos del formulario y los añade a la primera hoja de una spreadsheet.

Para configurar otra hoja:

1. Crea o abre una spreadsheet de Google.
2. En Extensiones, abre Apps Script y pega el contenido de `docs/google-sheets-rsvp.gs`.
3. Sustituye el identificador de spreadsheet de `openById(...)` por el de tu hoja.
4. Despliega el proyecto como aplicación web con acceso para quien tenga el enlace.
5. Copia la URL `/exec` del despliegue en `formEndpoint`.

Si `formEndpoint` queda vacío, el formulario guarda las respuestas únicamente en `localStorage` del navegador.

## Estructura

```text
src/
	components/       Componentes de la web
	data/              Contenido editable de la boda
	App.jsx            Composición principal
	styles.css         Estilos globales
data/
	public/            Imágenes y música servidas por Vite
	private/           Materiales no públicos
docs/
	google-sheets-rsvp.gs
```
