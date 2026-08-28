/* Generado automáticamente; no publicar como archivo estático. */
export const CONTENT_VERSION = "2026.08.28-pilot.1";
export const ACTIVITY_KEY = {
  "hd1": [
    {
      "id": "hd1-conozco-mi-equipo",
      "sequence": 0,
      "isIntegrator": false,
      "steps": [
        {
          "id": "monitor",
          "sequence": 0,
          "type": "single-choice",
          "optionValues": [
            "keyboard",
            "monitor",
            "mouse"
          ],
          "competencyId": "Hardware y relación dispositivo-función",
          "difficulty": "diagnostic",
          "correctAnswer": "monitor",
          "explanation": "El monitor muestra la información visual de la computadora."
        },
        {
          "id": "keyboard",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "speaker",
            "keyboard",
            "monitor"
          ],
          "competencyId": "Hardware y relación dispositivo-función",
          "difficulty": "diagnostic",
          "correctAnswer": "keyboard",
          "explanation": "El teclado permite introducir letras, números y comandos."
        },
        {
          "id": "mouse",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "mouse",
            "usb-drive",
            "speaker"
          ],
          "competencyId": "Hardware y relación dispositivo-función",
          "difficulty": "diagnostic",
          "correctAnswer": "mouse",
          "explanation": "El mouse controla el puntero y permite seleccionar elementos."
        },
        {
          "id": "computer",
          "sequence": 3,
          "type": "single-choice",
          "optionValues": [
            "monitor",
            "computer",
            "keyboard"
          ],
          "competencyId": "Hardware y relación dispositivo-función",
          "difficulty": "diagnostic",
          "correctAnswer": "computer",
          "explanation": "El gabinete contiene componentes esenciales que procesan y almacenan información."
        },
        {
          "id": "audio",
          "sequence": 4,
          "type": "single-choice",
          "optionValues": [
            "speakers",
            "mouse",
            "usb-port"
          ],
          "competencyId": "Hardware y relación dispositivo-función",
          "difficulty": "diagnostic",
          "correctAnswer": "speakers",
          "explanation": "Las bocinas y los audífonos son periféricos de salida de audio."
        },
        {
          "id": "usb",
          "sequence": 5,
          "type": "single-choice",
          "optionValues": [
            "screen",
            "usb-port",
            "speaker"
          ],
          "competencyId": "Hardware y relación dispositivo-función",
          "difficulty": "diagnostic",
          "correctAnswer": "usb-port",
          "explanation": "La memoria se conecta en un puerto USB para transferir o guardar archivos."
        }
      ]
    },
    {
      "id": "hd1-encuentra-el-archivo",
      "sequence": 1,
      "isIntegrator": false,
      "steps": [
        {
          "id": "localizar-version",
          "sequence": 0,
          "type": "single-choice",
          "optionValues": [
            "v2",
            "v3",
            "copy",
            "slides"
          ],
          "competencyId": "Gestión de archivos y organización digital",
          "difficulty": "diagnostic",
          "correctAnswer": "v3",
          "explanation": "El nombre, la extensión y la fecha permiten distinguir la versión correcta sin abrir todos los archivos."
        },
        {
          "id": "clasificar-tipos",
          "sequence": 1,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Gestión de archivos y organización digital",
          "difficulty": "diagnostic",
          "correctCategories": {
            "report": "document",
            "photo": "image",
            "audio": "audio",
            "slides": "presentation"
          },
          "explanation": "Reconocer extensiones ayuda a encontrar la herramienta adecuada y evita abrir archivos peligrosos o incorrectos."
        },
        {
          "id": "crear-carpeta",
          "sequence": 2,
          "type": "text-entry",
          "optionValues": [],
          "competencyId": "Gestión de archivos y organización digital",
          "difficulty": "diagnostic",
          "acceptedAnswers": [
            "1A_Energia_T1",
            "1A_Energía_T1"
          ],
          "explanation": "Una nomenclatura constante permite reconocer el contenido sin abrir la carpeta."
        },
        {
          "id": "renombrar-archivo",
          "sequence": 3,
          "type": "text-entry",
          "optionValues": [],
          "competencyId": "Gestión de archivos y organización digital",
          "difficulty": "diagnostic",
          "acceptedAnswers": [
            "Investigacion_energia_Equipo_Azul.docx",
            "Investigación_energía_Equipo_Azul.docx"
          ],
          "explanation": "Renombrar describe el contenido; conservar .docx mantiene identificable su formato."
        },
        {
          "id": "elegir-destino",
          "sequence": 4,
          "type": "single-choice",
          "optionValues": [
            "sources",
            "images",
            "work",
            "delivery"
          ],
          "competencyId": "Gestión de archivos y organización digital",
          "difficulty": "diagnostic",
          "correctAnswer": "work",
          "explanation": "Separar fuentes, recursos, trabajo en proceso y entregas reduce errores y versiones confundidas."
        }
      ]
    },
    {
      "id": "hd1-primer-dia-digital",
      "sequence": 2,
      "isIntegrator": false,
      "steps": [
        {
          "id": "ordenar-jornada",
          "sequence": 0,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Autonomía y seguimiento de instrucciones",
          "difficulty": "diagnostic",
          "correctOrder": [
            "power",
            "login",
            "classroom",
            "locate",
            "work",
            "submit",
            "logout"
          ],
          "explanation": "La secuencia evita pérdidas, entregas incompletas y exposición de la cuenta en equipos compartidos."
        },
        {
          "id": "detectar-errores",
          "sequence": 1,
          "type": "multiple-choice",
          "optionValues": [
            "download",
            "no-submit",
            "document",
            "open-session"
          ],
          "competencyId": "Autonomía y seguimiento de instrucciones",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "no-submit",
            "open-session"
          ],
          "explanation": "Entregar requiere confirmación explícita; cerrar sesión protege archivos, identidad y mensajes."
        },
        {
          "id": "evidencias-entrega",
          "sequence": 2,
          "type": "multiple-choice",
          "optionValues": [
            "attached",
            "submitted",
            "timestamp",
            "closed",
            "downloaded"
          ],
          "competencyId": "Autonomía y seguimiento de instrucciones",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "attached",
            "submitted",
            "timestamp"
          ],
          "explanation": "El autocontrol combina contenido, estado y momento; cerrar una pestaña no prueba una entrega."
        },
        {
          "id": "recuperar-conexion",
          "sequence": 3,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Autonomía y seguimiento de instrucciones",
          "difficulty": "diagnostic",
          "correctOrder": [
            "save",
            "reconnect",
            "reopen",
            "attach",
            "confirm"
          ],
          "explanation": "Guardar primero reduce el riesgo; verificar al final evita entregar una versión equivocada."
        }
      ]
    },
    {
      "id": "hd1-internet-seguro",
      "sequence": 3,
      "isIntegrator": false,
      "steps": [
        {
          "id": "password-peer",
          "sequence": 0,
          "type": "multiple-choice",
          "optionValues": [
            "share-temporary",
            "refuse",
            "teacher",
            "photo",
            "login-for-him"
          ],
          "competencyId": "Seguridad, privacidad y ciudadanía digital",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "refuse",
            "teacher"
          ],
          "explanation": "Las contraseñas no se comparten; la recuperación debe realizarse mediante un canal autorizado."
        },
        {
          "id": "suspicious-link",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "open",
            "reply",
            "official",
            "forward"
          ],
          "competencyId": "Seguridad, privacidad y ciudadanía digital",
          "difficulty": "diagnostic",
          "correctAnswer": "official",
          "explanation": "La verificación independiente evita que un enlace falso capture credenciales."
        },
        {
          "id": "offensive-message",
          "sequence": 2,
          "type": "multiple-choice",
          "optionValues": [
            "evidence",
            "report",
            "support",
            "reply-insult",
            "forward"
          ],
          "competencyId": "Seguridad, privacidad y ciudadanía digital",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "evidence",
            "report",
            "support"
          ],
          "explanation": "Documentar, reportar y apoyar atiende el problema sin aumentar la exposición."
        },
        {
          "id": "photo-consent",
          "sequence": 3,
          "type": "single-choice",
          "optionValues": [
            "post",
            "consent",
            "tag",
            "crop-later"
          ],
          "competencyId": "Seguridad, privacidad y ciudadanía digital",
          "difficulty": "diagnostic",
          "correctAnswer": "consent",
          "explanation": "La privacidad y el consentimiento se consideran antes de compartir, no después del daño."
        },
        {
          "id": "unknown-download",
          "sequence": 4,
          "type": "multiple-choice",
          "optionValues": [
            "avoid-data",
            "avoid-file",
            "trusted-source",
            "fake-data",
            "antivirus-only"
          ],
          "competencyId": "Seguridad, privacidad y ciudadanía digital",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "avoid-data",
            "avoid-file",
            "trusted-source"
          ],
          "explanation": "La prevención combina privacidad, control de software y verificación de la fuente."
        }
      ]
    },
    {
      "id": "hd1-detective-informacion",
      "sequence": 4,
      "isIntegrator": false,
      "steps": [
        {
          "id": "best-source",
          "sequence": 0,
          "type": "single-choice",
          "optionValues": [
            "museum",
            "blog",
            "store",
            "video"
          ],
          "competencyId": "Búsqueda y criterio inicial sobre fuentes",
          "difficulty": "diagnostic",
          "correctAnswer": "museum",
          "explanation": "La fuente institucional ofrece contexto, autoría y documentos que pueden contrastarse."
        },
        {
          "id": "reliability-signals",
          "sequence": 1,
          "type": "multiple-choice",
          "optionValues": [
            "author",
            "date",
            "evidence",
            "purpose",
            "first",
            "colors"
          ],
          "competencyId": "Búsqueda y criterio inicial sobre fuentes",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "author",
            "date",
            "evidence",
            "purpose"
          ],
          "explanation": "La confiabilidad se argumenta con señales verificables, no con apariencia o posición."
        },
        {
          "id": "conflicting-sources",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "first",
            "newer",
            "explain",
            "average"
          ],
          "competencyId": "Búsqueda y criterio inicial sobre fuentes",
          "difficulty": "diagnostic",
          "correctAnswer": "explain",
          "explanation": "Resolver discrepancias exige comprender el contexto, no escoger una cifra arbitrariamente."
        },
        {
          "id": "better-query",
          "sequence": 3,
          "type": "single-choice",
          "optionValues": [
            "computers",
            "mouse",
            "exact",
            "best"
          ],
          "competencyId": "Búsqueda y criterio inicial sobre fuentes",
          "difficulty": "diagnostic",
          "correctAnswer": "exact",
          "explanation": "Palabras clave precisas conectan la consulta con el propósito real de investigación."
        },
        {
          "id": "record-source",
          "sequence": 4,
          "type": "multiple-choice",
          "optionValues": [
            "title",
            "author",
            "url",
            "date",
            "colors",
            "position"
          ],
          "competencyId": "Búsqueda y criterio inicial sobre fuentes",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "title",
            "author",
            "url",
            "date"
          ],
          "explanation": "Documentar la procedencia permite verificar información y dar crédito a su fuente."
        }
      ]
    },
    {
      "id": "hd1-reto-integrador",
      "sequence": 5,
      "isIntegrator": true,
      "steps": [
        {
          "id": "integrator-source",
          "sequence": 0,
          "type": "single-choice",
          "optionValues": [
            "edu",
            "anonymous",
            "store"
          ],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctAnswer": "edu",
          "explanation": "La fuente educativa responde al propósito y permite verificar su información."
        },
        {
          "id": "integrator-save",
          "sequence": 1,
          "type": "multiple-choice",
          "optionValues": [
            "image",
            "source",
            "notes",
            "password",
            "installer"
          ],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "image",
            "source",
            "notes"
          ],
          "explanation": "La evidencia útil es identificable, verificable y no expone la seguridad de la cuenta."
        },
        {
          "id": "integrator-folder",
          "sequence": 2,
          "type": "text-entry",
          "optionValues": [],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "acceptedAnswers": [
            "1A_Teclado_T1"
          ],
          "explanation": "La convención ubica grupo, tema y periodo en un nombre breve y consistente."
        },
        {
          "id": "integrator-files",
          "sequence": 3,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctCategories": {
            "image": "images",
            "source": "sources",
            "work": "working",
            "final": "delivery"
          },
          "explanation": "La estructura separa recursos, procedencia, edición y producto final."
        },
        {
          "id": "integrator-delivery",
          "sequence": 4,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctOrder": [
            "review",
            "attach",
            "submit",
            "verify",
            "logout"
          ],
          "explanation": "El autocontrol final comprueba la entrega y evita dejar acceso abierto."
        }
      ]
    }
  ],
  "hd2": [
    {
      "id": "hd2-rescate-digital",
      "sequence": 0,
      "isIntegrator": false,
      "steps": [
        {
          "id": "detecta-riesgos",
          "sequence": 0,
          "type": "multiple-choice",
          "optionValues": [
            "documento1",
            "finalfinal2",
            "img",
            "v03"
          ],
          "competencyId": "Organización digital y criterio para estructurar información",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "documento1",
            "finalfinal2"
          ],
          "explanation": "Los nombres genéricos y las cadenas como “finalfinal” impiden reconocer propósito y versión sin abrir cada archivo."
        },
        {
          "id": "clasifica-archivos",
          "sequence": 1,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Organización digital y criterio para estructurar información",
          "difficulty": "diagnostic",
          "correctCategories": {
            "articulo": "fuentes",
            "panel": "recursos",
            "borrador": "trabajo",
            "exposicion": "entrega"
          },
          "explanation": "Una estructura funcional permite encontrar materiales incluso cuando el proyecto contiene diferentes tipos de archivo."
        },
        {
          "id": "elige-estructura",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "personas",
            "funciones",
            "fechas",
            "una"
          ],
          "competencyId": "Organización digital y criterio para estructurar información",
          "difficulty": "diagnostic",
          "correctAnswer": "funciones",
          "explanation": "Organizar por función crea una convención compartida, predecible y menos dependiente de personas o fechas relativas."
        },
        {
          "id": "renombra-version",
          "sequence": 3,
          "type": "text-entry",
          "optionValues": [],
          "competencyId": "Organización digital y criterio para estructurar información",
          "difficulty": "diagnostic",
          "acceptedAnswers": [
            "Energia_Equipo_Azul_v03.docx",
            "Informe_Energia_Equipo_Azul_v03.docx"
          ],
          "explanation": "Una nomenclatura estable comunica contenido, responsable colectivo y versión sin necesidad de abrir el documento."
        },
        {
          "id": "ordena-rescate",
          "sequence": 4,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Organización digital y criterio para estructurar información",
          "difficulty": "diagnostic",
          "correctOrder": [
            "inventario",
            "estructura",
            "clasificar",
            "renombrar",
            "comprobar"
          ],
          "explanation": "Inventariar primero y verificar al final reduce pérdidas; las reglas se acuerdan antes de aplicarlas."
        }
      ]
    },
    {
      "id": "hd2-robot-obediente",
      "sequence": 1,
      "isIntegrator": false,
      "steps": [
        {
          "id": "secuencia-recorrido",
          "sequence": 0,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Secuencias, algoritmos, patrones y pensamiento lógico",
          "difficulty": "diagnostic",
          "correctOrder": [
            "avanza3",
            "derecha",
            "avanza2",
            "detener"
          ],
          "explanation": "Un algoritmo ordena acciones inequívocas; alterar una sola posición puede cambiar completamente el resultado."
        },
        {
          "id": "condicion-obstaculo",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "avanzar",
            "rodear",
            "siempre",
            "ignorar"
          ],
          "competencyId": "Secuencias, algoritmos, patrones y pensamiento lógico",
          "difficulty": "diagnostic",
          "correctAnswer": "rodear",
          "explanation": "Una condición permite elegir una acción distinta cuando cambia el estado del entorno."
        },
        {
          "id": "repeticion-patron",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "loop",
            "once",
            "forever",
            "condition"
          ],
          "competencyId": "Secuencias, algoritmos, patrones y pensamiento lógico",
          "difficulty": "diagnostic",
          "correctAnswer": "loop",
          "explanation": "Los ciclos condensan patrones repetitivos y reducen instrucciones duplicadas sin cambiar el resultado."
        },
        {
          "id": "clasifica-logica",
          "sequence": 3,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Secuencias, algoritmos, patrones y pensamiento lógico",
          "difficulty": "diagnostic",
          "correctCategories": {
            "avanzar": "secuencia",
            "si": "condicion",
            "repetir": "ciclo",
            "dejar": "secuencia"
          },
          "explanation": "Reconocer la función de cada bloque permite leer y depurar algoritmos, aunque todavía no se use un lenguaje de programación."
        },
        {
          "id": "depura-algoritmo",
          "sequence": 4,
          "type": "single-choice",
          "optionValues": [
            "advance",
            "more-turns",
            "remove-goal",
            "faster"
          ],
          "competencyId": "Secuencias, algoritmos, patrones y pensamiento lógico",
          "difficulty": "diagnostic",
          "correctAnswer": "advance",
          "explanation": "Depurar exige localizar por qué el estado no cambia; agregar avance permite progresar hacia la salida."
        }
      ]
    },
    {
      "id": "hd2-herramienta-adecuada",
      "sequence": 2,
      "isIntegrator": false,
      "steps": [
        {
          "id": "recopilar-respuestas",
          "sequence": 0,
          "type": "single-choice",
          "optionValues": [
            "forms",
            "docs",
            "slides",
            "drive"
          ],
          "competencyId": "Selección consciente de herramientas digitales",
          "difficulty": "diagnostic",
          "correctAnswer": "forms",
          "explanation": "Forms recopila respuestas con una estructura uniforme y evita reunir treinta documentos separados."
        },
        {
          "id": "calcular-presupuesto",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "sheets",
            "slides",
            "forms",
            "drawing"
          ],
          "competencyId": "Selección consciente de herramientas digitales",
          "difficulty": "diagnostic",
          "correctAnswer": "sheets",
          "explanation": "Sheets permite calcular y comparar datos mediante fórmulas, algo que una presentación o formulario no hace directamente."
        },
        {
          "id": "informe-colaborativo",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "docs",
            "forms",
            "slides",
            "copies"
          ],
          "competencyId": "Selección consciente de herramientas digitales",
          "difficulty": "diagnostic",
          "correctAnswer": "docs",
          "explanation": "Docs combina escritura extensa, edición simultánea, comentarios e historial en un mismo archivo."
        },
        {
          "id": "presentar-resultados",
          "sequence": 3,
          "type": "single-choice",
          "optionValues": [
            "slides",
            "drive",
            "forms",
            "email"
          ],
          "competencyId": "Selección consciente de herramientas digitales",
          "difficulty": "diagnostic",
          "correctAnswer": "slides",
          "explanation": "Slides organiza una exposición visual; los cálculos pueden provenir de Sheets e insertarse como gráficas."
        },
        {
          "id": "ecosistema-herramientas",
          "sequence": 4,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Selección consciente de herramientas digitales",
          "difficulty": "diagnostic",
          "correctCategories": {
            "encuesta": "forms",
            "promedio": "sheets",
            "informe": "docs",
            "exponer": "slides"
          },
          "explanation": "Un flujo digital sólido combina herramientas especializadas en lugar de forzar todo dentro de una sola aplicación."
        }
      ]
    },
    {
      "id": "hd2-datos-que-hablan",
      "sequence": 3,
      "isIntegrator": false,
      "steps": [
        {
          "id": "lee-celda",
          "sequence": 0,
          "type": "single-choice",
          "optionValues": [
            "subtotal",
            "unit",
            "quantity",
            "total"
          ],
          "competencyId": "Alfabetización de datos y prerrequisitos para hojas de cálculo",
          "difficulty": "diagnostic",
          "correctAnswer": "subtotal",
          "explanation": "Una celda se interpreta combinando el concepto de su fila con el encabezado de su columna."
        },
        {
          "id": "calcula-total",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "348",
            "278",
            "313",
            "366"
          ],
          "competencyId": "Alfabetización de datos y prerrequisitos para hojas de cálculo",
          "difficulty": "diagnostic",
          "correctAnswer": "348",
          "explanation": "El total del presupuesto es $348; sumar subtotales evita mezclar cantidades con precios unitarios."
        },
        {
          "id": "calcula-promedio",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "87",
            "116",
            "86",
            "348"
          ],
          "competencyId": "Alfabetización de datos y prerrequisitos para hojas de cálculo",
          "difficulty": "diagnostic",
          "correctAnswer": "87",
          "explanation": "El promedio de los cuatro subtotales es $87; describe un valor central, no un gasto real adicional."
        },
        {
          "id": "identifica-maximo",
          "sequence": 3,
          "type": "single-choice",
          "optionValues": [
            "paint",
            "tape",
            "print",
            "card"
          ],
          "competencyId": "Alfabetización de datos y prerrequisitos para hojas de cálculo",
          "difficulty": "diagnostic",
          "correctAnswer": "paint",
          "explanation": "Pintura tiene el subtotal máximo de $126; una conclusión debe mencionar el indicador comparado."
        },
        {
          "id": "detecta-incoherencia",
          "sequence": 4,
          "type": "single-choice",
          "optionValues": [
            "80",
            "160",
            "5",
            "none"
          ],
          "competencyId": "Alfabetización de datos y prerrequisitos para hojas de cálculo",
          "difficulty": "diagnostic",
          "correctAnswer": "80",
          "explanation": "El subtotal correcto es $80; revisar coherencia evita que un error de captura distorsione todo el análisis."
        }
      ]
    },
    {
      "id": "hd2-ia-se-equivoco",
      "sequence": 4,
      "isIntegrator": false,
      "steps": [
        {
          "id": "detecta-afirmaciones",
          "sequence": 0,
          "type": "multiple-choice",
          "optionValues": [
            "anywhere",
            "pressure",
            "topic",
            "grammar"
          ],
          "competencyId": "Pensamiento crítico, IA, verificación y criterio informacional",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "anywhere",
            "pressure"
          ],
          "explanation": "El punto de ebullición depende de la presión; una redacción segura debe indicar condiciones y evitar absolutos sin evidencia."
        },
        {
          "id": "elige-verificacion",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "compare",
            "repeat",
            "first",
            "trust"
          ],
          "competencyId": "Pensamiento crítico, IA, verificación y criterio informacional",
          "difficulty": "diagnostic",
          "correctAnswer": "compare",
          "explanation": "La comprobación necesita fuentes externas pertinentes y contraste; repetir la consulta no crea evidencia independiente."
        },
        {
          "id": "evidencia-suficiente",
          "sequence": 2,
          "type": "multiple-choice",
          "optionValues": [
            "author",
            "title",
            "date",
            "emoji",
            "confidence"
          ],
          "competencyId": "Pensamiento crítico, IA, verificación y criterio informacional",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "author",
            "title",
            "date"
          ],
          "explanation": "Autor, documento localizable y fecha permiten revisar autoridad, contenido y vigencia."
        },
        {
          "id": "corrige-respuesta",
          "sequence": 3,
          "type": "single-choice",
          "optionValues": [
            "context",
            "longer",
            "ai",
            "exact"
          ],
          "competencyId": "Pensamiento crítico, IA, verificación y criterio informacional",
          "difficulty": "diagnostic",
          "correctAnswer": "context",
          "explanation": "Una respuesta responsable declara las condiciones bajo las cuales una afirmación es válida y reconoce sus límites."
        },
        {
          "id": "decide-uso",
          "sequence": 4,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Pensamiento crítico, IA, verificación y criterio informacional",
          "difficulty": "diagnostic",
          "correctOrder": [
            "goal",
            "ask",
            "claims",
            "verify",
            "final"
          ],
          "explanation": "La IA apoya la exploración, pero la persona conserva la responsabilidad de definir, comprobar y comunicar."
        }
      ]
    },
    {
      "id": "hd2-reto-integrador",
      "sequence": 5,
      "isIntegrator": true,
      "steps": [
        {
          "id": "organiza-tareas",
          "sequence": 0,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctCategories": {
            "vote": "forms",
            "budget": "sheets",
            "permission": "docs",
            "pitch": "slides"
          },
          "explanation": "La selección tecnológica se justifica por la operación central y el producto esperado."
        },
        {
          "id": "revisa-presupuesto",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "reduce60",
            "add60",
            "reduce40",
            "none"
          ],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctAnswer": "reduce60",
          "explanation": "Reducir $60 lleva el total exactamente a $1,200 sin eliminar una necesidad completa."
        },
        {
          "id": "estructura-drive",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "functional",
            "all",
            "people",
            "random"
          ],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctAnswer": "functional",
          "explanation": "Las carpetas funcionales y numeradas hacen visible el flujo del proyecto y reducen copias desconectadas."
        },
        {
          "id": "valida-propuesta-ia",
          "sequence": 3,
          "type": "multiple-choice",
          "optionValues": [
            "local",
            "date",
            "needs",
            "tone",
            "length"
          ],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "local",
            "date",
            "needs"
          ],
          "explanation": "Presupuesto, fecha y alcance deben validarse con información local antes de tomar decisiones reales."
        },
        {
          "id": "ordena-proyecto",
          "sequence": 4,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctOrder": [
            "define",
            "collect",
            "analyze",
            "organize",
            "present"
          ],
          "explanation": "El flujo integra definición, recolección, análisis, organización y comunicación en una cadena de dependencias."
        }
      ]
    }
  ],
  "hd3": [
    {
      "id": "hd3-organiza-proyecto",
      "sequence": 0,
      "isIntegrator": false,
      "steps": [
        {
          "id": "clasifica-recursos",
          "sequence": 0,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Organización avanzada de archivos y preparación de proyectos",
          "difficulty": "diagnostic",
          "correctCategories": {
            "portada": "imagenes",
            "reglas": "contenido",
            "audio": "audio",
            "zip": "respaldos"
          },
          "explanation": "Separar contenido, recursos y respaldos evita mezclar materiales editables con entregas o copias de seguridad."
        },
        {
          "id": "detecta-duplicados",
          "sequence": 1,
          "type": "multiple-choice",
          "optionValues": [
            "v03",
            "v04",
            "final",
            "ahorasi"
          ],
          "competencyId": "Organización avanzada de archivos y preparación de proyectos",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "final",
            "ahorasi"
          ],
          "explanation": "“Final” deja de ser útil cuando aparecen nuevas copias; una versión numerada y fechada se puede comparar y rastrear."
        },
        {
          "id": "elige-arquitectura",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "structured",
            "people",
            "months",
            "flat"
          ],
          "competencyId": "Organización avanzada de archivos y preparación de proyectos",
          "difficulty": "diagnostic",
          "correctAnswer": "structured",
          "explanation": "Una arquitectura por función y tipo de recurso permite localizar, reutilizar y entregar sin crear dependencias personales."
        },
        {
          "id": "nombra-recurso",
          "sequence": 3,
          "type": "text-entry",
          "optionValues": [],
          "competencyId": "Organización avanzada de archivos y preparación de proyectos",
          "difficulty": "diagnostic",
          "acceptedAnswers": [
            "area-impresion-v02.png",
            "laboratorio-area-impresion-v02.png"
          ],
          "explanation": "Los nombres descriptivos y consistentes mejoran búsqueda, colaboración y futura referencia desde una página web."
        },
        {
          "id": "flujo-versiones",
          "sequence": 4,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Organización avanzada de archivos y preparación de proyectos",
          "difficulty": "diagnostic",
          "correctOrder": [
            "review",
            "name",
            "document",
            "backup",
            "share"
          ],
          "explanation": "Un cierre reproducible revisa, identifica, documenta y respalda antes de distribuir."
        }
      ]
    },
    {
      "id": "hd3-piensa-programador",
      "sequence": 1,
      "isIntegrator": false,
      "steps": [
        {
          "id": "descompone-problema",
          "sequence": 0,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Algoritmos, descomposición, condiciones, ciclos y razonamiento",
          "difficulty": "diagnostic",
          "correctOrder": [
            "request",
            "verify",
            "availability",
            "assign",
            "record"
          ],
          "explanation": "Descomponer muestra dependencias: cada decisión recibe información producida por la anterior."
        },
        {
          "id": "condicion-acceso",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "allow",
            "deny",
            "delete",
            "repeat"
          ],
          "competencyId": "Algoritmos, descomposición, condiciones, ciclos y razonamiento",
          "difficulty": "diagnostic",
          "correctAnswer": "allow",
          "explanation": "Una condición compuesta con Y solo es verdadera cuando la sesión es válida y existe un equipo disponible."
        },
        {
          "id": "ciclo-equipos",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "10",
            "9",
            "11",
            "infinite"
          ],
          "competencyId": "Algoritmos, descomposición, condiciones, ciclos y razonamiento",
          "difficulty": "diagnostic",
          "correctAnswer": "10",
          "explanation": "El ciclo procesa los valores 1 a 10, por lo que revisa exactamente diez equipos."
        },
        {
          "id": "traza-resultado",
          "sequence": 3,
          "type": "single-choice",
          "optionValues": [
            "2",
            "3",
            "1",
            "0"
          ],
          "competencyId": "Algoritmos, descomposición, condiciones, ciclos y razonamiento",
          "difficulty": "diagnostic",
          "correctAnswer": "2",
          "explanation": "Trazar significa ejecutar mentalmente cada paso; el contador aumenta en el primer y tercer elemento."
        },
        {
          "id": "depura-contador",
          "sequence": 4,
          "type": "single-choice",
          "optionValues": [
            "increment",
            "same",
            "remove",
            "eleven"
          ],
          "competencyId": "Algoritmos, descomposición, condiciones, ciclos y razonamiento",
          "difficulty": "diagnostic",
          "correctAnswer": "increment",
          "explanation": "El incremento modifica el estado que controla el ciclo y permite alcanzar su condición de salida."
        }
      ]
    },
    {
      "id": "hd3-desarma-web",
      "sequence": 2,
      "isIntegrator": false,
      "steps": [
        {
          "id": "funcion-navegacion",
          "sequence": 0,
          "type": "single-choice",
          "optionValues": [
            "navigate",
            "decorate",
            "download",
            "footer"
          ],
          "competencyId": "Comprensión de interfaces y modelos mentales digitales",
          "difficulty": "diagnostic",
          "correctAnswer": "navigate",
          "explanation": "La navegación presenta rutas previsibles para que el usuario encuentre secciones sin conocer la estructura interna."
        },
        {
          "id": "jerarquia-titulo",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "hierarchy",
            "long",
            "button",
            "footer"
          ],
          "competencyId": "Comprensión de interfaces y modelos mentales digitales",
          "difficulty": "diagnostic",
          "correctAnswer": "hierarchy",
          "explanation": "El título principal orienta y resume la pantalla; su prominencia facilita lectura rápida y accesibilidad cognitiva."
        },
        {
          "id": "comportamiento-boton",
          "sequence": 2,
          "type": "single-choice",
          "optionValues": [
            "form",
            "nothing",
            "home",
            "delete"
          ],
          "competencyId": "Comprensión de interfaces y modelos mentales digitales",
          "difficulty": "diagnostic",
          "correctAnswer": "form",
          "explanation": "Una acción de interfaz debe cumplir la promesa de su etiqueta y ofrecer retroalimentación sobre el siguiente paso."
        },
        {
          "id": "funcion-pie",
          "sequence": 3,
          "type": "multiple-choice",
          "optionValues": [
            "contact",
            "privacy",
            "access",
            "main",
            "password"
          ],
          "competencyId": "Comprensión de interfaces y modelos mentales digitales",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "contact",
            "privacy",
            "access"
          ],
          "explanation": "Contacto, privacidad y accesibilidad son referencias globales; se mantienen disponibles sin competir con la tarea principal."
        },
        {
          "id": "clasifica-partes",
          "sequence": 4,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Comprensión de interfaces y modelos mentales digitales",
          "difficulty": "diagnostic",
          "correctCategories": {
            "brand": "header",
            "rules": "main",
            "download": "action",
            "privacy": "footer"
          },
          "explanation": "Una página comprensible separa orientación global, contenido de la pantalla, acciones y referencias persistentes."
        }
      ]
    },
    {
      "id": "hd3-disena-antes",
      "sequence": 3,
      "isIntegrator": false,
      "steps": [
        {
          "id": "prioriza-inicio",
          "sequence": 0,
          "type": "multiple-choice",
          "optionValues": [
            "hours",
            "rules",
            "recommend",
            "history",
            "decor"
          ],
          "competencyId": "Planificación, UX intuitiva y diseño centrado en propósito",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "hours",
            "rules",
            "recommend"
          ],
          "explanation": "La arquitectura de información comienza con necesidades reales, no con los elementos más vistosos."
        },
        {
          "id": "clasifica-secciones",
          "sequence": 1,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Planificación, UX intuitiva y diseño centrado en propósito",
          "difficulty": "diagnostic",
          "correctCategories": {
            "today": "inicio",
            "calendar": "horarios",
            "conduct": "reglas",
            "books": "recomendaciones"
          },
          "explanation": "Una arquitectura clara ofrece respuestas rápidas en inicio y detalle en secciones previsibles."
        },
        {
          "id": "recorrido-reserva",
          "sequence": 2,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Planificación, UX intuitiva y diseño centrado en propósito",
          "difficulty": "diagnostic",
          "correctOrder": [
            "open",
            "date",
            "review",
            "confirm"
          ],
          "explanation": "Un flujo útil reúne información gradualmente y permite revisar antes de ejecutar una acción difícil de revertir."
        },
        {
          "id": "accesibilidad",
          "sequence": 3,
          "type": "multiple-choice",
          "optionValues": [
            "contrast",
            "labels",
            "keyboard",
            "tiny",
            "color"
          ],
          "competencyId": "Planificación, UX intuitiva y diseño centrado en propósito",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "contrast",
            "labels",
            "keyboard"
          ],
          "explanation": "Accesibilidad significa que contenido y acciones sigan siendo perceptibles y operables en diferentes condiciones."
        },
        {
          "id": "itera-diseno",
          "sequence": 4,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Planificación, UX intuitiva y diseño centrado en propósito",
          "difficulty": "diagnostic",
          "correctOrder": [
            "needs",
            "structure",
            "sketch",
            "test",
            "revise"
          ],
          "explanation": "Diseñar es un ciclo informado por necesidades y pruebas, no una decisión estética tomada una sola vez."
        }
      ]
    },
    {
      "id": "hd3-ia-dirigir",
      "sequence": 4,
      "isIntegrator": false,
      "steps": [
        {
          "id": "detecta-faltantes",
          "sequence": 0,
          "type": "multiple-choice",
          "optionValues": [
            "purpose",
            "audience",
            "content",
            "constraints",
            "praise"
          ],
          "competencyId": "Prompting, comunicación precisa y evaluación crítica",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "purpose",
            "audience",
            "content",
            "constraints"
          ],
          "explanation": "Un prompt dirigible convierte deseos vagos en un problema con contexto, requisitos y criterios de éxito."
        },
        {
          "id": "elige-prompt",
          "sequence": 1,
          "type": "single-choice",
          "optionValues": [
            "complete",
            "pretty",
            "everything",
            "copy"
          ],
          "competencyId": "Prompting, comunicación precisa y evaluación crítica",
          "difficulty": "diagnostic",
          "correctAnswer": "complete",
          "explanation": "La instrucción completa limita el alcance y define un producto verificable sin pedir todavía programación."
        },
        {
          "id": "criterios-salida",
          "sequence": 2,
          "type": "multiple-choice",
          "optionValues": [
            "find",
            "mobile",
            "privacy",
            "blue",
            "long"
          ],
          "competencyId": "Prompting, comunicación precisa y evaluación crítica",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "find",
            "mobile",
            "privacy"
          ],
          "explanation": "Los criterios de éxito convierten calidad abstracta en condiciones observables de navegación, adaptación y privacidad."
        },
        {
          "id": "critica-respuesta",
          "sequence": 3,
          "type": "multiple-choice",
          "optionValues": [
            "autoplay",
            "personal",
            "hidden",
            "hours",
            "home"
          ],
          "competencyId": "Prompting, comunicación precisa y evaluación crítica",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "autoplay",
            "personal",
            "hidden"
          ],
          "explanation": "Dirigir IA incluye rechazar resultados que introducen fricción, recopilan datos innecesarios o esconden contenido crítico."
        },
        {
          "id": "flujo-direccion",
          "sequence": 4,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Prompting, comunicación precisa y evaluación crítica",
          "difficulty": "diagnostic",
          "correctOrder": [
            "define",
            "criteria",
            "generate",
            "evaluate",
            "iterate"
          ],
          "explanation": "La IA genera alternativas; la persona define, evalúa y decide mediante un ciclo explícito."
        }
      ]
    },
    {
      "id": "hd3-reto-integrador",
      "sequence": 5,
      "isIntegrator": true,
      "steps": [
        {
          "id": "selecciona-informacion",
          "sequence": 0,
          "type": "multiple-choice",
          "optionValues": [
            "hours",
            "access",
            "rules",
            "help",
            "awards",
            "staff-private"
          ],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "hours",
            "access",
            "rules",
            "help"
          ],
          "explanation": "La selección de contenido parte del recorrido y protege la privacidad; más información no siempre significa mejor orientación."
        },
        {
          "id": "arquitectura-laboratorio",
          "sequence": 1,
          "type": "classification",
          "optionValues": [],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctCategories": {
            "today": "home",
            "account": "before",
            "equipment": "inside",
            "problem": "help"
          },
          "explanation": "Una arquitectura basada en etapas reduce la carga mental y convierte el menú en un modelo del recorrido real."
        },
        {
          "id": "flujo-primer-ingreso",
          "sequence": 2,
          "type": "sorting",
          "optionValues": [],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctOrder": [
            "check",
            "rules",
            "request",
            "login",
            "close"
          ],
          "explanation": "El sitio debe acompañar dependencias reales: prepararse, actuar con seguridad, usar y cerrar correctamente."
        },
        {
          "id": "elementos-interactivos",
          "sequence": 3,
          "type": "multiple-choice",
          "optionValues": [
            "status",
            "checklist",
            "report",
            "sound",
            "phone"
          ],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "status",
            "checklist",
            "report"
          ],
          "explanation": "La interacción tiene propósito cuando permite consultar, completar o reportar con la mínima información necesaria."
        },
        {
          "id": "audita-propuesta",
          "sequence": 4,
          "type": "multiple-choice",
          "optionValues": [
            "audience",
            "structure",
            "actions",
            "accessibility",
            "code",
            "decoration"
          ],
          "competencyId": "Integración de habilidades, sin categoría adicional",
          "difficulty": "diagnostic",
          "correctAnswers": [
            "audience",
            "structure",
            "actions",
            "accessibility"
          ],
          "explanation": "La propuesta es coherente porque cubre audiencia, arquitectura, acciones y accesibilidad; aún requeriría pruebas antes de construirse."
        }
      ]
    }
  ]
};
