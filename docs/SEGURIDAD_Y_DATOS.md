# Seguridad y tratamiento de datos

## Controles implementados

- Claves de alumno con 100 bits aleatorios y formato legible por grupos.
- D1 guarda sólo SHA-256 de la clave normalizada.
- Comparación de huellas sin salida temprana.
- Turnstile obligatorio en producción antes de buscar credenciales.
- Límites de 15 minutos por cuenta y origen; bloqueo de cuenta tras cinco fallos.
- Sesiones aleatorias de cuatro horas; D1 conserva sólo su huella.
- Cookies `HttpOnly`, `Secure` en HTTPS y `SameSite`.
- CSRF de doble envío y validación de mismo origen en cambios de estado.
- Cloudflare Access para profesor, con validación local de firma, emisor,
  audiencia, vigencia y correo del JWT.
- Rol comprobado de nuevo en todas las rutas docentes.
- Renovar una clave elimina las sesiones activas del alumno.
- Desactivar un alumno elimina sus sesiones.
- Respuestas correctas fuera de `public/`.
- CSP, HSTS, bloqueo de iframes, MIME sniffing y permisos de cámara/micrófono.
- CSV validado por columnas, dominio, grupos y duplicados; exportaciones
  neutralizan fórmulas de hojas de cálculo.
- Auditoría de accesos y acciones administrativas sin guardar claves ni tokens.

## Datos permitidos

- Nombre completo.
- Correo institucional.
- Grupo HD1, HD2 o HD3.
- Progreso, respuestas compactas, aciertos, intentos, pistas y fechas.
- Estado de acceso y fechas de emisión/uso, nunca la clave legible.

No agregar fecha de nacimiento, domicilio, teléfono, fotografías personales,
contraseñas de Google, códigos de verificación ni datos familiares.

## Limitaciones que no deben ocultarse

1. La clave demuestra conocimiento, no propiedad de la cuenta institucional.
2. Un alumno puede compartir o fotografiar su clave.
3. Turnstile reduce automatización, pero no es segundo factor.
4. Altas, bajas, cambios de grupo y recuperación son manuales.
5. Desactivar una cuenta en Google no desactiva automáticamente HD Workspace.
6. El plan gratuito no ofrece SLA ni soporte prioritario y tiene cuotas.
7. La dirección `workers.dev` exige enseñar a reconocer la URL exacta.
8. Un filtro de correo institucional podría bloquear el PIN del profesor.

## Reglas operativas obligatorias

1. Activar 2FA o passkey en la cuenta personal de Cloudflare.
2. No compartir la cuenta de Cloudflare ni reutilizar su contraseña.
3. No almacenar `TURNSTILE_SECRET`, CSV reales o claves descargadas en GitHub.
4. Proteger `/api/auth/teacher/start` y `/api/teacher/*` con Access.
5. Entregar claves individualmente; nunca publicar una lista del grupo.
6. Cerrar sesión después de cada alumno en computadoras compartidas.
7. Revisar periódicamente alumnos desactivados, auditoría y métricas.
8. Descargar informes únicamente en un equipo autorizado.
9. Definir por escrito conservación y eliminación antes del piloto real.

## Respuesta a incidentes

- Clave expuesta: renovarla inmediatamente; la acción revoca sesiones.
- Alumno incorrecto en pantalla: cerrar sesión sin continuar y avisar.
- Cuenta docente comprometida: cambiar acceso a Cloudflare, revocar sesiones de
  Access y revisar auditoría antes de reabrir el dashboard.
- CSV enviado a un lugar incorrecto: tratarlo como incidente de datos y avisar
  al responsable institucional.
- URL falsa: no introducir datos, conservar evidencia y comunicarla a Dirección.

## Nota institucional

Estos controles reducen riesgos técnicos, pero no sustituyen la autorización,
el aviso de privacidad, la capacitación ni un procedimiento institucional de
incidentes. El piloto con menores no debe comenzar hasta que Dirección apruebe
responsable, finalidad, conservación, corrección, eliminación y comunicación.
