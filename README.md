# Camila & Emilio — Web de boda

Web creada con React + Vite.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abre la dirección que muestre Vite.

## Probar desde el móvil

Conecta el móvil y el ordenador a la misma red Wi-Fi y ejecuta:

```bash
npm run dev
```

Busca en la salida de Vite una dirección de red parecida a `http://192.168.1.20:5173/` y ábrela desde el móvil. Si Windows muestra un aviso del firewall, permite el acceso para redes privadas.

## Crear la versión de producción

```bash
npm run build
```

La carpeta `dist` será la versión lista para publicar.

## Personalizar

La mayor parte de la información está en:

```text
src/data/weddingData.js
```

Ahí puedes cambiar nombres, fecha, horarios, textos, dirección, enlaces y datos de regalo.

Las imágenes públicas están en:

```text
data/public/
```

Puedes sustituirlas sin cambiar el código, manteniendo los mismos nombres.

Los materiales de trabajo y archivos privados se conservan en `data/private/` y no se publican ni se suben al repositorio.

## RSVP

Por defecto el formulario guarda una copia local en el navegador para que el proyecto funcione sin backend.

Para recibir respuestas reales, cambia `formEndpoint` en `src/data/weddingData.js` por un endpoint propio (por ejemplo, un backend, Google Apps Script, Supabase Edge Function, etc.).
