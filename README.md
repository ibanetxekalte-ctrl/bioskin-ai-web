# BioSkin AI — web para Cloudflare + GitHub

## Qué contiene
- `public/`: web estática responsive lista para el directorio de salida `public` que ya está configurado en Cloudflare.
- `public/assets/`: logotipo, imágenes optimizadas, estilos, scripts y configuración del vídeo.
- `public/documentos/`: documentación PDF y DOCX seleccionada del material aportado.

## Publicación en el repositorio existente
El repositorio identificado en la configuración anterior es `bioskin-ai-web`, rama `main`, con `public/` en la raíz y Cloudflare configurado para publicar ese directorio.
1. Descarga y descomprime este paquete.
2. En el repositorio `bioskin-ai-web`, sustituye el contenido de la carpeta `public/` por el contenido de `public/` de este paquete. No borres ni sustituyas la carpeta `functions/` existente.
3. Haz commit en la rama `main`.
4. Espera el despliegue automático de Cloudflare y comprueba la URL actual: https://bioskin-ai-web.ibanetxekalte.workers.dev/

## Vídeo final: Cloudflare R2
El archivo `Bioskin final.mp4` no se incluye en `public/` porque pesa aproximadamente 92,9 MB y no conviene publicarlo como activo estático del sitio. Debe alojarse en el bucket R2 ya creado, `bioskin-ai-media`.
1. En Cloudflare → R2 → `bioskin-ai-media`, sube el vídeo final y usa como nombre de objeto `bioskin-final.mp4`.
2. Habilita acceso público al bucket mediante un dominio público R2 o un dominio propio. No compartas claves ni credenciales.
3. Copia la URL pública exacta del objeto.
4. Abre `public/assets/config.js` y sustituye la configuración vacía por:
   `window.BIOSKIN_CONFIG = { videoUrl: "URL_PUBLICA_EXACTA_DEL_VIDEO" };`
5. Vuelve a subir ese cambio a GitHub y espera el despliegue. El reproductor de la web tomará la URL de R2.

## Criterios de contenido
- La web usa como marco económico principal el documento `BioSkin_AI_proyecto_consolidado.docx` (1.000.000 € y desglose revisado).
- Los desgloses alternativos encontrados en otros documentos se señalan como pendientes de conciliación.
- El ahorro HVAC del 45–65 % aparece como objetivo de investigación pendiente de validación, no como ahorro demostrado ni garantía.
- Las imágenes de fábrica, laboratorio e instalaciones son visualizaciones conceptuales, no instalaciones existentes o maquinaria ya adquirida.
- El edificio de Vallecas se describe únicamente como referencia de estudio; la documentación no acredita autorización de intervención.
- No se ha inventado correo, teléfono, dirección comercial ni formulario de contacto.

## Ajustes pendientes antes de una publicación comercial definitiva
- Confirmar nombre legal, CIF, domicilio y datos oficiales de contacto.
- Aprobar un único presupuesto consolidado y conciliar las diferencias entre documentos.
- Confirmar estado real de nave, maquinaria, piloto, permisos, ensayos y certificaciones.
- Añadir aviso legal, privacidad y cookies con los datos del responsable del sitio y las tecnologías realmente instaladas.
