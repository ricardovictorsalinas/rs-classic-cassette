# RS CLASSIC – Cassette Player para radio en vivo

Reproductor basado en el experimento original "Old School Cassette Player with HTML5 Audio" de Codrops (2012), adaptado para reproducir la transmisión en vivo de RS CLASSIC.

## Configuración de la transmisión

El archivo `js/player.js` utiliza esta URL:

`https://radio14.servidorderadio.net/8750/stream`

Si el proveedor cambia la URL, editar la constante `STREAM_URL` al comienzo de `js/player.js`.

## Publicar gratis con GitHub Pages

1. Crear o iniciar sesión en una cuenta de GitHub: https://github.com/
2. Crear un repositorio público llamado `rs-classic-cassette`.
3. Descomprimir este ZIP en la computadora.
4. Subir **todo el contenido** de la carpeta (index.html, css, js, images y sounds) a la raíz del repositorio. No subir solamente el ZIP.
5. En GitHub, abrir **Settings → Pages**.
6. En **Build and deployment**, elegir **Deploy from a branch**.
7. Seleccionar la rama `main` y la carpeta `/ (root)`, y guardar.
8. Esperar la publicación. La URL tendrá esta forma:
   `https://TU-USUARIO.github.io/rs-classic-cassette/`

## Insertar en Jimdo Creator Free

En Jimdo, abrir la página deseada → Añadir elemento → Más elementos/Widget-HTML y pegar el iframe de abajo. Reemplazar `TU-USUARIO` por el usuario real de GitHub.

```html
<iframe
  src="https://TU-USUARIO.github.io/rs-classic-cassette/"
  title="RS CLASSIC – ALWAYS CLASSIC"
  width="100%"
  height="620"
  style="display:block;width:100%;max-width:760px;height:620px;margin:0 auto;border:0;overflow:hidden;"
  loading="lazy"
  allow="autoplay">
</iframe>
```

En Jimdo, guardar y publicar los cambios. Si el reproductor queda cortado, aumentar `height` a `600`.

## Controles y límites de una radio en vivo

- Play: conecta y reproduce la emisión.
- Stop: pausa/detiene el audio.
- Volumen: regula el nivel local del audio.
- Switch: alterna visualmente entre los lados A y B del casete.
- Rebobinar y avance rápido: se mantienen como controles visuales del diseño, pero informan que no están disponibles para una señal de radio en vivo. Una emisión en directo no permite saltar a posiciones anteriores o futuras.

La reproducción comienza únicamente cuando el visitante pulsa Play, por las restricciones de reproducción automática de los navegadores.

## Requisitos y diagnóstico

- El stream debe permanecer activo y aceptar conexiones HTTPS.
- Si el audio no arranca, probar la URL de streaming directamente en otra pestaña y confirmar con el proveedor el formato MIME y la disponibilidad del mountpoint.
- No hace falta habilitar CORS para reproducir un stream como fuente de un elemento HTML5 `<audio>`; sí podría ser necesario para analizarlo con JavaScript, cosa que este reproductor no hace.
- GitHub Pages aloja los archivos estáticos; no retransmite ni convierte el audio.

## Créditos

- Concepto y diseño base: Codrops, "Old School Cassette Player with HTML5 Audio" (2012): https://tympanus.net/codrops/2012/07/12/old-school-cassette-player-with-html5-audio/
- La estructura visual, imágenes, estilos y recursos originales se conservan en la medida necesaria para mantener el aspecto del demo.
- Se conservan los créditos y atribuciones incluidos en el ZIP original. Revisar `images/AttributionsImages.txt` y `sounds/license.txt`.
- El código de adaptación para la emisión en vivo está en `js/player.js`.
