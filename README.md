# FocusFlow AI · Cámara e iluminación

Módulos para integrar en el cliente de escritorio FocusFlow. Este repositorio es un **parche**, no la aplicación completa.

| Archivo | Responsabilidad |
|---|---|
| camera-probe.js | Mide FPS y elige un modo de captura. |
| lighting.js | Analiza iluminación y regula exposición según el soporte del dispositivo. |
| renderer.js | Conecta la interfaz con SmartSpectra y los módulos del proyecto anfitrión. |
| aplicar-parche.ps1 | Copia los tres módulos y respalda los archivos anteriores en Windows. |

## Probar sin cámara

Con Node.js 18 o posterior: `node --test camera-probe.test.js`. Las pruebas inyectan mediciones simuladas; no solicitan permisos ni capturan vídeo.

La selección empieza en 640 × 480. Mantiene el modo anterior ante fluctuaciones pequeñas, salvo al cruzar el mínimo de 25 FPS o el objetivo de 27 FPS. Solo prueba resoluciones menores si los modos habituales quedan por debajo del mínimo.

## Integración

Trabaja en una copia del cliente con sus dependencias instaladas, incluido el SDK y los módulos locales que importa renderer.js. Revisa las diferencias antes de sustituir los tres archivos. Si usas el script, indica el directorio con `-Destino` para evitar la detección automática. No distribuyas las copias de respaldo.

Antes de desplegar, verifica con cámara real el permiso denegado, una escena con poca luz y el cierre de las pistas al terminar. Los FPS simulados no equivalen a mediciones de hardware.

Si el vídeo deja de entregar cuadros, la prueba cancela la espera y devuelve 0 FPS. La alternativa sin callbacks nativos usa el contador del vídeo, no la frecuencia de refresco de la pantalla. Al seleccionar un dispositivo concreto no se sustituye por la cámara predeterminada.
