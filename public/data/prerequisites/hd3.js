/* Archivo generado. Edite content-source/hd3.js y ejecute npm run build:content. */
window.HD_DATA = window.HD_DATA || {};
window.HD_DATA.prerequisites = window.HD_DATA.prerequisites || {};
window.HD_DATA.prerequisites.hd3 = [
  {
    "id": "hd3-organiza-proyecto",
    "number": 1,
    "title": "Organiza un proyecto digital",
    "shortDescription": "Diseña carpetas, nombres y versiones para un proyecto con distintos recursos.",
    "diagnoses": "Organización avanzada de archivos y preparación de proyectos",
    "estimatedMinutes": 22,
    "icon": "⌑",
    "implemented": true,
    "completionTitle": "¡Proyecto estructurado!",
    "completionMessage": "Diseñaste una organización que puede crecer sin depender de la memoria de una sola persona.",
    "steps": [
      {
        "id": "clasifica-recursos",
        "type": "classification",
        "kicker": "Arquitectura",
        "scene": {
          "type": "file-browser",
          "label": "Recursos mezclados de un sitio",
          "breadcrumb": [
            "Mi unidad",
            "Web laboratorio",
            "Descargas"
          ],
          "items": [
            {
              "type": "image",
              "name": "portada-laboratorio.webp",
              "meta": "Imagen optimizada"
            },
            {
              "type": "document",
              "name": "reglas-v02.docx",
              "meta": "Texto fuente"
            },
            {
              "type": "audio",
              "name": "aviso-seguridad.mp3",
              "meta": "Audio"
            },
            {
              "type": "unknown",
              "name": "sitio-v04.zip",
              "meta": "Respaldo"
            }
          ]
        },
        "prompt": "Asigna cada recurso a una carpeta que describa su función dentro del proyecto.",
        "categories": [
          {
            "value": "imagenes",
            "label": "assets/imagenes"
          },
          {
            "value": "audio",
            "label": "assets/audio"
          },
          {
            "value": "contenido",
            "label": "contenido"
          },
          {
            "value": "respaldos",
            "label": "respaldos"
          }
        ],
        "items": [
          {
            "id": "portada",
            "label": "portada-laboratorio.webp",
            "icon": "▧"
          },
          {
            "id": "reglas",
            "label": "reglas-v02.docx",
            "icon": "▤"
          },
          {
            "id": "audio",
            "label": "aviso-seguridad.mp3",
            "icon": "♪"
          },
          {
            "id": "zip",
            "label": "sitio-v04.zip",
            "icon": "▥"
          }
        ],
        "hints": [
          "Clasifica por el papel que el archivo cumple en el producto.",
          "El archivo comprimido conserva una versión completa, no es un recurso visible del sitio."
        ]
      },
      {
        "id": "detecta-duplicados",
        "type": "multiple-choice",
        "kicker": "Versiones",
        "scene": {
          "type": "file-browser",
          "label": "Versiones del proyecto",
          "breadcrumb": [
            "Web laboratorio",
            "respaldos"
          ],
          "items": [
            {
              "type": "unknown",
              "name": "sitio_v03_2026-08-10.zip",
              "meta": "18 MB"
            },
            {
              "type": "unknown",
              "name": "sitio_v04_2026-08-14.zip",
              "meta": "19 MB"
            },
            {
              "type": "unknown",
              "name": "sitio_final.zip",
              "meta": "19 MB · misma fecha que v04"
            },
            {
              "type": "unknown",
              "name": "sitio_final_ahorasi.zip",
              "meta": "19 MB · misma fecha que v04"
            }
          ]
        },
        "prompt": "¿Qué dos archivos son candidatos prioritarios a duplicado porque no expresan una versión verificable?",
        "options": [
          {
            "value": "v03",
            "label": "sitio_v03_2026-08-10.zip"
          },
          {
            "value": "v04",
            "label": "sitio_v04_2026-08-14.zip"
          },
          {
            "value": "final",
            "label": "sitio_final.zip"
          },
          {
            "value": "ahorasi",
            "label": "sitio_final_ahorasi.zip"
          }
        ],
        "hints": [
          "Busca nombres subjetivos que no permitan ordenar versiones.",
          "v03 y v04 sí comunican una secuencia explícita."
        ]
      },
      {
        "id": "elige-arquitectura",
        "type": "single-choice",
        "kicker": "Escalabilidad",
        "scene": {
          "type": "mission",
          "label": "Proyecto que crecerá durante el trimestre",
          "icon": "⌘",
          "eyebrow": "Equipo de cuatro personas",
          "title": "El sitio tendrá textos, imágenes, audio y entregas",
          "text": "La estructura debe seguir clara cuando se añadan nuevas secciones."
        },
        "prompt": "¿Qué propuesta es más sostenible?",
        "options": [
          {
            "value": "structured",
            "label": "contenido/, assets/imagenes/, assets/audio/, trabajo/ y entrega/"
          },
          {
            "value": "people",
            "label": "Una carpeta por integrante con todos los tipos mezclados"
          },
          {
            "value": "months",
            "label": "Agosto/, Septiembre/ y Cosas_viejas/"
          },
          {
            "value": "flat",
            "label": "Todos los archivos en la raíz del proyecto"
          }
        ],
        "hints": [
          "Piensa dónde buscaría alguien que no creó el archivo.",
          "Las categorías estables deben sobrevivir al cambio de integrantes y fechas."
        ]
      },
      {
        "id": "nombra-recurso",
        "type": "text-entry",
        "kicker": "Nomenclatura",
        "scene": {
          "type": "file-browser",
          "label": "Imagen por renombrar",
          "breadcrumb": [
            "Web laboratorio",
            "assets",
            "imagenes"
          ],
          "items": [
            {
              "type": "image",
              "name": "IMG_9902.PNG",
              "meta": "Fotografía del área de impresión · versión 2"
            }
          ]
        },
        "prompt": "Renombra la imagen en minúsculas, sin espacios, con guiones y versión v02.",
        "placeholder": "nombre-descriptivo-v00.png",
        "rule": "Conserva la extensión .png.",
        "maxLength": 60,
        "hints": [
          "Describe el contenido, no el número asignado por la cámara.",
          "Una respuesta aceptada termina en area-impresion-v02.png."
        ]
      },
      {
        "id": "flujo-versiones",
        "type": "sorting",
        "kicker": "Control de cambios",
        "scene": {
          "type": "workflow",
          "label": "Cierre de una versión",
          "title": "Publicar sin perder el trabajo anterior",
          "items": [
            "Revisar",
            "Nombrar",
            "Respaldar",
            "Entregar",
            "Documentar"
          ]
        },
        "prompt": "Ordena el cierre de una versión antes de compartirla con el profesor.",
        "items": [
          {
            "id": "backup",
            "label": "Guardar un respaldo de la versión aprobada"
          },
          {
            "id": "review",
            "label": "Revisar que archivos y enlaces funcionen"
          },
          {
            "id": "document",
            "label": "Registrar qué cambió respecto a la versión anterior"
          },
          {
            "id": "name",
            "label": "Asignar número de versión y fecha"
          },
          {
            "id": "share",
            "label": "Compartir únicamente la carpeta de entrega"
          }
        ],
        "initialOrder": [
          "share",
          "backup",
          "review",
          "document",
          "name"
        ],
        "hints": [
          "La revisión ocurre antes de declarar una nueva versión.",
          "Compartir es la última acción, cuando la versión ya está identificada y respaldada."
        ]
      }
    ]
  },
  {
    "id": "hd3-piensa-programador",
    "number": 2,
    "title": "Piensa como programador",
    "shortDescription": "Descompón problemas y razona con decisiones, ciclos y resultados.",
    "diagnoses": "Algoritmos, descomposición, condiciones, ciclos y razonamiento",
    "estimatedMinutes": 24,
    "icon": "◇",
    "implemented": true,
    "completionTitle": "¡Problema descompuesto!",
    "completionMessage": "Convertiste una necesidad amplia en pasos, reglas y pruebas que otra persona podría ejecutar.",
    "steps": [
      {
        "id": "descompone-problema",
        "type": "sorting",
        "kicker": "Descomposición",
        "scene": {
          "type": "mission",
          "label": "Necesidad por convertir en algoritmo",
          "icon": "☷",
          "eyebrow": "Problema",
          "title": "Registrar la entrada al laboratorio",
          "text": "Solo pueden entrar alumnos con sesión asignada y equipo disponible."
        },
        "prompt": "Ordena las decisiones desde la solicitud hasta el registro final.",
        "items": [
          {
            "id": "assign",
            "label": "Asignar un equipo disponible"
          },
          {
            "id": "request",
            "label": "Recibir matrícula y horario"
          },
          {
            "id": "record",
            "label": "Registrar la entrada y el equipo asignado"
          },
          {
            "id": "verify",
            "label": "Verificar que la sesión corresponda"
          },
          {
            "id": "availability",
            "label": "Comprobar disponibilidad del equipo"
          }
        ],
        "initialOrder": [
          "assign",
          "record",
          "request",
          "availability",
          "verify"
        ],
        "hints": [
          "Primero necesitas los datos que permitirán verificar la solicitud.",
          "No registres la entrada hasta conocer y asignar el equipo."
        ]
      },
      {
        "id": "condicion-acceso",
        "type": "single-choice",
        "kicker": "Decisión",
        "scene": {
          "type": "pseudocode",
          "label": "Regla de acceso",
          "title": "Control del laboratorio",
          "lines": [
            "LEER sesionAsignada, equipoDisponible",
            "SI sesionAsignada Y equipoDisponible ENTONCES",
            "  ...",
            "SI NO: mostrar motivo"
          ]
        },
        "prompt": "¿Qué acción completa correctamente la rama verdadera?",
        "options": [
          {
            "value": "allow",
            "label": "Permitir entrada y asignar equipo"
          },
          {
            "value": "deny",
            "label": "Negar la entrada sin explicación"
          },
          {
            "value": "delete",
            "label": "Eliminar la matrícula"
          },
          {
            "value": "repeat",
            "label": "Volver a preguntar para siempre"
          }
        ],
        "hints": [
          "La rama verdadera ocurre cuando ambas condiciones se cumplen.",
          "La acción debe satisfacer el objetivo del control de acceso."
        ]
      },
      {
        "id": "ciclo-equipos",
        "type": "single-choice",
        "kicker": "Ciclo",
        "scene": {
          "type": "pseudocode",
          "label": "Revisión de diez equipos",
          "title": "Inventario rápido",
          "lines": [
            "equipo = 1",
            "MIENTRAS equipo <= 10:",
            "  revisar estado",
            "  registrar resultado",
            "  equipo = equipo + 1"
          ]
        },
        "prompt": "¿Cuántas veces se ejecuta el bloque revisar estado si el algoritmo funciona como está escrito?",
        "options": [
          {
            "value": "10",
            "label": "10 veces"
          },
          {
            "value": "9",
            "label": "9 veces"
          },
          {
            "value": "11",
            "label": "11 veces"
          },
          {
            "value": "infinite",
            "label": "Infinitas veces"
          }
        ],
        "hints": [
          "Enumera los valores desde 1 mientras sean menores o iguales que 10.",
          "El incremento impide que el ciclo sea infinito."
        ]
      },
      {
        "id": "traza-resultado",
        "type": "single-choice",
        "kicker": "Traza",
        "scene": {
          "type": "pseudocode",
          "label": "Algoritmo para contar equipos funcionales",
          "title": "Estado de tres equipos",
          "lines": [
            "funcionales = 0",
            "estados = [funciona, falla, funciona]",
            "POR CADA estado:",
            "  SI estado = funciona: funcionales = funcionales + 1",
            "MOSTRAR funcionales"
          ]
        },
        "prompt": "¿Qué valor mostrará el algoritmo y por qué?",
        "options": [
          {
            "value": "2",
            "label": "2, porque dos estados cumplen la condición"
          },
          {
            "value": "3",
            "label": "3, porque hay tres equipos"
          },
          {
            "value": "1",
            "label": "1, porque existe una falla"
          },
          {
            "value": "0",
            "label": "0, porque el contador nunca cambia"
          }
        ],
        "hints": [
          "Sigue el contador después de cada estado.",
          "Solo incrementa cuando el estado es funciona."
        ]
      },
      {
        "id": "depura-contador",
        "type": "single-choice",
        "kicker": "Depuración",
        "scene": {
          "type": "pseudocode",
          "label": "Ciclo defectuoso",
          "title": "Revisión que nunca termina",
          "flaggedLine": 3,
          "lines": [
            "equipo = 1",
            "MIENTRAS equipo <= 10:",
            "  revisar equipo",
            "  equipo = equipo",
            "MOSTRAR terminado"
          ]
        },
        "prompt": "¿Qué cambio evita el ciclo infinito?",
        "options": [
          {
            "value": "increment",
            "label": "Cambiar a equipo = equipo + 1"
          },
          {
            "value": "same",
            "label": "Repetir equipo = equipo"
          },
          {
            "value": "remove",
            "label": "Eliminar la condición"
          },
          {
            "value": "eleven",
            "label": "Cambiar el inicio a equipo = 11"
          }
        ],
        "hints": [
          "La condición depende de que equipo llegue a ser mayor que 10.",
          "Actualmente el valor se reemplaza por sí mismo y nunca progresa."
        ]
      }
    ]
  },
  {
    "id": "hd3-desarma-web",
    "number": 3,
    "title": "Desarma una página web",
    "shortDescription": "Reconoce la función de encabezado, navegación, contenido, acciones y pie.",
    "diagnoses": "Comprensión de interfaces y modelos mentales digitales",
    "estimatedMinutes": 20,
    "icon": "▣",
    "implemented": true,
    "completionTitle": "¡Interfaz desarmada!",
    "completionMessage": "Relacionaste las partes visibles de una página con la función que cumplen para el usuario.",
    "steps": [
      {
        "id": "funcion-navegacion",
        "type": "single-choice",
        "kicker": "Encabezado",
        "scene": {
          "type": "web-page",
          "label": "Página de biblioteca",
          "url": "biblioteca.secundaria.edu",
          "brand": "Biblioteca Escolar",
          "nav": [
            "Inicio",
            "Horarios",
            "Reglas",
            "Recomendaciones"
          ],
          "eyebrow": "Bienvenida",
          "heading": "Encuentra lo que necesitas",
          "text": "Consulta servicios y materiales disponibles.",
          "button": "Ver horarios",
          "footer": "Contacto · Accesibilidad"
        },
        "prompt": "¿Cuál es la función principal de Inicio, Horarios, Reglas y Recomendaciones?",
        "options": [
          {
            "value": "navigate",
            "label": "Permitir desplazarse entre secciones principales"
          },
          {
            "value": "decorate",
            "label": "Decorar el encabezado"
          },
          {
            "value": "download",
            "label": "Descargar todos los libros"
          },
          {
            "value": "footer",
            "label": "Reemplazar el pie de página"
          }
        ],
        "hints": [
          "Esos elementos representan destinos dentro del sitio.",
          "Su función responde a “¿a dónde puedo ir?”."
        ]
      },
      {
        "id": "jerarquia-titulo",
        "type": "single-choice",
        "kicker": "Contenido principal",
        "scene": {
          "type": "web-page",
          "label": "Página con título principal",
          "url": "biblioteca.secundaria.edu/horarios",
          "brand": "Biblioteca Escolar",
          "nav": [
            "Inicio",
            "Horarios",
            "Reglas"
          ],
          "eyebrow": "Servicio",
          "heading": "Horarios de atención",
          "text": "Lunes a viernes, 7:00 a 15:00.",
          "button": "Reservar visita",
          "footer": "Responsable: Coordinación académica"
        },
        "prompt": "¿Por qué “Horarios de atención” debe destacar más que el párrafo inferior?",
        "options": [
          {
            "value": "hierarchy",
            "label": "Porque identifica el tema principal y permite escanear la página"
          },
          {
            "value": "long",
            "label": "Porque siempre debe ser el texto más largo"
          },
          {
            "value": "button",
            "label": "Porque funciona como botón"
          },
          {
            "value": "footer",
            "label": "Porque pertenece al pie"
          }
        ],
        "hints": [
          "Piensa cómo una persona reconoce rápidamente dónde está.",
          "La jerarquía visual distingue títulos, contenido y acciones."
        ]
      },
      {
        "id": "comportamiento-boton",
        "type": "single-choice",
        "kicker": "Interacción",
        "scene": {
          "type": "web-page",
          "label": "Página con acción",
          "url": "biblioteca.secundaria.edu/visitas",
          "brand": "Biblioteca Escolar",
          "nav": [
            "Inicio",
            "Visitas"
          ],
          "eyebrow": "Agenda",
          "heading": "Visita guiada",
          "text": "Selecciona una fecha disponible.",
          "button": "Reservar visita",
          "footer": "La reserva requiere confirmación"
        },
        "prompt": "¿Qué debería ocurrir al activar “Reservar visita”?",
        "options": [
          {
            "value": "form",
            "label": "Abrir el formulario o proceso para elegir fecha y confirmar"
          },
          {
            "value": "nothing",
            "label": "Nada; los botones son decorativos"
          },
          {
            "value": "home",
            "label": "Regresar siempre al inicio sin explicación"
          },
          {
            "value": "delete",
            "label": "Eliminar la página actual"
          }
        ],
        "hints": [
          "La etiqueta del botón crea una expectativa concreta.",
          "El resultado debe continuar la tarea anunciada."
        ]
      },
      {
        "id": "funcion-pie",
        "type": "multiple-choice",
        "kicker": "Pie de página",
        "scene": {
          "type": "web-page",
          "label": "Pie de sitio escolar",
          "url": "biblioteca.secundaria.edu",
          "brand": "Biblioteca Escolar",
          "nav": [
            "Inicio",
            "Catálogo"
          ],
          "heading": "Nuevas recomendaciones",
          "text": "Explora las selecciones del mes.",
          "button": "Abrir catálogo",
          "footer": "Contacto · Aviso de privacidad · Accesibilidad"
        },
        "prompt": "¿Qué contenidos son apropiados para un pie persistente del sitio?",
        "options": [
          {
            "value": "contact",
            "label": "Datos de contacto"
          },
          {
            "value": "privacy",
            "label": "Aviso de privacidad"
          },
          {
            "value": "access",
            "label": "Información de accesibilidad"
          },
          {
            "value": "main",
            "label": "Todo el contenido principal repetido"
          },
          {
            "value": "password",
            "label": "Contraseñas de administración"
          }
        ],
        "hints": [
          "El pie reúne información secundaria útil y constante.",
          "No debe exponer secretos ni duplicar toda la página."
        ]
      },
      {
        "id": "clasifica-partes",
        "type": "classification",
        "kicker": "Modelo completo",
        "scene": {
          "type": "web-page",
          "label": "Página completa para analizar",
          "url": "biblioteca.secundaria.edu/reglas",
          "brand": "Biblioteca Escolar",
          "nav": [
            "Inicio",
            "Horarios",
            "Reglas"
          ],
          "eyebrow": "Convivencia",
          "heading": "Reglas de uso",
          "text": "Cuida los materiales, mantén silencio y devuelve a tiempo.",
          "button": "Descargar reglamento",
          "footer": "Contacto · Privacidad"
        },
        "prompt": "Clasifica cada elemento por la región funcional a la que pertenece.",
        "categories": [
          {
            "value": "header",
            "label": "Encabezado/navegación"
          },
          {
            "value": "main",
            "label": "Contenido principal"
          },
          {
            "value": "action",
            "label": "Acción"
          },
          {
            "value": "footer",
            "label": "Pie"
          }
        ],
        "items": [
          {
            "id": "brand",
            "label": "Biblioteca Escolar + menú",
            "icon": "☰"
          },
          {
            "id": "rules",
            "label": "Título y texto de reglas",
            "icon": "¶"
          },
          {
            "id": "download",
            "label": "Descargar reglamento",
            "icon": "↓"
          },
          {
            "id": "privacy",
            "label": "Contacto y privacidad",
            "icon": "○"
          }
        ],
        "hints": [
          "Clasifica por función, no por el tamaño que ocupa.",
          "Orientar, informar, actuar y cerrar son responsabilidades diferentes."
        ]
      }
    ]
  },
  {
    "id": "hd3-disena-antes",
    "number": 4,
    "title": "Diseña antes de construir",
    "shortDescription": "Planea jerarquía, navegación y accesibilidad mediante wireframes.",
    "diagnoses": "Planificación, UX intuitiva y diseño centrado en propósito",
    "estimatedMinutes": 24,
    "icon": "▤",
    "implemented": true,
    "completionTitle": "¡Boceto con propósito!",
    "completionMessage": "Tomaste decisiones de diseño a partir de necesidades del usuario antes de pensar en decoración o código.",
    "steps": [
      {
        "id": "prioriza-inicio",
        "type": "multiple-choice",
        "kicker": "Necesidades",
        "scene": {
          "type": "mission",
          "label": "Solicitud de la biblioteca",
          "icon": "⌂",
          "eyebrow": "Usuario principal",
          "title": "Un alumno entra para saber si puede visitar hoy",
          "text": "También necesita conocer reglas y encontrar recomendaciones."
        },
        "prompt": "¿Qué tres contenidos deben ser fáciles de localizar desde el inicio?",
        "options": [
          {
            "value": "hours",
            "label": "Horarios de atención"
          },
          {
            "value": "rules",
            "label": "Reglas de uso"
          },
          {
            "value": "recommend",
            "label": "Recomendaciones o catálogo"
          },
          {
            "value": "history",
            "label": "Historia completa del edificio"
          },
          {
            "value": "decor",
            "label": "Una animación sin función"
          }
        ],
        "hints": [
          "Prioriza las tareas mencionadas en la necesidad.",
          "La portada debe resolver preguntas frecuentes antes que añadir contenido ornamental."
        ]
      },
      {
        "id": "clasifica-secciones",
        "type": "classification",
        "kicker": "Arquitectura",
        "scene": {
          "type": "wireframe",
          "label": "Wireframe de biblioteca",
          "title": "Mapa inicial",
          "header": "Logo + Inicio · Horarios · Reglas · Recomienda",
          "blocks": [
            {
              "label": "Bienvenida + horario de hoy",
              "wide": true
            },
            {
              "label": "Reglas rápidas"
            },
            {
              "label": "Recomendaciones"
            },
            {
              "label": "Contacto",
              "wide": true
            }
          ],
          "footer": "Privacidad · Accesibilidad"
        },
        "prompt": "Ubica cada contenido en la sección más útil para quien navega.",
        "categories": [
          {
            "value": "inicio",
            "label": "Inicio"
          },
          {
            "value": "horarios",
            "label": "Horarios"
          },
          {
            "value": "reglas",
            "label": "Reglas"
          },
          {
            "value": "recomendaciones",
            "label": "Recomendaciones"
          }
        ],
        "items": [
          {
            "id": "today",
            "label": "¿Está abierta hoy?",
            "icon": "◷"
          },
          {
            "id": "calendar",
            "label": "Calendario semanal completo",
            "icon": "▦"
          },
          {
            "id": "conduct",
            "label": "Préstamo y convivencia",
            "icon": "✓"
          },
          {
            "id": "books",
            "label": "Libros sugeridos por grado",
            "icon": "▤"
          }
        ],
        "hints": [
          "La portada resume; las secciones específicas amplían.",
          "Agrupa cada contenido con la pregunta que responde."
        ]
      },
      {
        "id": "recorrido-reserva",
        "type": "sorting",
        "kicker": "Flujo de usuario",
        "scene": {
          "type": "wireframe",
          "label": "Pantallas de una reserva",
          "title": "Recorrido",
          "header": "Biblioteca",
          "blocks": [
            {
              "label": "Horarios"
            },
            {
              "label": "Fecha"
            },
            {
              "label": "Confirmación"
            }
          ],
          "footer": "Ayuda"
        },
        "prompt": "Ordena el recorrido para reservar una visita sin saltar información necesaria.",
        "items": [
          {
            "id": "confirm",
            "label": "Confirmar y mostrar comprobante"
          },
          {
            "id": "open",
            "label": "Abrir Horarios y visitas"
          },
          {
            "id": "date",
            "label": "Elegir una fecha disponible"
          },
          {
            "id": "review",
            "label": "Revisar fecha, grupo y responsable"
          }
        ],
        "initialOrder": [
          "confirm",
          "date",
          "open",
          "review"
        ],
        "hints": [
          "La persona debe entrar a la sección antes de elegir.",
          "Revisar datos precede a la confirmación definitiva."
        ]
      },
      {
        "id": "accesibilidad",
        "type": "multiple-choice",
        "kicker": "Diseño inclusivo",
        "scene": {
          "type": "wireframe",
          "label": "Wireframe en computadora y celular",
          "title": "Misma información, distinto espacio",
          "header": "Menú claro",
          "blocks": [
            {
              "label": "Título descriptivo",
              "wide": true
            },
            {
              "label": "Texto legible"
            },
            {
              "label": "Botón grande"
            },
            {
              "label": "Imagen con descripción",
              "wide": true
            }
          ],
          "footer": "Ayuda y contacto"
        },
        "prompt": "¿Qué decisiones facilitan utilizar el sitio en distintos dispositivos y capacidades?",
        "options": [
          {
            "value": "contrast",
            "label": "Contraste suficiente y texto legible"
          },
          {
            "value": "labels",
            "label": "Botones con etiquetas que expliquen la acción"
          },
          {
            "value": "keyboard",
            "label": "Navegación posible con teclado"
          },
          {
            "value": "tiny",
            "label": "Texto pequeño para que quepa más"
          },
          {
            "value": "color",
            "label": "Usar solo color para comunicar errores"
          }
        ],
        "hints": [
          "La información no debe depender únicamente de ver un color o apuntar con precisión.",
          "Legibilidad, etiquetas y teclado benefician a más usuarios."
        ]
      },
      {
        "id": "itera-diseno",
        "type": "sorting",
        "kicker": "Iteración",
        "scene": {
          "type": "workflow",
          "label": "Proceso de diseño",
          "title": "Del problema al boceto mejorado",
          "items": [
            "Comprender",
            "Organizar",
            "Bocetar",
            "Probar",
            "Ajustar"
          ]
        },
        "prompt": "Ordena un proceso de diseño centrado en el usuario.",
        "items": [
          {
            "id": "test",
            "label": "Pedir a otra persona que intente una tarea"
          },
          {
            "id": "needs",
            "label": "Comprender usuario, propósito y necesidades"
          },
          {
            "id": "revise",
            "label": "Ajustar según los obstáculos observados"
          },
          {
            "id": "sketch",
            "label": "Crear un wireframe de baja fidelidad"
          },
          {
            "id": "structure",
            "label": "Priorizar contenido y navegación"
          }
        ],
        "initialOrder": [
          "sketch",
          "test",
          "needs",
          "revise",
          "structure"
        ],
        "hints": [
          "No dibujes antes de comprender a quién y para qué.",
          "La mejora ocurre después de observar una prueba real."
        ]
      }
    ]
  },
  {
    "id": "hd3-ia-dirigir",
    "number": 5,
    "title": "IA: de pedir a dirigir",
    "shortDescription": "Convierte peticiones vagas en instrucciones evaluables y revisa la respuesta.",
    "diagnoses": "Prompting, comunicación precisa y evaluación crítica",
    "estimatedMinutes": 24,
    "icon": "◎",
    "implemented": true,
    "completionTitle": "¡Ahora diriges el proceso!",
    "completionMessage": "Definiste propósito, usuario, contenido, restricciones y criterios para revisar una respuesta de IA.",
    "steps": [
      {
        "id": "detecta-faltantes",
        "type": "multiple-choice",
        "kicker": "Diagnóstico del prompt",
        "scene": {
          "type": "ai-response",
          "label": "Petición demasiado vaga",
          "prompt": "Hazme una página web bonita.",
          "response": "Claro. ¿Qué tipo de página necesitas?"
        },
        "prompt": "¿Qué información esencial falta para orientar el resultado?",
        "options": [
          {
            "value": "purpose",
            "label": "Propósito de la página"
          },
          {
            "value": "audience",
            "label": "Usuario o audiencia"
          },
          {
            "value": "content",
            "label": "Contenido y acciones necesarias"
          },
          {
            "value": "constraints",
            "label": "Restricciones y criterios"
          },
          {
            "value": "praise",
            "label": "Un elogio para la IA"
          }
        ],
        "hints": [
          "La IA necesita saber para quién, para qué, con qué contenido y bajo qué límites.",
          "La cortesía es valiosa, pero no sustituye requisitos."
        ]
      },
      {
        "id": "elige-prompt",
        "type": "single-choice",
        "kicker": "Especificación",
        "scene": {
          "type": "mission",
          "label": "Necesidad del laboratorio",
          "icon": "◎",
          "eyebrow": "Producto",
          "title": "Propuesta de estructura, todavía sin código",
          "text": "La audiencia son alumnos nuevos que usan celular y computadora."
        },
        "prompt": "¿Qué instrucción produciría el resultado más útil y evaluable?",
        "options": [
          {
            "value": "complete",
            "label": "Propón la estructura, secciones y navegación de una página para alumnos nuevos del laboratorio. Incluye horarios, reglas, ayuda y accesibilidad. No escribas código; entrega un esquema breve."
          },
          {
            "value": "pretty",
            "label": "Haz algo bonito y moderno"
          },
          {
            "value": "everything",
            "label": "Haz toda la página perfecta sin hacer preguntas"
          },
          {
            "value": "copy",
            "label": "Copia cualquier página escolar que encuentres"
          }
        ],
        "hints": [
          "Busca propósito, audiencia, contenido, formato y restricción.",
          "“Bonita” no permite evaluar si la respuesta resuelve la necesidad."
        ]
      },
      {
        "id": "criterios-salida",
        "type": "multiple-choice",
        "kicker": "Criterios",
        "scene": {
          "type": "ai-response",
          "label": "Prompt en construcción",
          "prompt": "Diseña la estructura del sitio del laboratorio para alumnos nuevos.",
          "response": "Puedo proponer secciones y navegación. Indica cómo evaluarás mi propuesta."
        },
        "prompt": "¿Qué criterios concretos conviene añadir?",
        "options": [
          {
            "value": "find",
            "label": "Que horarios y reglas se encuentren en dos pasos o menos"
          },
          {
            "value": "mobile",
            "label": "Que funcione conceptualmente en celular y computadora"
          },
          {
            "value": "privacy",
            "label": "Que no solicite datos personales innecesarios"
          },
          {
            "value": "blue",
            "label": "Que absolutamente todo sea azul"
          },
          {
            "value": "long",
            "label": "Que cada párrafo tenga cien palabras"
          }
        ],
        "hints": [
          "Un criterio útil puede comprobarse y se relaciona con el usuario.",
          "Preferencias rígidas de color o longitud no garantizan utilidad."
        ]
      },
      {
        "id": "critica-respuesta",
        "type": "multiple-choice",
        "kicker": "Evaluación",
        "scene": {
          "type": "ai-response",
          "label": "Respuesta que debe revisarse",
          "prompt": "Diseña el inicio del sitio del laboratorio.",
          "response": "La portada tendrá un video automático con sonido, pedirá nombre completo y teléfono antes de mostrar horarios, y ocultará las reglas dentro de un menú llamado Más.",
          "sourceNote": "Objetivo: orientar rápidamente a una alumna nueva."
        },
        "prompt": "¿Qué tres decisiones contradicen el objetivo o añaden riesgo?",
        "options": [
          {
            "value": "autoplay",
            "label": "Video automático con sonido"
          },
          {
            "value": "personal",
            "label": "Pedir datos personales antes de informar"
          },
          {
            "value": "hidden",
            "label": "Ocultar reglas bajo una etiqueta ambigua"
          },
          {
            "value": "hours",
            "label": "Incluir horarios"
          },
          {
            "value": "home",
            "label": "Tener una portada"
          }
        ],
        "hints": [
          "Evalúa interrupción, privacidad y facilidad para encontrar información.",
          "No todo elemento técnicamente posible ayuda al usuario."
        ]
      },
      {
        "id": "flujo-direccion",
        "type": "sorting",
        "kicker": "Proceso humano-IA",
        "scene": {
          "type": "workflow",
          "label": "Dirección responsable",
          "title": "La persona mantiene el control",
          "items": [
            "Definir",
            "Especificar",
            "Generar",
            "Evaluar",
            "Iterar"
          ]
        },
        "prompt": "Ordena el proceso para colaborar con IA sin delegarle la decisión final.",
        "items": [
          {
            "id": "evaluate",
            "label": "Comparar la respuesta con los criterios"
          },
          {
            "id": "define",
            "label": "Definir problema, usuario y propósito"
          },
          {
            "id": "iterate",
            "label": "Pedir ajustes concretos y volver a revisar"
          },
          {
            "id": "generate",
            "label": "Solicitar una primera propuesta"
          },
          {
            "id": "criteria",
            "label": "Especificar contenido, límites y criterios"
          }
        ],
        "initialOrder": [
          "generate",
          "define",
          "iterate",
          "criteria",
          "evaluate"
        ],
        "hints": [
          "La primera propuesta llega después de definir el problema y los criterios.",
          "Iterar solo tiene sentido después de evaluar qué debe cambiar."
        ]
      }
    ]
  },
  {
    "id": "hd3-reto-integrador",
    "number": "★",
    "title": "Reto integrador: Laboratorio para quien llega",
    "shortDescription": "Planea sin programar una página que oriente a una alumna nueva.",
    "diagnoses": "Integración de habilidades, sin categoría adicional",
    "estimatedMinutes": 26,
    "icon": "★",
    "implemented": true,
    "isIntegrator": true,
    "completionTitle": "¡Experiencia digital diseñada!",
    "completionMessage": "Integraste contenido, navegación, interacción, accesibilidad y revisión crítica en una propuesta coherente.",
    "steps": [
      {
        "id": "selecciona-informacion",
        "type": "multiple-choice",
        "kicker": "Necesidades reales",
        "scene": {
          "type": "mission",
          "label": "Nueva alumna en el laboratorio",
          "icon": "★",
          "eyebrow": "Primera visita",
          "title": "Necesita orientarse sin pedir ayuda para cada paso",
          "text": "Usará el sitio desde su teléfono antes de entrar."
        },
        "prompt": "¿Qué información debe priorizar la página?",
        "options": [
          {
            "value": "hours",
            "label": "Horarios y ubicación"
          },
          {
            "value": "access",
            "label": "Cómo ingresar y solicitar equipo"
          },
          {
            "value": "rules",
            "label": "Reglas y seguridad"
          },
          {
            "value": "help",
            "label": "Dónde pedir ayuda"
          },
          {
            "value": "awards",
            "label": "Lista completa de premios de la escuela"
          },
          {
            "value": "staff-private",
            "label": "Teléfonos personales del personal"
          }
        ],
        "hints": [
          "Prioriza lo necesario antes, durante y si algo sale mal.",
          "Evita contenido irrelevante o datos personales de terceros."
        ]
      },
      {
        "id": "arquitectura-laboratorio",
        "type": "classification",
        "kicker": "Arquitectura",
        "scene": {
          "type": "wireframe",
          "label": "Mapa del sitio del laboratorio",
          "title": "Secciones principales",
          "header": "Inicio · Antes de ir · En el laboratorio · Ayuda",
          "blocks": [
            {
              "label": "Estado y horario de hoy",
              "wide": true
            },
            {
              "label": "Preparación"
            },
            {
              "label": "Uso seguro"
            },
            {
              "label": "Soporte",
              "wide": true
            }
          ],
          "footer": "Privacidad · Accesibilidad"
        },
        "prompt": "Coloca cada contenido donde una alumna esperaría encontrarlo.",
        "categories": [
          {
            "value": "home",
            "label": "Inicio"
          },
          {
            "value": "before",
            "label": "Antes de ir"
          },
          {
            "value": "inside",
            "label": "En el laboratorio"
          },
          {
            "value": "help",
            "label": "Ayuda"
          }
        ],
        "items": [
          {
            "id": "today",
            "label": "Abierto hoy y ubicación",
            "icon": "⌂"
          },
          {
            "id": "account",
            "label": "Cuenta y materiales necesarios",
            "icon": "✓"
          },
          {
            "id": "equipment",
            "label": "Uso seguro y cierre de sesión",
            "icon": "⌨"
          },
          {
            "id": "problem",
            "label": "Reportar problema técnico",
            "icon": "?"
          }
        ],
        "hints": [
          "Organiza según el momento del recorrido.",
          "Inicio resume; las demás secciones responden preguntas específicas."
        ]
      },
      {
        "id": "flujo-primer-ingreso",
        "type": "sorting",
        "kicker": "Recorrido",
        "scene": {
          "type": "web-page",
          "label": "Propuesta del sitio del laboratorio",
          "url": "escuela.edu/laboratorio",
          "brand": "Laboratorio",
          "nav": [
            "Antes de ir",
            "Uso",
            "Ayuda"
          ],
          "eyebrow": "Primera visita",
          "heading": "Empieza aquí",
          "text": "Comprueba horario, prepara tu cuenta y revisa las reglas.",
          "button": "Ver pasos de ingreso",
          "footer": "Privacidad · Accesibilidad"
        },
        "prompt": "Ordena el recorrido que debería apoyar la página antes de usar un equipo compartido.",
        "items": [
          {
            "id": "close",
            "label": "Cerrar sesión al terminar"
          },
          {
            "id": "check",
            "label": "Comprobar horario y requisitos"
          },
          {
            "id": "rules",
            "label": "Revisar reglas de seguridad y privacidad"
          },
          {
            "id": "login",
            "label": "Iniciar sesión en el equipo asignado"
          },
          {
            "id": "request",
            "label": "Solicitar o localizar el equipo"
          }
        ],
        "initialOrder": [
          "login",
          "close",
          "check",
          "request",
          "rules"
        ],
        "hints": [
          "La preparación y las reglas ocurren antes de solicitar el equipo.",
          "Cerrar sesión protege la cuenta y sucede al final."
        ]
      },
      {
        "id": "elementos-interactivos",
        "type": "multiple-choice",
        "kicker": "Interacción útil",
        "scene": {
          "type": "wireframe",
          "label": "Wireframe con posibles interacciones",
          "title": "Ayuda en contexto",
          "header": "Laboratorio",
          "blocks": [
            {
              "label": "Ver estado del laboratorio",
              "wide": true
            },
            {
              "label": "Lista de pasos"
            },
            {
              "label": "Reportar problema"
            },
            {
              "label": "Preguntas frecuentes",
              "wide": true
            }
          ],
          "footer": "Contacto institucional"
        },
        "prompt": "¿Qué elementos interactivos ayudan a cumplir tareas concretas sin recopilar datos innecesarios?",
        "options": [
          {
            "value": "status",
            "label": "Botón para consultar estado y horario"
          },
          {
            "value": "checklist",
            "label": "Lista marcable de preparación"
          },
          {
            "value": "report",
            "label": "Formulario de falla con número de equipo, sin datos sensibles innecesarios"
          },
          {
            "value": "sound",
            "label": "Música automática al abrir"
          },
          {
            "value": "phone",
            "label": "Solicitar teléfono personal para poder leer las reglas"
          }
        ],
        "hints": [
          "Cada interacción debe resolver una tarea descrita.",
          "Evita interrupciones y requisitos de datos que no son necesarios."
        ]
      },
      {
        "id": "audita-propuesta",
        "type": "multiple-choice",
        "kicker": "Evaluación final",
        "scene": {
          "type": "ai-response",
          "label": "Propuesta final generada por IA",
          "prompt": "Diseña la página del laboratorio para una alumna nueva.",
          "response": "Usa un menú claro con Inicio, Antes de ir, Uso seguro y Ayuda. Muestra el horario actual, ofrece pasos numerados y un reporte de fallas. Incluye contraste legible y navegación por teclado.",
          "sourceNote": "La propuesta no es código; debe revisarse contra los requisitos."
        },
        "prompt": "¿Qué señales indican que la propuesta sí responde al reto?",
        "options": [
          {
            "value": "audience",
            "label": "Orienta explícitamente a quien llega por primera vez"
          },
          {
            "value": "structure",
            "label": "Organiza contenido con navegación predecible"
          },
          {
            "value": "actions",
            "label": "Incluye tareas e interacciones útiles"
          },
          {
            "value": "accessibility",
            "label": "Considera legibilidad y teclado"
          },
          {
            "value": "code",
            "label": "Afirma que ya programó HTML aunque no lo muestra"
          },
          {
            "value": "decoration",
            "label": "Solo describe colores de moda"
          }
        ],
        "hints": [
          "Compara la respuesta con usuario, propósito, contenido y facilidad de uso.",
          "El reto no exige código ni una tendencia visual."
        ]
      }
    ]
  }
];
