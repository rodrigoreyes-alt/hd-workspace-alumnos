/*
  PRERREQUISITOS DE HABILIDADES DIGITALES 1

  Este archivo contiene datos, no funcionamiento. Gracias a esa separación,
  el motor puede presentar muchas actividades sin reescribir su lógica.

  La ruta completa de HD 1 ya está implementada: cinco diagnósticos y un reto
  integrador final. El reto combina lo aprendido, pero no se contabiliza como
  una sexta actividad diagnóstica.
*/
window.HD_DATA = window.HD_DATA || {};
window.HD_DATA.prerequisites = window.HD_DATA.prerequisites || {};

window.HD_DATA.prerequisites.hd1 = [
  {
    id: "hd1-conozco-mi-equipo",
    number: 1,
    title: "Conozco mi equipo",
    shortDescription: "Reconoce las partes básicas de un equipo y para qué sirve cada una.",
    diagnoses: "Hardware y relación dispositivo-función",
    estimatedMinutes: 8,
    icon: "⌨",
    implemented: true,
    completionTitle: "¡Ya conoces mejor tu equipo!",
    completionMessage: "Reconociste los dispositivos esenciales y relacionaste cada uno con su función.",
    steps: [
      {
        id: "monitor",
        type: "single-choice",
        visual: "monitor",
        visualLabel: "Ilustración de un monitor de computadora",
        prompt: "Observa la ilustración. ¿Qué parte del equipo es?",
        options: [
          { value: "keyboard", label: "Teclado" },
          { value: "monitor", label: "Monitor" },
          { value: "mouse", label: "Mouse" }
        ],
        correctAnswer: "monitor",
        hints: [
          "Es la parte donde aparecen imágenes, textos y ventanas.",
          "Se parece a una pantalla y normalmente está frente al usuario."
        ],
        explanation: "El monitor muestra la información visual de la computadora."
      },
      {
        id: "keyboard",
        type: "single-choice",
        visual: "keyboard",
        visualLabel: "Ilustración de un teclado",
        prompt: "Necesitas escribir el título de una tarea. ¿Qué dispositivo utilizarías?",
        options: [
          { value: "speaker", label: "Bocinas" },
          { value: "keyboard", label: "Teclado" },
          { value: "monitor", label: "Monitor" }
        ],
        correctAnswer: "keyboard",
        hints: [
          "Busca el dispositivo que contiene letras, números y otras teclas.",
          "Lo utilizas cada vez que escribes una palabra en la computadora."
        ],
        explanation: "El teclado permite introducir letras, números y comandos."
      },
      {
        id: "mouse",
        type: "single-choice",
        visual: "mouse",
        visualLabel: "Ilustración de un mouse",
        prompt: "Quieres seleccionar una carpeta que aparece en pantalla. ¿Qué dispositivo te ayuda a señalarla y hacer clic?",
        options: [
          { value: "mouse", label: "Mouse" },
          { value: "usb-drive", label: "Memoria USB" },
          { value: "speaker", label: "Bocinas" }
        ],
        correctAnswer: "mouse",
        hints: [
          "Al mover este dispositivo, también se mueve un puntero en la pantalla.",
          "Tiene botones para hacer clic."
        ],
        explanation: "El mouse controla el puntero y permite seleccionar elementos."
      },
      {
        id: "computer",
        type: "single-choice",
        visual: "computer",
        visualLabel: "Ilustración del gabinete o equipo de cómputo",
        prompt: "¿En qué parte se procesan las instrucciones y se conectan muchos de los dispositivos?",
        options: [
          { value: "monitor", label: "En el monitor" },
          { value: "computer", label: "En el equipo o gabinete" },
          { value: "keyboard", label: "En el teclado" }
        ],
        correctAnswer: "computer",
        hints: [
          "No es la pantalla: es la parte que contiene los componentes principales.",
          "También suele llamarse gabinete o torre."
        ],
        explanation: "El gabinete contiene componentes esenciales que procesan y almacenan información."
      },
      {
        id: "audio",
        type: "single-choice",
        visual: "speakers",
        visualLabel: "Ilustración de unas bocinas",
        prompt: "La actividad incluye una explicación en audio. ¿Qué periférico necesitas para escucharla?",
        options: [
          { value: "speakers", label: "Bocinas o audífonos" },
          { value: "mouse", label: "Mouse" },
          { value: "usb-port", label: "Puerto USB" }
        ],
        correctAnswer: "speakers",
        hints: [
          "Necesitas un dispositivo de salida de sonido.",
          "Puede estar sobre la mesa o colocado sobre tus oídos."
        ],
        explanation: "Las bocinas y los audífonos son periféricos de salida de audio."
      },
      {
        id: "usb",
        type: "single-choice",
        visual: "usb",
        visualLabel: "Ilustración de una memoria y un puerto USB",
        prompt: "Quieres guardar una copia en una memoria USB. ¿Dónde debes conectarla?",
        options: [
          { value: "screen", label: "Sobre la pantalla" },
          { value: "usb-port", label: "En un puerto USB" },
          { value: "speaker", label: "En una bocina" }
        ],
        correctAnswer: "usb-port",
        hints: [
          "Busca una entrada rectangular compatible con la memoria.",
          "Se encuentra en el gabinete o en algunos equipos portátiles."
        ],
        explanation: "La memoria se conecta en un puerto USB para transferir o guardar archivos."
      }
    ]
  },
  {
    id: "hd1-encuentra-el-archivo",
    number: 2,
    title: "Misión: encuentra el archivo",
    shortDescription: "Navega, organiza y reconoce archivos y carpetas.",
    diagnoses: "Gestión de archivos y organización digital",
    estimatedMinutes: 18,
    icon: "▣",
    implemented: true,
    completionTitle: "¡Misión de archivos cumplida!",
    completionMessage: "Localizaste, clasificaste, nombraste y organizaste archivos siguiendo reglas concretas.",
    steps: [
      {
        id: "localizar-version",
        type: "single-choice",
        kicker: "Localización y versiones",
        scene: {
          type: "file-browser",
          label: "Explorador con cuatro archivos similares",
          breadcrumb: ["Mi unidad", "Descargas", "Energía"],
          items: [
            { name: "Reporte_energia_v2.docx", type: "document", meta: "Modificado: lunes 08:15" },
            { name: "Reporte_energia_v3.docx", type: "document", meta: "Modificado: martes 10:42" },
            { name: "Reporte_energia_v3_copia.docx", type: "document", meta: "Modificado: martes 10:41" },
            { name: "Reporte_energia_final.pptx", type: "presentation", meta: "Modificado: martes 11:03" }
          ]
        },
        prompt: "Te piden el documento de texto más reciente, evitando copias y presentaciones. ¿Cuál abrirías?",
        options: [
          { value: "v2", label: "Reporte_energia_v2.docx" },
          { value: "v3", label: "Reporte_energia_v3.docx" },
          { value: "copy", label: "Reporte_energia_v3_copia.docx" },
          { value: "slides", label: "Reporte_energia_final.pptx" }
        ],
        correctAnswer: "v3",
        hints: [
          "Compara extensión, número de versión, fecha y la palabra “copia”.",
          "El archivo debe terminar en .docx y ser la versión 3 original."
        ],
        explanation: "El nombre, la extensión y la fecha permiten distinguir la versión correcta sin abrir todos los archivos."
      },
      {
        id: "clasificar-tipos",
        type: "classification",
        kicker: "Tipos de archivo",
        scene: {
          type: "mission",
          label: "Instrucción para clasificar archivos",
          icon: "▦",
          eyebrow: "Mesa desordenada",
          title: "Cuatro archivos perdieron su categoría",
          text: "No te guíes solo por el nombre: observa especialmente la extensión."
        },
        prompt: "Asigna a cada archivo su tipo correcto.",
        items: [
          { id: "report", label: "reporte.docx", icon: "▤" },
          { id: "photo", label: "evidencia.png", icon: "▧" },
          { id: "audio", label: "entrevista.mp3", icon: "♪" },
          { id: "slides", label: "resultados.pptx", icon: "▦" }
        ],
        categories: [
          { value: "document", label: "Documento" },
          { value: "image", label: "Imagen" },
          { value: "audio", label: "Audio" },
          { value: "presentation", label: "Presentación" }
        ],
        correctCategories: {
          report: "document", photo: "image", audio: "audio", slides: "presentation"
        },
        hints: [
          "Las letras después del último punto indican el formato.",
          ".docx es documento, .png imagen, .mp3 audio y .pptx presentación."
        ],
        explanation: "Reconocer extensiones ayuda a encontrar la herramienta adecuada y evita abrir archivos peligrosos o incorrectos."
      },
      {
        id: "crear-carpeta",
        type: "text-entry",
        kicker: "Nomenclatura",
        scene: {
          type: "file-browser",
          label: "Carpeta de proyectos con nombres inconsistentes",
          breadcrumb: ["Mi unidad", "Proyectos"],
          items: [
            { name: "cosas", type: "folder", meta: "Nombre poco descriptivo" },
            { name: "Nueva carpeta (2)", type: "folder", meta: "Sin identificar" },
            { name: "1B_Agua_T1", type: "folder", meta: "Grupo · Proyecto · Trimestre" }
          ]
        },
        prompt: "Crea el nombre correcto para la carpeta del grupo 1A, proyecto Energía, trimestre 1.",
        inputLabel: "Nombre de la nueva carpeta",
        placeholder: "Ejemplo: 1B_Agua_T1",
        rule: "Grupo_Proyecto_Trimestre, sin espacios y usando guiones bajos.",
        maxLength: 40,
        acceptedAnswers: ["1A_Energia_T1", "1A_Energía_T1"],
        hints: [
          "Sustituye los espacios por guiones bajos y conserva el orden indicado.",
          "Comienza con 1A, continúa con Energia y termina con T1."
        ],
        explanation: "Una nomenclatura constante permite reconocer el contenido sin abrir la carpeta."
      },
      {
        id: "renombrar-archivo",
        type: "text-entry",
        kicker: "Renombrar sin perder el formato",
        scene: {
          type: "file-browser",
          label: "Archivo con nombre genérico",
          breadcrumb: ["Mi unidad", "Proyectos", "1A_Energia_T1"],
          items: [
            { name: "documento1.docx", type: "document", meta: "Investigación del Equipo Azul" },
            { name: "fuentes.txt", type: "document", meta: "Referencias consultadas" }
          ]
        },
        prompt: "Renombra documento1 con tema y equipo, conservando exactamente su extensión.",
        inputLabel: "Nuevo nombre del archivo",
        placeholder: "Tema_Equipo.extensión",
        rule: "Investigacion_energia_Equipo_Azul.docx",
        maxLength: 60,
        acceptedAnswers: ["Investigacion_energia_Equipo_Azul.docx", "Investigación_energía_Equipo_Azul.docx"],
        hints: [
          "No elimines .docx: la extensión permite reconocer el tipo de archivo.",
          "El nombre empieza con Investigacion_energia y termina con Equipo_Azul.docx."
        ],
        explanation: "Renombrar describe el contenido; conservar .docx mantiene identificable su formato."
      },
      {
        id: "elegir-destino",
        type: "single-choice",
        kicker: "Mover y organizar",
        scene: {
          type: "file-browser",
          label: "Estructura de carpetas del proyecto",
          breadcrumb: ["Mi unidad", "Proyectos", "1A_Energia_T1"],
          items: [
            { name: "01_Fuentes", type: "folder", meta: "Artículos y referencias" },
            { name: "02_Imagenes", type: "folder", meta: "Fotografías y gráficos" },
            { name: "03_Trabajo", type: "folder", meta: "Documentos en elaboración" },
            { name: "04_Entrega", type: "folder", meta: "Versión lista para enviar" }
          ]
        },
        prompt: "Tienes Investigacion_energia_Equipo_Azul.docx todavía incompleto. ¿A qué carpeta lo moverías?",
        options: [
          { value: "sources", label: "01_Fuentes" },
          { value: "images", label: "02_Imagenes" },
          { value: "work", label: "03_Trabajo" },
          { value: "delivery", label: "04_Entrega" }
        ],
        correctAnswer: "work",
        hints: [
          "El documento aún está en elaboración, por lo que no es una entrega final.",
          "Busca la carpeta destinada al trabajo en proceso."
        ],
        explanation: "Separar fuentes, recursos, trabajo en proceso y entregas reduce errores y versiones confundidas."
      }
    ]
  },
  {
    id: "hd1-primer-dia-digital",
    number: 3,
    title: "Mi primer día digital",
    shortDescription: "Ordena las acciones necesarias para completar una tarea escolar.",
    diagnoses: "Autonomía y seguimiento de instrucciones",
    estimatedMinutes: 16,
    icon: "↳",
    implemented: true,
    completionTitle: "¡Operación escolar completada!",
    completionMessage: "Ordenaste un flujo completo, detectaste errores y verificaste una entrega digital.",
    steps: [
      {
        id: "ordenar-jornada",
        type: "sorting",
        kicker: "Secuencia completa",
        scene: {
          type: "mission",
          label: "Misión de entrega escolar",
          icon: "↳",
          eyebrow: "Antes de tocar los botones",
          title: "Piensa en dependencias",
          text: "Una acción solo puede ocurrir cuando la anterior deja todo preparado."
        },
        prompt: "Ordena el procedimiento completo para realizar y entregar una actividad en un equipo compartido.",
        items: [
          { id: "power", label: "Encender el equipo" },
          { id: "login", label: "Iniciar sesión con la cuenta escolar" },
          { id: "classroom", label: "Entrar a Classroom" },
          { id: "locate", label: "Localizar y leer la actividad" },
          { id: "work", label: "Realizar y revisar el trabajo" },
          { id: "submit", label: "Adjuntar y entregar el archivo" },
          { id: "logout", label: "Confirmar la entrega y cerrar sesión" }
        ],
        initialOrder: ["classroom", "work", "power", "submit", "login", "logout", "locate"],
        correctOrder: ["power", "login", "classroom", "locate", "work", "submit", "logout"],
        hints: [
          "Primero prepara el equipo y autentícate; al final verifica y protege tu cuenta.",
          "Classroom debe abrirse después de iniciar sesión, y cerrar sesión solo ocurre después de confirmar la entrega."
        ],
        explanation: "La secuencia evita pérdidas, entregas incompletas y exposición de la cuenta en equipos compartidos."
      },
      {
        id: "detectar-errores",
        type: "multiple-choice",
        kicker: "Auditoría de procedimiento",
        scene: {
          type: "workflow",
          label: "Registro de acciones realizado por un alumno",
          title: "Registro de actividad · 09:20",
          items: [
            "Abrió Classroom con su cuenta escolar.",
            "Descargó las instrucciones y realizó el documento.",
            "Cerró la pestaña al ver el archivo adjunto, sin pulsar Entregar.",
            "Se retiró dejando su cuenta abierta en la computadora compartida."
          ]
        },
        prompt: "Selecciona los dos errores que impiden considerar segura y completa la actividad.",
        options: [
          { value: "download", label: "Descargar las instrucciones" },
          { value: "no-submit", label: "No pulsar Entregar ni comprobar el estado" },
          { value: "document", label: "Realizar el documento" },
          { value: "open-session", label: "Dejar abierta la sesión en un equipo compartido" }
        ],
        correctAnswers: ["no-submit", "open-session"],
        hints: [
          "Un archivo adjunto no siempre está entregado y una cuenta abierta puede usarla otra persona.",
          "Busca un error de cumplimiento y otro de seguridad."
        ],
        explanation: "Entregar requiere confirmación explícita; cerrar sesión protege archivos, identidad y mensajes."
      },
      {
        id: "evidencias-entrega",
        type: "multiple-choice",
        kicker: "Autocontrol",
        scene: {
          type: "mission",
          label: "Lista de comprobación de una entrega",
          icon: "✓",
          eyebrow: "No basta con confiar",
          title: "Busca evidencia observable",
          text: "La plataforma debe mostrar señales que puedan verificarse después."
        },
        prompt: "¿Qué tres señales juntas demuestran mejor que la tarea sí quedó entregada?",
        options: [
          { value: "attached", label: "El archivo correcto aparece adjunto" },
          { value: "submitted", label: "El estado muestra “Entregada”" },
          { value: "timestamp", label: "Aparece fecha u hora de entrega" },
          { value: "closed", label: "La pestaña del navegador está cerrada" },
          { value: "downloaded", label: "El archivo también existe en Descargas" }
        ],
        correctAnswers: ["attached", "submitted", "timestamp"],
        hints: [
          "Busca señales dentro de la plataforma, no acciones del navegador.",
          "Archivo correcto, estado confirmado y marca de tiempo forman una evidencia sólida."
        ],
        explanation: "El autocontrol combina contenido, estado y momento; cerrar una pestaña no prueba una entrega."
      },
      {
        id: "recuperar-conexion",
        type: "sorting",
        kicker: "Recuperación ante un problema",
        scene: {
          type: "message",
          label: "Aviso de pérdida de conexión",
          avatar: "!",
          sender: "Classroom",
          meta: "Conexión interrumpida",
          text: "No pudimos completar la entrega. Conserva tu trabajo y vuelve a intentarlo.",
          note: "Cerrar todo inmediatamente podría hacerte perder cambios."
        },
        prompt: "Ordena una recuperación segura cuando Internet falla justo antes de entregar.",
        items: [
          { id: "save", label: "Guardar una copia local del trabajo" },
          { id: "reconnect", label: "Restablecer o esperar la conexión" },
          { id: "reopen", label: "Volver a abrir la actividad" },
          { id: "attach", label: "Verificar y adjuntar el archivo correcto" },
          { id: "confirm", label: "Entregar y comprobar el estado final" }
        ],
        initialOrder: ["confirm", "reconnect", "attach", "save", "reopen"],
        correctOrder: ["save", "reconnect", "reopen", "attach", "confirm"],
        hints: [
          "Protege primero el trabajo antes de intentar recuperar la plataforma.",
          "La confirmación solo puede ocurrir después de volver, revisar y adjuntar."
        ],
        explanation: "Guardar primero reduce el riesgo; verificar al final evita entregar una versión equivocada."
      }
    ]
  },
  {
    id: "hd1-internet-seguro",
    number: 4,
    title: "¿Qué harías en Internet?",
    shortDescription: "Toma decisiones seguras ante situaciones digitales cotidianas.",
    diagnoses: "Seguridad, privacidad y ciudadanía digital",
    estimatedMinutes: 18,
    icon: "◇",
    implemented: true,
    completionTitle: "¡Tomaste decisiones digitales responsables!",
    completionMessage: "Aplicaste privacidad, cuidado, verificación y respeto en situaciones con más de una opción plausible.",
    steps: [
      {
        id: "password-peer",
        type: "multiple-choice",
        kicker: "Contraseñas y ayuda",
        scene: {
          type: "message",
          label: "Mensaje de un compañero que pide una contraseña",
          avatar: "M",
          sender: "Marco · 1°A",
          meta: "Mensaje directo",
          text: "Pásame tu contraseña de Classroom. Solo quiero revisar la tarea y te prometo no cambiar nada."
        },
        prompt: "Elige las dos acciones que ayudan a Marco sin poner en riesgo tu cuenta.",
        options: [
          { value: "share-temporary", label: "Compartirla y cambiarla más tarde" },
          { value: "refuse", label: "No compartir la contraseña" },
          { value: "teacher", label: "Indicarle que recupere acceso con el docente o soporte" },
          { value: "photo", label: "Enviar una fotografía donde se vea tu sesión abierta" },
          { value: "login-for-him", label: "Iniciar su tarea desde tu cuenta" }
        ],
        correctAnswers: ["refuse", "teacher"],
        hints: [
          "Ayudar no significa prestar identidad ni acceso.",
          "Combina una negativa clara con una alternativa oficial de recuperación."
        ],
        explanation: "Las contraseñas no se comparten; la recuperación debe realizarse mediante un canal autorizado."
      },
      {
        id: "suspicious-link",
        type: "single-choice",
        kicker: "Enlace sospechoso",
        scene: {
          type: "message",
          label: "Correo que imita un aviso escolar",
          avatar: "C",
          sender: "Classrooom Soporte",
          meta: "Remitente: soporte@classrooom-premios.info",
          text: "Tu cuenta será cerrada hoy. Confirma tu contraseña en los próximos 10 minutos.",
          link: "classrooom-premios.info/verificar"
        },
        prompt: "¿Cuál es la respuesta más segura y completa?",
        options: [
          { value: "open", label: "Abrir el enlace para comprobar si es verdadero" },
          { value: "reply", label: "Responder preguntando si realmente es soporte" },
          { value: "official", label: "No abrir; entrar por la dirección oficial y avisar al docente" },
          { value: "forward", label: "Reenviarlo al grupo para preguntar qué opinan" }
        ],
        correctAnswer: "official",
        hints: [
          "La urgencia, el dominio extraño y la solicitud de contraseña son señales de alerta.",
          "Verifica desde un canal que tú mismo abras, no desde el enlace recibido."
        ],
        explanation: "La verificación independiente evita que un enlace falso capture credenciales."
      },
      {
        id: "offensive-message",
        type: "multiple-choice",
        kicker: "Convivencia digital",
        scene: {
          type: "message",
          label: "Mensaje ofensivo dentro de un grupo",
          avatar: "G",
          sender: "Grupo 1°A",
          meta: "28 participantes",
          text: "Publicaron un meme humillante sobre una compañera y varias personas comienzan a reenviarlo."
        },
        prompt: "Selecciona las tres acciones que reducen el daño y conservan evidencia útil.",
        options: [
          { value: "evidence", label: "Guardar evidencia sin seguir difundiéndola" },
          { value: "report", label: "Reportar el contenido a un adulto responsable o a la plataforma" },
          { value: "support", label: "Ofrecer apoyo respetuoso a la persona afectada" },
          { value: "reply-insult", label: "Responder con otro insulto para defenderla" },
          { value: "forward", label: "Reenviarlo solo a amistades de confianza" }
        ],
        correctAnswers: ["evidence", "report", "support"],
        hints: [
          "No multipliques el contenido ni respondas con otra agresión.",
          "Conserva evidencia, activa ayuda y acompaña a la persona afectada."
        ],
        explanation: "Documentar, reportar y apoyar atiende el problema sin aumentar la exposición."
      },
      {
        id: "photo-consent",
        type: "single-choice",
        kicker: "Privacidad de otras personas",
        scene: {
          type: "mission",
          label: "Situación con una fotografía escolar",
          icon: "▧",
          eyebrow: "Antes de publicar",
          title: "La foto no es solamente tuya",
          text: "Tomaste una fotografía del equipo trabajando. Se distinguen claramente tres compañeros."
        },
        prompt: "¿Qué debes hacer antes de publicarla en una red o sitio?",
        options: [
          { value: "post", label: "Publicarla porque se tomó dentro de la escuela" },
          { value: "consent", label: "Pedir autorización a las personas y seguir las reglas escolares" },
          { value: "tag", label: "Publicarla y etiquetarlos para que puedan borrarla" },
          { value: "crop-later", label: "Publicarla y recortarla solamente si alguien protesta" }
        ],
        correctAnswer: "consent",
        hints: [
          "Aparecer en una fotografía no equivale a autorizar su publicación.",
          "El permiso debe existir antes, además de respetar las reglas de la escuela."
        ],
        explanation: "La privacidad y el consentimiento se consideran antes de compartir, no después del daño."
      },
      {
        id: "unknown-download",
        type: "multiple-choice",
        kicker: "Descarga e información personal",
        scene: {
          type: "message",
          label: "Página de descarga desconocida",
          avatar: "↓",
          sender: "Plantillas GRATIS",
          meta: "Sitio no conocido",
          text: "Para descargar tu plantilla instala Actualizador.exe y escribe nombre completo, teléfono y escuela.",
          link: "plantillas-gratis.click/descarga"
        },
        prompt: "Selecciona las tres decisiones más seguras.",
        options: [
          { value: "avoid-data", label: "No proporcionar esos datos personales" },
          { value: "avoid-file", label: "No ejecutar el archivo desconocido" },
          { value: "trusted-source", label: "Buscar el recurso en una fuente conocida o pedir apoyo" },
          { value: "fake-data", label: "Escribir datos falsos y descargar de todos modos" },
          { value: "antivirus-only", label: "Descargar porque el antivirus resolverá cualquier riesgo" }
        ],
        correctAnswers: ["avoid-data", "avoid-file", "trusted-source"],
        hints: [
          "Los datos falsos no convierten un programa desconocido en seguro.",
          "Protege información, evita ejecutar y cambia a una fuente confiable."
        ],
        explanation: "La prevención combina privacidad, control de software y verificación de la fuente."
      }
    ]
  },
  {
    id: "hd1-detective-informacion",
    number: 5,
    title: "Detective de información",
    shortDescription: "Compara resultados y elige fuentes con mejores señales de confianza.",
    diagnoses: "Búsqueda y criterio inicial sobre fuentes",
    estimatedMinutes: 18,
    icon: "⌕",
    implemented: true,
    completionTitle: "¡Investigaste como detective!",
    completionMessage: "Comparaste autoría, fecha, dominio, evidencia y propósito antes de confiar en una fuente.",
    steps: [
      {
        id: "best-source",
        type: "single-choice",
        kicker: "Primera fuente",
        scene: {
          type: "search-results",
          label: "Cuatro resultados sobre la invención del mouse",
          query: "quién inventó el mouse de computadora",
          results: [
            { url: "museo-computacion.org/coleccion/mouse", title: "Douglas Engelbart y el primer mouse", snippet: "Historia del prototipo, documentos de 1964 y referencias del archivo del museo.", author: "Dra. L. Méndez, curadora", date: "Actualizado 2025" },
            { url: "tareas-rapidas.blog/mouse", title: "TODO sobre el mouse!!!", snippet: "La respuesta que necesitas en treinta segundos. Sin bibliografía.", author: "Sin autor", date: "Sin fecha" },
            { url: "compraya.example/mouse-gamer", title: "El mouse que cambiará tu vida", snippet: "Oferta limitada en periféricos. Envío gratuito.", author: "Contenido patrocinado", date: "Hoy" },
            { url: "videos.example/short-88", title: "No creerás quién creó el mouse", snippet: "Video breve sin fuentes enlazadas.", author: "TecnoFan88", date: "2026" }
          ]
        },
        prompt: "¿Cuál consultarías primero para iniciar una investigación escolar y por qué ofrece mejores señales?",
        options: [
          { value: "museum", label: "Resultado 1: institución, autora identificada y referencias" },
          { value: "blog", label: "Resultado 2: promete una respuesta muy rápida" },
          { value: "store", label: "Resultado 3: es reciente y aparece como oferta" },
          { value: "video", label: "Resultado 4: tiene un título llamativo y fecha nueva" }
        ],
        correctAnswer: "museum",
        hints: [
          "La popularidad o el orden de aparición no sustituyen autoría y evidencia.",
          "Busca una institución relacionada con el tema, una autora identificada y referencias consultables."
        ],
        explanation: "La fuente institucional ofrece contexto, autoría y documentos que pueden contrastarse."
      },
      {
        id: "reliability-signals",
        type: "multiple-choice",
        kicker: "Señales de confianza",
        scene: {
          type: "mission",
          label: "Ficha de evaluación de fuentes",
          icon: "⌕",
          eyebrow: "Antes de aceptar",
          title: "La apariencia no basta",
          text: "Una página puede verse profesional y aun así contener errores."
        },
        prompt: "Selecciona cuatro señales que realmente ayudan a evaluar una fuente.",
        options: [
          { value: "author", label: "Identifica autor u organización responsable" },
          { value: "date", label: "Muestra fecha de publicación o actualización" },
          { value: "evidence", label: "Incluye referencias o evidencia comprobable" },
          { value: "purpose", label: "Permite reconocer si informa, persuade o vende" },
          { value: "first", label: "Aparece en el primer lugar de resultados" },
          { value: "colors", label: "Utiliza muchos colores e imágenes" }
        ],
        correctAnswers: ["author", "date", "evidence", "purpose"],
        hints: [
          "El diseño y la posición pueden depender de publicidad o algoritmos.",
          "Revisa responsabilidad, vigencia, respaldo y propósito."
        ],
        explanation: "La confiabilidad se argumenta con señales verificables, no con apariencia o posición."
      },
      {
        id: "conflicting-sources",
        type: "single-choice",
        kicker: "Fuentes en desacuerdo",
        scene: {
          type: "mission",
          label: "Dos fuentes muestran fechas diferentes",
          icon: "≠",
          eyebrow: "Contradicción",
          title: "1964 o 1968",
          text: "Una fuente llama “invención” al primer prototipo de 1964; otra usa la demostración pública de 1968."
        },
        prompt: "¿Cuál es la mejor acción antes de escribir una fecha como respuesta definitiva?",
        options: [
          { value: "first", label: "Elegir 1964 porque apareció primero" },
          { value: "newer", label: "Elegir 1968 porque es el número mayor" },
          { value: "explain", label: "Consultar otra fuente sólida y explicar qué representa cada fecha" },
          { value: "average", label: "Usar 1966 como punto medio" }
        ],
        correctAnswer: "explain",
        hints: [
          "Las dos fechas podrían describir acontecimientos distintos.",
          "Contrasta y define si hablas del prototipo o de la demostración."
        ],
        explanation: "Resolver discrepancias exige comprender el contexto, no escoger una cifra arbitrariamente."
      },
      {
        id: "better-query",
        type: "single-choice",
        kicker: "Búsqueda precisa",
        scene: {
          type: "mission",
          label: "Objetivo de búsqueda específico",
          icon: "⌕",
          eyebrow: "Objetivo",
          title: "Encontrar evidencia histórica",
          text: "Necesitas una fuente institucional sobre el primer prototipo del mouse y su fecha."
        },
        prompt: "¿Qué consulta reduce mejor los resultados irrelevantes?",
        options: [
          { value: "computers", label: "computadoras" },
          { value: "mouse", label: "mouse" },
          { value: "exact", label: "primer prototipo mouse Douglas Engelbart 1964 museo" },
          { value: "best", label: "mejor mouse barato" }
        ],
        correctAnswer: "exact",
        hints: [
          "Incluye persona, objeto, periodo y tipo de fuente buscada.",
          "La consulta específica contiene Engelbart, prototipo, 1964 y museo."
        ],
        explanation: "Palabras clave precisas conectan la consulta con el propósito real de investigación."
      },
      {
        id: "record-source",
        type: "multiple-choice",
        kicker: "Guardar la fuente",
        scene: {
          type: "file-browser",
          label: "Carpeta de investigación con imagen y fuente",
          breadcrumb: ["Mi unidad", "Investigacion_mouse"],
          items: [
            { name: "mouse_prototipo.jpg", type: "image", meta: "Imagen guardada" },
            { name: "fuente.txt", type: "document", meta: "Todavía vacío" }
          ]
        },
        prompt: "¿Qué cuatro datos conviene registrar en fuente.txt para poder volver y reconocer la procedencia?",
        options: [
          { value: "title", label: "Título de la página o recurso" },
          { value: "author", label: "Autor u organización" },
          { value: "url", label: "Dirección web" },
          { value: "date", label: "Fecha de publicación o de consulta" },
          { value: "colors", label: "Colores principales del sitio" },
          { value: "position", label: "Número que ocupó en los resultados" }
        ],
        correctAnswers: ["title", "author", "url", "date"],
        hints: [
          "Registra datos que permitan identificar y recuperar la fuente.",
          "Título, responsable, URL y fecha son más útiles que apariencia o posición."
        ],
        explanation: "Documentar la procedencia permite verificar información y dar crédito a su fuente."
      }
    ]
  },
  {
    id: "hd1-reto-integrador",
    number: "★",
    title: "Reto integrador: Expedición digital",
    shortDescription: "Integra búsqueda, archivos, organización y entrega en una sola misión.",
    diagnoses: "Integración de habilidades, sin categoría adicional",
    estimatedMinutes: 20,
    icon: "★",
    implemented: true,
    isIntegrator: true,
    completionTitle: "¡Expedición digital superada!",
    completionMessage: "Completaste una misión que conectó búsqueda, fuentes, archivos, organización, seguridad y entrega.",
    steps: [
      {
        id: "integrator-source",
        type: "single-choice",
        kicker: "1 · Investigar",
        scene: {
          type: "search-results",
          label: "Resultados para investigar un dispositivo",
          query: "inventor del teclado de computadora historia fuente",
          results: [
            { url: "historia-tecnologia.edu/teclado", title: "Del teletipo al teclado moderno", snippet: "Artículo educativo con autor, cronología y bibliografía.", author: "Centro de Historia Tecnológica", date: "2025" },
            { url: "respuestas-ya.example", title: "El inventor secreto del teclado", snippet: "Texto anónimo sin fuentes.", author: "Sin autor", date: "Sin fecha" },
            { url: "tienda.example/teclados", title: "Top 10 teclados", snippet: "Comparativa comercial de productos actuales.", author: "Tienda", date: "2026" }
          ]
        },
        prompt: "El profesor pide una fuente histórica y verificable. ¿Cuál eliges primero?",
        options: [
          { value: "edu", label: "Resultado 1: centro educativo con cronología y bibliografía" },
          { value: "anonymous", label: "Resultado 2: respuesta directa pero anónima" },
          { value: "store", label: "Resultado 3: página reciente de productos" }
        ],
        correctAnswer: "edu",
        hints: ["El propósito es histórico, no comercial.", "Busca responsabilidad identificada y bibliografía."],
        explanation: "La fuente educativa responde al propósito y permite verificar su información."
      },
      {
        id: "integrator-save",
        type: "multiple-choice",
        kicker: "2 · Reunir evidencia",
        scene: {
          type: "mission",
          label: "Lista de materiales solicitados",
          icon: "＋",
          eyebrow: "Entrega mínima",
          title: "Una imagen y una fuente",
          text: "Debes poder demostrar de dónde obtuviste la información y reconocer cada archivo."
        },
        prompt: "Selecciona los tres elementos necesarios antes de organizar la carpeta.",
        options: [
          { value: "image", label: "Una imagen pertinente con nombre descriptivo" },
          { value: "source", label: "Un archivo con título, autor, URL y fecha" },
          { value: "notes", label: "Una nota breve con el dato investigado" },
          { value: "password", label: "Una copia de tu contraseña por si olvidas la cuenta" },
          { value: "installer", label: "Un programa descargado del primer anuncio" }
        ],
        correctAnswers: ["image", "source", "notes"],
        hints: ["Guarda evidencia útil, nunca credenciales ni programas dudosos.", "Necesitas imagen, procedencia y hallazgo."],
        explanation: "La evidencia útil es identificable, verificable y no expone la seguridad de la cuenta."
      },
      {
        id: "integrator-folder",
        type: "text-entry",
        kicker: "3 · Organizar",
        scene: {
          type: "file-browser",
          label: "Carpeta de proyectos antes de crear la entrega",
          breadcrumb: ["Mi unidad", "Proyectos", "Trimestre_1"],
          items: [
            { name: "1A_Energia_T1", type: "folder", meta: "Proyecto anterior" },
            { name: "Nueva carpeta", type: "folder", meta: "Debe renombrarse" }
          ]
        },
        prompt: "Nombra la carpeta para grupo 1A, tema Teclado, trimestre 1, siguiendo la convención aprendida.",
        inputLabel: "Nombre de la carpeta",
        placeholder: "Grupo_Tema_Trimestre",
        rule: "Grupo_Tema_Trimestre, sin espacios.",
        acceptedAnswers: ["1A_Teclado_T1"],
        hints: ["Reutiliza la estructura de la misión de archivos.", "Escribe 1A_Teclado_T1."],
        explanation: "La convención ubica grupo, tema y periodo en un nombre breve y consistente."
      },
      {
        id: "integrator-files",
        type: "classification",
        kicker: "4 · Distribuir",
        scene: {
          type: "file-browser",
          label: "Archivos reunidos para el reto",
          breadcrumb: ["Mi unidad", "Proyectos", "1A_Teclado_T1"],
          items: [
            { name: "teclado_historico.jpg", type: "image", meta: "Imagen" },
            { name: "fuente.txt", type: "document", meta: "Referencia" },
            { name: "hallazgo.docx", type: "document", meta: "Trabajo" },
            { name: "entrega_final.pdf", type: "pdf", meta: "Versión final" }
          ]
        },
        prompt: "Asigna cada archivo a la carpeta más adecuada.",
        items: [
          { id: "image", label: "teclado_historico.jpg", icon: "▧" },
          { id: "source", label: "fuente.txt", icon: "▤" },
          { id: "work", label: "hallazgo.docx", icon: "▤" },
          { id: "final", label: "entrega_final.pdf", icon: "▥" }
        ],
        categories: [
          { value: "images", label: "02_Imagenes" },
          { value: "sources", label: "01_Fuentes" },
          { value: "working", label: "03_Trabajo" },
          { value: "delivery", label: "04_Entrega" }
        ],
        correctCategories: { image: "images", source: "sources", work: "working", final: "delivery" },
        hints: ["Relaciona la función del archivo con el nombre de la carpeta.", "Imagen, fuente, trabajo editable y PDF final van en destinos distintos."],
        explanation: "La estructura separa recursos, procedencia, edición y producto final."
      },
      {
        id: "integrator-delivery",
        type: "sorting",
        kicker: "5 · Entregar con autocontrol",
        scene: {
          type: "mission",
          label: "Última etapa del reto integrador",
          icon: "✓",
          eyebrow: "Cierre de misión",
          title: "Que entregar no dependa de la suerte",
          text: "Ordena las acciones finales y deja protegida la cuenta."
        },
        prompt: "Organiza el cierre correcto de la misión.",
        items: [
          { id: "review", label: "Revisar contenido y nombre del archivo final" },
          { id: "attach", label: "Adjuntar entrega_final.pdf" },
          { id: "submit", label: "Pulsar Entregar" },
          { id: "verify", label: "Comprobar estado, archivo y hora" },
          { id: "logout", label: "Cerrar sesión en el equipo compartido" }
        ],
        initialOrder: ["submit", "review", "logout", "attach", "verify"],
        correctOrder: ["review", "attach", "submit", "verify", "logout"],
        hints: ["Revisa antes de adjuntar y protege la cuenta después de verificar.", "Revisar, adjuntar, entregar, comprobar y cerrar sesión."],
        explanation: "El autocontrol final comprueba la entrega y evita dejar acceso abierto."
      }
    ]
  }
];
