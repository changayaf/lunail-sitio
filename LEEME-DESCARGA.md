# Lunail Nail Shop — copia del sitio

Esta copia incluye el código de la tienda, el panel de administración, el carrito, las imágenes guardadas en el proyecto y los archivos de configuración y estructura de datos.

## Lo que no incluye

- No es una copia de los registros actuales de productos, categorías, usuarios o pedidos de Lovable Cloud.
- Las fotos alojadas únicamente en Lovable Cloud no se descargan en este ZIP; el sitio las consulta mediante sus enlaces.
- No incluye contraseñas, sesiones, claves privadas, dependencias instaladas ni archivos compilados.
- Las migraciones describen la estructura y cambios disponibles en el proyecto; no constituyen una copia completa del servicio alojado.

## Ejecutar en un ordenador

1. Instala Node.js y npm, o Bun.
2. Descomprime el ZIP y abre una terminal en la carpeta `lunail-sitio`.
3. Copia `.env.example` como `.env` y completa la URL y la clave pública de la conexión de tu proyecto; nunca uses una clave privada en campos VITE.
4. Ejecuta `npm install` y después `npm run dev` (o `bun install` y `bun run dev`).
5. Abre la dirección que indique la terminal.

La tienda y el acceso de administración necesitan una conexión activa a Lovable Cloud. Este ZIP no reactiva el servicio ni cambia el sitio publicado.

## Publicar en otro alojamiento

Ejecuta `npm run build` y publica la carpeta `dist`. Configura el alojamiento para devolver `index.html` al abrir direcciones como `/admin` o `/auth`. La conexión, permisos, almacenamiento y funciones del servicio alojado deben estar configurados por separado.
