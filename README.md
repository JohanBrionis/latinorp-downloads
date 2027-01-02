# LatinoRP para Android

[Descargar el juego](https://johanbrionis.github.io/latinorp-downloads/) · [Publicaciones](https://github.com/JohanBrionis/latinorp-downloads/releases) · [Launcher](https://latinorp-launcher.pages.dev/)

## Atmósfera 2.3

Esta distribución incluye el APK firmado de LatinoRP. Android conserva el identificador de versión 1.9.216.26 y el código 870151026 por compatibilidad con LatinoRP Launcher 1.1.8. La edición gráfica se identifica de forma exacta por su SHA-256. La instalación requiere compatibilidad con aplicaciones ARM de 32 bits.

Instala la actualización sobre el juego anterior y entra desde el launcher. En la página de descargas encontrarás también las instrucciones para participar en la prueba del launcher.

## Sincronización

El archivo `game-release.json` contiene los metadatos públicos que se copian en el campo `gameRelease` del manifiesto del launcher. El botón de la web comprueba en GitHub Releases el nombre, la etiqueta, el estado de publicación, el tamaño, la URL y el SHA-256 antes de habilitar la descarga.

Para publicar una nueva edición, verifica el APK firmado, crea su release, actualiza el manifiesto y la página y comprueba la descarga pública antes de actualizar el launcher. Conserva las versiones anteriores para los usuarios que necesiten volver atrás.

El antiguo flujo denominado «Publicar demo» y sus pruebas son solo simulaciones. No se usan para distribuir el juego.
