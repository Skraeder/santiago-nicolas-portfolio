# Actualizar tu portafolio existente en GitHub / Vercel

Este paquete es una actualización completa del sitio Next.js; no se agrega al repositorio académico `flight-delay-bigdata`.

1. Extrae `Santiago_Nicolas_Portfolio_V2_Editorial.zip`.
2. Abre el repositorio de tu **portafolio personal** en GitHub.
3. En la rama que utiliza Vercel para Production (normalmente `main`), reemplaza las carpetas `app/`, `components/` y `data/` con estas versiones. Agrega `lib/`, `tests/`, `public/`, `package.json`, `README.md`, `VALIDATION.md` y `UPDATE_GUIDE.md`.
4. Comprueba que `package.json` esté en la raíz. No subas una carpeta exterior extra, `node_modules`, `.next`, archivos `.env` ni tokens.
5. Haz commit con `feat: redesign portfolio with interactive case study labs`.
6. Si GitHub ya está conectado a Vercel, se generará un nuevo despliegue automáticamente. Revisa el **Build Log**. Si falla, copia el error exacto para corregirlo.
7. En Project Settings → Environment Variables puedes establecer `NEXT_PUBLIC_SITE_URL` con la URL HTTPS final del portafolio y volver a desplegar.
8. Verifica cada proyecto, filtros, selector EN/ES, menú móvil y controles. El `preview-polished.html` es una **maqueta visual estática**, no sustituye al despliegue Next.js.

Privacidad: no se incluye el CV en PDF porque su versión subida contiene datos de contacto personales que quizá no quieras publicar. El botón «Solicitar CV» abre tu cliente de correo.
