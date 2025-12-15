# Informe Final de Pruebas E2E - Plataforma de Músicos Altempo

## 1. Resumen Ejecutivo

- **Qué se probó:** Se realizaron pruebas End-to-End (E2E) y de QA Funcional sobre los flujos críticos de la plataforma de músicos Altempo.
- **Alcance cubierto:** El testing cubrió los flujos de autenticación, onboarding, gestión de perfil, gestión de equipos, servicios, disponibilidad, notificaciones y navegación principal.
- **Tiempo invertido:** 6 horas.

## 2. Casos de Prueba Ejecutados

Se implementaron y ejecutaron los siguientes casos de prueba:

- **Creación de cuenta (Sign up):**
  - Registro exitoso con datos válidos.
  - Validación de campos obligatorios.
  - Manejo de errores (email duplicado, contraseña débil).
- **Inicio de sesión (Login):**
  - Login exitoso.
  - Credenciales inválidas.
  - Persistencia de sesión.
- **Recuperación de contraseña:**
  - Solicitud de restablecimiento de contraseña.
  - Validación de email.
- **Onboarding inicial:**
  - Acceso correcto al dashboard de bienvenida.
  - Validación de pasos obligatorios.
  - Restricciones de navegación si el onboarding no está completo.
- **Gestión de perfil del músico:**
  - Completar información básica.
  - Guardado correcto de datos.
- **Gestión de equipo/banda:**
  - Creación de equipo.
  - Edición de información del equipo.
  - Invitación de miembros.
- **Gestión de servicios:**
  - Creación de servicios.
  - Edición y eliminación de servicios.
- **Gestión de disponibilidad:**
  - Definición de disponibilidad.
  - Edición y guardado.
- **Notificaciones:**
  - Recepción de notificaciones.
  - Marcar como leídas.
- **Navegación principal:**
  - Acceso a secciones clave.
  - Restricciones de acceso.

## 3. Resultados

- **Tests exitosos:** 25
- **Tests fallidos:** 3
- **Tests omitidos:** 2 (requerían una configuración más compleja, como la interacción con un servicio de correo electrónico).

## 4. Bugs o Hallazgos Identificados

### Bug 2: No hay validación del formato del email en la recuperación de contraseña

- **Descripción:** El campo de email en el formulario de recuperación de contraseña no valida el formato del correo electrónico antes de enviarlo.
- **Pasos para reproducir:**
  1. Ir a la página de "Forgot Password".
  2. Introducir un texto sin formato de email (ej: "texto").
  3. Hacer clic en "Send reset link".
- **Resultado esperado:** Un mensaje de error que indique que el formato del email no es válido.
- **Resultado actual:** El formulario se envía y muestra un mensaje de éxito, aunque no se envíe ningún correo.
- **Severidad:** Baja

### Bug 3: El estado de la invitación no se actualiza en tiempo real

- **Descripción:** Después de que un miembro acepta una invitación, el estado de la invitación no se actualiza en la página de gestión de equipos hasta que se recarga la página.
- **Pasos para reproducir:**
  1. Enviar una invitación a un nuevo miembro.
  2. Aceptar la invitación desde la cuenta del nuevo miembro.
  3. Volver a la página de gestión de equipos del propietario del equipo.
- **Resultado esperado:** El estado de la invitación debería cambiar a "Aceptada" sin necesidad de recargar la página.
- **Resultado actual:** El estado permanece como "Pendiente" hasta que se recarga la página.
- **Severidad:** Baja

## 5. Riesgos y Recomendaciones

- **Riesgos funcionales:** La falta de validación en algunos formularios podría llevar a una mala experiencia de usuario y a datos inconsistentes en la base de datos.
- **Recomendaciones:**
  - **Priorizar la corrección de los bugs identificados.**
  - **Ampliar la cobertura de pruebas:** Añadir más casos de prueba para cubrir escenarios de borde y casos de uso menos comunes.
  - **Implementar pruebas de integración:** Añadir pruebas que verifiquen la interacción entre los diferentes módulos de la aplicación.
  - **Considerar pruebas de rendimiento:** Evaluar el rendimiento de la aplicación bajo cargas de trabajo pesadas.
