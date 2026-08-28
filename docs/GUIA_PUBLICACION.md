# Guía de publicación gratuita en Cloudflare

Esta guía parte de una cuenta personal de Cloudflare y de la carpeta local del
proyecto. No exige GitHub público ni acceso administrativo a Google Workspace.

## 0. Requisitos

- Node.js y pnpm instalados.
- Cuenta de Cloudflare con autenticación de dos factores.
- Acceso al correo `rodrigo.reyes@institutomigueldecervantes.com.mx`.
- Aprobación institucional antes de cargar alumnos reales.

Todos los comandos se ejecutan desde la carpeta `hd-workspace-alumnos`.

## 1. Instalar y comprobar

```text
pnpm install
pnpm test
pnpm exec wrangler login
```

No continúes si las pruebas fallan.

## 2. Crear D1

```text
pnpm exec wrangler d1 create hd-workspace-pilot
```

Cloudflare mostrará un `database_id`. Sustituye solamente el UUID de ejemplo en
`wrangler.jsonc`. Después aplica el esquema remoto:

```text
pnpm exec wrangler d1 migrations apply hd-workspace-pilot --remote
```

Confirma cuando Wrangler muestre las migraciones `0001_initial.sql` y
`0002_access_keys.sql`. Nunca ejecutes `seed/seed-demo.sql` en remoto.

## 3. Crear Turnstile

1. En Cloudflare abre **Turnstile** y crea un widget llamado `HD Workspace`.
2. Durante el primer despliegue permite el hostname `workers.dev` indicado por
   Cloudflare; cuando conozcas la URL exacta, limítalo a ese hostname.
3. Copia la **Site key** en `TURNSTILE_SITE_KEY` de `wrangler.jsonc`.
4. Guarda la clave secreta sin escribirla en ningún archivo:

```text
pnpm exec wrangler secret put TURNSTILE_SECRET
```

Pega el secreto cuando la terminal lo solicite. No lo compartas ni lo subas al
repositorio.

## 4. Primer despliegue

```text
pnpm run deploy
```

Anota la dirección final, por ejemplo:

```text
https://hd-workspace-alumnos.<tu-subdominio>.workers.dev
```

Vuelve al widget Turnstile y confirma que sólo ese hostname esté permitido.

## 5. Configurar Cloudflare Access para el profesor

1. Abre **Zero Trust** y crea una organización gratuita.
2. En **Settings → Authentication → Login methods**, añade **One-time PIN**.
3. En **Access → Applications**, crea una aplicación **Self-hosted**. Si el
   panel permite varios hostnames públicos dentro de la misma aplicación,
   agrégalos ahí; de lo contrario crea dos aplicaciones con la misma política.
4. Usa el hostname del Worker y protege estas dos rutas:

```text
/api/auth/teacher/start
/api/teacher/*
```

5. Crea una política `Allow` que incluya exclusivamente el correo:

```text
rodrigo.reyes@institutomigueldecervantes.com.mx
```

6. Copia el **Application Audience (AUD) Tag**. Si creaste dos aplicaciones,
   coloca ambos valores separados por coma en `ACCESS_AUD`.
7. En Zero Trust identifica el dominio del equipo, con forma
   `<equipo>.cloudflareaccess.com`.
8. Sustituye en `wrangler.jsonc`:

```text
ACCESS_TEAM_DOMAIN
ACCESS_AUD
```

9. Despliega nuevamente:

```text
pnpm run deploy
```

El Worker valida el JWT de Access; no basta con que el navegador envíe un correo
en un encabezado. Si Access no está configurado, el dashboard no debe usarse en
producción.

## 6. Prueba sin datos reales

1. Abre la URL en una ventana privada.
2. Comprueba que una clave inventada no permita entrar.
3. Pulsa **Acceder al dashboard**.
4. Verifica que Cloudflare envíe el PIN únicamente al correo autorizado.
5. Importa `docs/plantilla-alumnos.csv` después de reemplazarla con datos
   completamente ficticios.
6. Descarga las claves nuevas y prueba un alumno.
7. Renueva su clave y confirma que la anterior y su sesión dejen de funcionar.
8. Desactiva/reactiva al alumno y descarga el informe.

## 7. Alta del piloto real

1. Prepara localmente el CSV aprobado.
2. Inicia sesión como profesor y súbelo directamente al dashboard.
3. Descarga las claves en ese mismo momento. D1 no puede reconstruirlas.
4. Entrega cada clave mediante mensaje individual de Classroom o tarjeta
   personal cerrada.
5. Guarda la única copia administrativa en una ubicación institucional
   protegida y elimina copias innecesarias.
6. Empieza con un grupo de 19 alumnos y amplía después de revisar incidencias.

## 8. Actualizaciones futuras

```text
pnpm test
pnpm run deploy
```

Un despliegue sustituye el código y los archivos estáticos, pero no borra D1.
Nunca elimines la base, cambies su `database_id` ni ejecutes sentencias de
borrado para “actualizar” el sitio.

## 9. Dominio gratuito y dominio comprado

`workers.dev` es suficiente para el piloto y no requiere compra. Si después se
compra un dominio, agrégalo como **Custom Domain**, actualiza el hostname de
Turnstile y crea las mismas rutas de Access. La compra del dominio no forma
parte del nivel gratuito.

## Recuperación básica

- Clave perdida: genera una nueva desde el detalle del alumno.
- PIN de profesor no llega: solicita otro; revisa spam y mensajes de
  `noreply@notify.cloudflare.com`.
- Dashboard rechazado: revisa `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD` y la política.
- Error D1 tras actualización: ejecuta `d1 migrations apply --remote`.
- Cuota gratuita agotada: espera al reinicio de la cuota y revisa métricas antes
  de reintentar; no desactives las protecciones.
