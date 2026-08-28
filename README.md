# HD Workspace · versión para alumnos

Piloto de Habilidades Digitales para HD1, HD2 y HD3 del Instituto Miguel de
Cervantes. Funciona con Cloudflare Workers, archivos estáticos, D1, Turnstile
y Cloudflare Access; no requiere permisos administrativos de Google Workspace.

## Qué incluye

- Acceso de alumnos mediante correo institucional y clave aleatoria individual.
- D1 conserva únicamente SHA-256 de la clave normalizada, nunca la clave legible.
- Turnstile, límites por cuenta/origen y bloqueo temporal por intentos fallidos.
- Profesor verificado por JWT de Cloudflare Access y correo autorizado.
- Grupo asignado por CSV; el alumno no puede modificar nombre ni grupo.
- 90 desafíos, validación privada de respuestas y ruta secuencial.
- Progreso centralizado para las 19 computadoras compartidas.
- Dashboard, detalle diagnóstico, exportación CSV y gestión de accesos.
- Renovación de clave con revocación inmediata de sesiones anteriores.
- Preparación de carpeta de Drive, evidencia final, autoría e imagen institucional.

## Modelo de identidad

Los alumnos escriben el correo que aparece en el padrón y una clave exclusiva de
HD Workspace, por ejemplo `HD1-XXXXX-XXXXX-XXXXX-XXXXX`. No es la contraseña de
Google. Las claves nuevas aparecen una sola vez durante la importación o
renovación; el profesor debe descargarlas y entregarlas privadamente.

El profesor entra por `/api/auth/teacher/start`. Cloudflare Access envía un PIN
temporal a `rodrigo.reyes@institutomigueldecervantes.com.mx`; después, el Worker
valida la firma, emisor, audiencia, vigencia y correo del JWT antes de crear una
sesión propia.

## Carpetas importantes

- `content-source/`: contenido editorial con soluciones; no se publica.
- `public/`: interfaz que recibe el navegador.
- `src/`: Worker, identidad, seguridad, D1, analítica y validación privada.
- `migrations/`: esquema D1 versionado. `0002` añade las claves y límites.
- `seed/seed-demo.sql`: datos ficticios exclusivamente locales.
- `docs/`: publicación, operación y tratamiento seguro de datos.

## Desarrollo local

```text
pnpm install
pnpm run build:content
pnpm test
pnpm exec wrangler d1 migrations apply hd-workspace-pilot --local
pnpm exec wrangler d1 execute hd-workspace-pilot --local --file=seed/seed-demo.sql
pnpm exec wrangler dev --local
```

En `localhost` aparecen accesos ficticios para HD1, HD2, HD3 y profesor. El
acceso ficticio está bloqueado fuera de localhost aunque `DEV_AUTH_ENABLED`
permanezca accidentalmente en `true`. Nunca ejecutes el seed en producción.

## Publicación

Sigue [docs/GUIA_PUBLICACION.md](docs/GUIA_PUBLICACION.md). Antes de usar datos
reales, Dirección debe aprobar el aviso de privacidad, responsable, periodo de
conservación y procedimiento de corrección o eliminación.

## Operación diaria

1. El profesor entra al dashboard mediante Cloudflare Access.
2. Importa un CSV con `nombre_completo,correo,grupo`.
3. Descarga de inmediato las claves recién generadas.
4. Entrega cada clave de manera privada; el CSV nunca se sube al repositorio.
5. Si una clave se pierde, abre el alumno y usa **Generar clave nueva**.
6. Si debe suspenderse el acceso, usa **Desactivar alumno**.
7. Al terminar cada clase, todos deben cerrar sesión en el equipo compartido.

## Límites conscientes

Este mecanismo comprueba conocimiento de una clave, no la posesión criptográfica
de una cuenta de Google. Una clave compartida permite suplantación. Turnstile no
es segundo factor. La desactivación de cuentas escolares no se sincroniza y la
recuperación de claves es manual. El plan gratuito no ofrece SLA y puede detener
operaciones al agotar cuotas. Consulta [docs/SEGURIDAD_Y_DATOS.md](docs/SEGURIDAD_Y_DATOS.md).
