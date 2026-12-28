# LatinoRP | Distribución de prueba

Repositorio público de demostración: **no contiene un juego real ni un APK válido para Android**.

- Landing: https://johanbrionis.github.io/latinorp-downloads/
- Fuente única de la demo: https://api.github.com/repos/JohanBrionis/latinorp-downloads/releases/latest
- Publicación vigente: https://github.com/JohanBrionis/latinorp-downloads/releases/latest

## Publicar otra simulación

En **Actions > Publicar demo > Run workflow**, ejecuta el workflow desde main. Genera un archivo ZIP de prueba con extensión APK y metadatos internos, verifica su hash, publica una nueva release y, solamente después de comprobarla, elimina las publicaciones demo anteriores. No elimina fuentes ni releases ajenos a la demo.

La versión se incrementa automáticamente. El navegador consulta GitHub cada vez que carga la landing. El botón no se habilita si no hay una release verificable. En el simulador se pueden comprobar los cuatro estados de instalación, actualización, versión vigente y versión desconocida.

## Contrato de sincronización (solo demo)

La release incluye un bloque JSON con schemaVersion, simulated, versionCode, versionName, sizeBytes y sha256. El nombre del archivo, el tag, el tamaño y la suma deben coincidir. La demo solo admite simulated=true y nunca autoriza una conexión real.

El código en release.mjs es el contrato de lectura y evaluación de prueba. Ejecutar node demo-tests.mjs para las pruebas unitarias.

## Antes de cualquier uso en producción

Se requiere un APK original o autorizado, firmado y verificado, una integración independiente con el launcher y otra con el servidor. Este repositorio no instala nada ni modifica proyectos externos. La autenticación y autorización real permanecerán deshabilitadas hasta que sean implementadas y verificadas por separado.
