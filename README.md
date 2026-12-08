# Ruta Diamante · Planeador de Rango

App web instalable para la comunidad Elite Diamonds Pro (Bodylogic): planeación de rango y metas de ingreso, tablero, socios a formar, plan semanal, actividad diaria, seguimiento a prospectos y bonos acelerados.

**Elite Diamonds Pro By César Meza** · Publicada en https://planeador.somosabundancia.com

## Cómo funciona
- Sitio estático (sin servidor): `index.html` contiene toda la app.
- `manifest.webmanifest` + `icons/` permiten instalarla en la pantalla de inicio con el ícono de Ruta Diamante.
- `sw.js` la hace funcionar sin internet y descarga las actualizaciones automáticamente.
- Los datos de cada persona se guardan solo en su propio dispositivo. La pestaña Respaldo genera un código para pasarlos a otro celular (el mismo código de la versión en Claude).
- `og-ruta-diamante.jpg` es la miniatura que aparece al compartir el link.

## Actualizar
Cada cambio que se sube a la rama `main` se publica solo en Vercel. Al cambiar archivos, sube también el número de `VERSION` en `sw.js` para que los celulares reciban la versión nueva. Si cambias el ícono o la miniatura, usa nombres de archivo nuevos (así ningún dispositivo ni WhatsApp se queda con la imagen vieja).
