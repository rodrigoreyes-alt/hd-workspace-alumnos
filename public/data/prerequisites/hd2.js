/* Archivo generado. Edite content-source/hd2.js y ejecute npm run build:content. */
window.HD_DATA = window.HD_DATA || {};
window.HD_DATA.prerequisites = window.HD_DATA.prerequisites || {};
window.HD_DATA.prerequisites.hd2 = [
  {
    "id": "hd2-rescate-digital",
    "number": 1,
    "title": "Rescate digital",
    "shortDescription": "Recupera un Drive desordenado aplicando estructura, nombres y control de versiones.",
    "diagnoses": "Organización digital y criterio para estructurar información",
    "estimatedMinutes": 20,
    "icon": "📁",
    "implemented": true,
    "completionTitle": "¡Drive rescatado!",
    "completionMessage": "Convertiste un conjunto confuso de archivos en una estructura comprensible y sostenible.",
    "steps": [
      {
        "id": "detecta-riesgos",
        "type": "multiple-choice",
        "kicker": "Auditoría inicial",
        "scene": {
          "type": "file-browser",
          "label": "Drive desordenado del equipo",
          "breadcrumb": [
            "Mi unidad",
            "Proyecto feria"
          ],
          "items": [
            {
              "type": "document",
              "name": "documento1.docx",
              "meta": "Modificado hoy"
            },
            {
              "type": "document",
              "name": "finalfinal2.docx",
              "meta": "Modificado ayer"
            },
            {
              "type": "image",
              "name": "IMG_8841.jpg",
              "meta": "Sin descripción"
            },
            {
              "type": "document",
              "name": "Informe_energia_v03.docx",
              "meta": "Versión identificada"
            }
          ]
        },
        "prompt": "¿Qué dos nombres dificultan más saber qué contiene el archivo y cuál versión es?",
        "options": [
          {
            "value": "documento1",
            "label": "documento1.docx"
          },
          {
            "value": "finalfinal2",
            "label": "finalfinal2.docx"
          },
          {
            "value": "img",
            "label": "IMG_8841.jpg"
          },
          {
            "value": "v03",
            "label": "Informe_energia_v03.docx"
          }
        ],
        "hints": [
          "Busca nombres que no expliquen tema, equipo ni versión.",
          "Una fecha del sistema no sustituye un nombre descriptivo."
        ]
      },
      {
        "id": "clasifica-archivos",
        "type": "classification",
        "kicker": "Reorganización",
        "scene": {
          "type": "file-browser",
          "label": "Archivos mezclados para clasificar",
          "breadcrumb": [
            "Mi unidad",
            "Proyecto feria",
            "Sin ordenar"
          ],
          "items": [
            {
              "type": "pdf",
              "name": "Articulo_energia_UNAM.pdf",
              "meta": "Fuente consultada"
            },
            {
              "type": "image",
              "name": "Panel_solar.jpg",
              "meta": "Recurso visual"
            },
            {
              "type": "document",
              "name": "Borrador_informe_v02.docx",
              "meta": "En edición"
            },
            {
              "type": "presentation",
              "name": "Exposicion_final.pptx",
              "meta": "Lista para presentar"
            }
          ]
        },
        "prompt": "Asigna a cada archivo la carpeta que mejor representa su función.",
        "categories": [
          {
            "value": "fuentes",
            "label": "01_Fuentes"
          },
          {
            "value": "recursos",
            "label": "02_Recursos"
          },
          {
            "value": "trabajo",
            "label": "03_Trabajo"
          },
          {
            "value": "entrega",
            "label": "04_Entrega"
          }
        ],
        "items": [
          {
            "id": "articulo",
            "label": "Articulo_energia_UNAM.pdf",
            "icon": "▥"
          },
          {
            "id": "panel",
            "label": "Panel_solar.jpg",
            "icon": "▧"
          },
          {
            "id": "borrador",
            "label": "Borrador_informe_v02.docx",
            "icon": "▤"
          },
          {
            "id": "exposicion",
            "label": "Exposicion_final.pptx",
            "icon": "▦"
          }
        ],
        "hints": [
          "Clasifica por función dentro del proyecto, no solo por extensión.",
          "Una fuente respalda; un recurso se usa; un borrador se edita; una entrega se presenta."
        ]
      },
      {
        "id": "elige-estructura",
        "type": "single-choice",
        "kicker": "Arquitectura de carpetas",
        "scene": {
          "type": "mission",
          "label": "Tres propuestas de organización",
          "icon": "⌑",
          "eyebrow": "Proyecto colaborativo",
          "title": "La estructura debe seguir siendo clara para todo el equipo",
          "text": "Habrá fuentes, recursos, borradores y una entrega final."
        },
        "prompt": "¿Qué estructura reduce mejor duplicados y archivos perdidos?",
        "options": [
          {
            "value": "personas",
            "label": "Una carpeta por persona, cada una con copias de todo"
          },
          {
            "value": "funciones",
            "label": "01_Fuentes, 02_Recursos, 03_Trabajo y 04_Entrega"
          },
          {
            "value": "fechas",
            "label": "Hoy, Ayer, Viejo y Nuevo"
          },
          {
            "value": "una",
            "label": "Una sola carpeta llamada Todo"
          }
        ],
        "hints": [
          "Piensa qué estructura seguiría funcionando si cambia un integrante.",
          "Las categorías deben describir el papel del archivo en el proyecto."
        ]
      },
      {
        "id": "renombra-version",
        "type": "text-entry",
        "kicker": "Control de versiones",
        "scene": {
          "type": "file-browser",
          "label": "Archivo que necesita un nombre claro",
          "breadcrumb": [
            "Proyecto feria",
            "03_Trabajo"
          ],
          "items": [
            {
              "type": "document",
              "name": "finalfinal2.docx",
              "meta": "Informe sobre energía · equipo azul · tercera versión"
            }
          ]
        },
        "prompt": "Renombra el archivo con el patrón Tema_Equipo_Version.extensión.",
        "placeholder": "Ejemplo: Tema_Equipo_v01.docx",
        "rule": "Conserva .docx y usa v03 para la tercera versión.",
        "maxLength": 70,
        "hints": [
          "Incluye tema, equipo y una versión con dos cifras.",
          "Una respuesta aceptada comienza con Energia_Equipo_Azul y termina en _v03.docx."
        ]
      },
      {
        "id": "ordena-rescate",
        "type": "sorting",
        "kicker": "Plan de limpieza",
        "scene": {
          "type": "workflow",
          "label": "Plan de rescate del Drive",
          "title": "Limpieza sin perder información",
          "items": [
            "Revisar antes de borrar",
            "Definir estructura",
            "Clasificar",
            "Renombrar",
            "Comprobar enlaces"
          ]
        },
        "prompt": "Ordena el procedimiento para reorganizar sin eliminar accidentalmente la única copia útil.",
        "items": [
          {
            "id": "clasificar",
            "label": "Mover cada archivo a su categoría"
          },
          {
            "id": "inventario",
            "label": "Hacer inventario y reconocer duplicados"
          },
          {
            "id": "comprobar",
            "label": "Comprobar que nada necesario quedó fuera"
          },
          {
            "id": "estructura",
            "label": "Acordar carpetas y reglas de nombres"
          },
          {
            "id": "renombrar",
            "label": "Renombrar archivos conservando extensiones"
          }
        ],
        "initialOrder": [
          "clasificar",
          "inventario",
          "comprobar",
          "estructura",
          "renombrar"
        ],
        "hints": [
          "Antes de mover o borrar, necesitas saber qué existe.",
          "La verificación final ocurre después de clasificar y renombrar."
        ]
      }
    ]
  },
  {
    "id": "hd2-robot-obediente",
    "number": 2,
    "title": "El robot obediente",
    "shortDescription": "Diseña instrucciones, condiciones y repeticiones para resolver recorridos.",
    "diagnoses": "Secuencias, algoritmos, patrones y pensamiento lógico",
    "estimatedMinutes": 22,
    "icon": "◇",
    "implemented": true,
    "completionTitle": "¡Algoritmo ejecutado!",
    "completionMessage": "Transformaste una meta en instrucciones precisas, condiciones y repeticiones comprobables.",
    "steps": [
      {
        "id": "secuencia-recorrido",
        "type": "sorting",
        "kicker": "Secuencia",
        "scene": {
          "type": "mission",
          "label": "Mapa del robot",
          "icon": "🤖",
          "eyebrow": "Posición inicial: puerta",
          "title": "Destino: mesa de materiales",
          "items": [
            "Frente: pasillo",
            "A la derecha: librero",
            "Después del librero: mesa"
          ]
        },
        "prompt": "Ordena las instrucciones para que el robot llegue a la mesa sin interpretar intenciones.",
        "items": [
          {
            "id": "derecha",
            "label": "Girar a la derecha"
          },
          {
            "id": "avanza3",
            "label": "Avanzar tres casillas por el pasillo"
          },
          {
            "id": "detener",
            "label": "Detenerse frente a la mesa"
          },
          {
            "id": "avanza2",
            "label": "Avanzar dos casillas"
          }
        ],
        "initialOrder": [
          "derecha",
          "detener",
          "avanza3",
          "avanza2"
        ],
        "hints": [
          "Primero debe recorrer el pasillo antes de girar.",
          "Detenerse es la última instrucción, cuando ya llegó al destino."
        ]
      },
      {
        "id": "condicion-obstaculo",
        "type": "single-choice",
        "kicker": "Condición",
        "scene": {
          "type": "pseudocode",
          "label": "Algoritmo con obstáculo",
          "title": "Cruce del pasillo",
          "lines": [
            "AVANZAR hasta la esquina",
            "SI hay una caja enfrente ENTONCES ...",
            "CONTINUAR hacia la meta"
          ]
        },
        "prompt": "¿Qué instrucción completa la condición sin provocar un choque?",
        "options": [
          {
            "value": "avanzar",
            "label": "AVANZAR una casilla"
          },
          {
            "value": "rodear",
            "label": "GIRAR, RODEAR la caja y volver a la ruta"
          },
          {
            "value": "siempre",
            "label": "DETENER todo el programa para siempre"
          },
          {
            "value": "ignorar",
            "label": "IGNORAR el sensor"
          }
        ],
        "hints": [
          "La condición debe responder específicamente cuando el sensor detecta la caja.",
          "La meta sigue siendo continuar, pero por una ruta segura."
        ]
      },
      {
        "id": "repeticion-patron",
        "type": "single-choice",
        "kicker": "Repetición",
        "scene": {
          "type": "pseudocode",
          "label": "Instrucciones repetidas",
          "title": "Recoger cuatro tarjetas",
          "lines": [
            "AVANZAR; RECOGER",
            "AVANZAR; RECOGER",
            "AVANZAR; RECOGER",
            "AVANZAR; RECOGER"
          ]
        },
        "prompt": "¿Qué versión expresa el mismo patrón de forma más clara?",
        "options": [
          {
            "value": "loop",
            "label": "REPETIR 4 VECES: AVANZAR; RECOGER"
          },
          {
            "value": "once",
            "label": "AVANZAR; RECOGER una vez"
          },
          {
            "value": "forever",
            "label": "REPETIR PARA SIEMPRE: RECOGER"
          },
          {
            "value": "condition",
            "label": "SI hay tarjeta: DETENER"
          }
        ],
        "hints": [
          "Cuenta cuántas veces aparece exactamente el mismo par de acciones.",
          "Un ciclo necesita una cantidad de repeticiones y el bloque que repite."
        ]
      },
      {
        "id": "clasifica-logica",
        "type": "classification",
        "kicker": "Conceptos",
        "scene": {
          "type": "pseudocode",
          "label": "Partes de un algoritmo",
          "title": "Rutina del robot",
          "lines": [
            "INICIO",
            "REPETIR 3 VECES: avanzar",
            "SI hay obstáculo: girar",
            "DEJAR material",
            "FIN"
          ]
        },
        "prompt": "Clasifica cada fragmento por la función lógica que cumple.",
        "categories": [
          {
            "value": "secuencia",
            "label": "Acción secuencial"
          },
          {
            "value": "condicion",
            "label": "Condición"
          },
          {
            "value": "ciclo",
            "label": "Repetición"
          }
        ],
        "items": [
          {
            "id": "avanzar",
            "label": "AVANZAR dos casillas",
            "icon": "→"
          },
          {
            "id": "si",
            "label": "SI hay obstáculo: GIRAR",
            "icon": "?"
          },
          {
            "id": "repetir",
            "label": "REPETIR 3 VECES",
            "icon": "↻"
          },
          {
            "id": "dejar",
            "label": "DEJAR el material",
            "icon": "□"
          }
        ],
        "hints": [
          "Una condición contiene una decisión; un ciclo indica repetición.",
          "Las acciones directas ocurren en la secuencia principal."
        ]
      },
      {
        "id": "depura-algoritmo",
        "type": "single-choice",
        "kicker": "Depuración",
        "scene": {
          "type": "pseudocode",
          "label": "Algoritmo que no termina",
          "title": "Buscar la salida",
          "flaggedLine": 1,
          "lines": [
            "MIENTRAS no llegues a la salida:",
            "  GIRAR a la izquierda",
            "FIN"
          ]
        },
        "prompt": "El robot gira sin avanzar y nunca sale. ¿Qué corrección resuelve la causa principal?",
        "options": [
          {
            "value": "advance",
            "label": "Añadir AVANZAR después de girar cuando el camino esté libre"
          },
          {
            "value": "more-turns",
            "label": "Duplicar la instrucción GIRAR"
          },
          {
            "value": "remove-goal",
            "label": "Eliminar la condición de salida"
          },
          {
            "value": "faster",
            "label": "Hacer que gire más rápido"
          }
        ],
        "hints": [
          "La velocidad no cambia que la posición permanece igual.",
          "Para que la condición llegue a ser falsa, el robot debe cambiar de lugar."
        ]
      }
    ]
  },
  {
    "id": "hd2-herramienta-adecuada",
    "number": 3,
    "title": "¿Qué herramienta usarías?",
    "shortDescription": "Elige herramientas de Workspace según datos, colaboración y producto esperado.",
    "diagnoses": "Selección consciente de herramientas digitales",
    "estimatedMinutes": 18,
    "icon": "⊞",
    "implemented": true,
    "completionTitle": "¡Caja de herramientas dominada!",
    "completionMessage": "Elegiste aplicaciones por su función y no solamente por familiaridad o apariencia.",
    "steps": [
      {
        "id": "recopilar-respuestas",
        "type": "single-choice",
        "kicker": "Recopilación",
        "scene": {
          "type": "tool-grid",
          "label": "Herramientas disponibles",
          "title": "Google Workspace",
          "tools": [
            {
              "icon": "▤",
              "name": "Docs",
              "use": "Documentos"
            },
            {
              "icon": "▦",
              "name": "Sheets",
              "use": "Tablas y cálculo"
            },
            {
              "icon": "☑",
              "name": "Forms",
              "use": "Preguntas y respuestas"
            },
            {
              "icon": "▣",
              "name": "Slides",
              "use": "Presentaciones"
            }
          ]
        },
        "prompt": "Necesitas obtener las preferencias de 30 alumnos y reunir automáticamente cada respuesta. ¿Qué usarías primero?",
        "options": [
          {
            "value": "forms",
            "label": "Forms"
          },
          {
            "value": "docs",
            "label": "Docs"
          },
          {
            "value": "slides",
            "label": "Slides"
          },
          {
            "value": "drive",
            "label": "Una carpeta de Drive"
          }
        ],
        "hints": [
          "La herramienta debe enviar un cuestionario y reunir respuestas estructuradas.",
          "Busca la aplicación diseñada para formularios."
        ]
      },
      {
        "id": "calcular-presupuesto",
        "type": "single-choice",
        "kicker": "Cálculo",
        "scene": {
          "type": "data-table",
          "label": "Presupuesto por calcular",
          "title": "Materiales",
          "headers": [
            "Concepto",
            "Cantidad",
            "Precio"
          ],
          "rows": [
            [
              "Cartulina",
              "4",
              "$18"
            ],
            [
              "Pintura",
              "3",
              "$42"
            ],
            [
              "Cinta",
              "5",
              "$16"
            ]
          ]
        },
        "prompt": "Debes calcular totales, comparar gastos y actualizar cantidades. ¿Qué herramienta es la más adecuada?",
        "options": [
          {
            "value": "sheets",
            "label": "Sheets"
          },
          {
            "value": "slides",
            "label": "Slides"
          },
          {
            "value": "forms",
            "label": "Forms"
          },
          {
            "value": "drawing",
            "label": "Un editor de imágenes"
          }
        ],
        "hints": [
          "Necesitas fórmulas y celdas organizadas en filas y columnas.",
          "La hoja de cálculo actualiza resultados cuando cambian los datos."
        ]
      },
      {
        "id": "informe-colaborativo",
        "type": "single-choice",
        "kicker": "Colaboración",
        "scene": {
          "type": "mission",
          "label": "Necesidad del equipo",
          "icon": "✎",
          "eyebrow": "Producto esperado",
          "title": "Informe de tres páginas",
          "text": "Cuatro integrantes deben redactar, comentar y revisar el mismo texto."
        },
        "prompt": "¿Qué herramienta responde mejor al producto y a la colaboración simultánea?",
        "options": [
          {
            "value": "docs",
            "label": "Docs compartido con comentarios"
          },
          {
            "value": "forms",
            "label": "Forms con una pregunta larga"
          },
          {
            "value": "slides",
            "label": "Slides con un párrafo por diapositiva"
          },
          {
            "value": "copies",
            "label": "Cuatro archivos separados enviados por mensaje"
          }
        ],
        "hints": [
          "El producto es un documento continuo, no una encuesta.",
          "Conviene que todos trabajen sobre una única versión."
        ]
      },
      {
        "id": "presentar-resultados",
        "type": "single-choice",
        "kicker": "Comunicación",
        "scene": {
          "type": "mission",
          "label": "Exposición ante el grupo",
          "icon": "▣",
          "eyebrow": "Audiencia",
          "title": "Cinco minutos para explicar hallazgos",
          "items": [
            "Gráfica principal",
            "Tres conclusiones",
            "Una imagen de apoyo"
          ]
        },
        "prompt": "Los datos ya están calculados. ¿Dónde conviene construir el apoyo visual de la exposición?",
        "options": [
          {
            "value": "slides",
            "label": "Slides"
          },
          {
            "value": "drive",
            "label": "La vista de carpetas de Drive"
          },
          {
            "value": "forms",
            "label": "Forms"
          },
          {
            "value": "email",
            "label": "El cuerpo de un correo"
          }
        ],
        "hints": [
          "Ya no necesitas calcular, sino presentar una secuencia visual.",
          "La audiencia debe ver ideas clave, no una carpeta."
        ]
      },
      {
        "id": "ecosistema-herramientas",
        "type": "classification",
        "kicker": "Flujo combinado",
        "scene": {
          "type": "tool-grid",
          "label": "Herramientas que pueden colaborar",
          "title": "Una actividad, varias necesidades",
          "tools": [
            {
              "icon": "☑",
              "name": "Forms",
              "use": "Recopilar"
            },
            {
              "icon": "▦",
              "name": "Sheets",
              "use": "Analizar"
            },
            {
              "icon": "▤",
              "name": "Docs",
              "use": "Redactar"
            },
            {
              "icon": "▣",
              "name": "Slides",
              "use": "Presentar"
            }
          ]
        },
        "prompt": "Asigna a cada tarea la herramienta principal. Después podrían conectarse entre sí.",
        "categories": [
          {
            "value": "forms",
            "label": "Forms"
          },
          {
            "value": "sheets",
            "label": "Sheets"
          },
          {
            "value": "docs",
            "label": "Docs"
          },
          {
            "value": "slides",
            "label": "Slides"
          }
        ],
        "items": [
          {
            "id": "encuesta",
            "label": "Preguntar preferencias",
            "icon": "?"
          },
          {
            "id": "promedio",
            "label": "Calcular promedios",
            "icon": "∑"
          },
          {
            "id": "informe",
            "label": "Redactar conclusiones",
            "icon": "¶"
          },
          {
            "id": "exponer",
            "label": "Mostrar resultados al grupo",
            "icon": "▶"
          }
        ],
        "hints": [
          "Identifica el verbo central de cada tarea.",
          "Recopilar, calcular, redactar y presentar son funciones diferentes."
        ]
      }
    ]
  },
  {
    "id": "hd2-datos-que-hablan",
    "number": 4,
    "title": "Datos que hablan",
    "shortDescription": "Interpreta una tabla, calcula indicadores y detecta información incoherente.",
    "diagnoses": "Alfabetización de datos y prerrequisitos para hojas de cálculo",
    "estimatedMinutes": 22,
    "icon": "▦",
    "implemented": true,
    "completionTitle": "¡Los datos ya hablan!",
    "completionMessage": "Leíste estructura, operaciones y anomalías antes de sacar conclusiones.",
    "steps": [
      {
        "id": "lee-celda",
        "type": "single-choice",
        "kicker": "Filas y columnas",
        "scene": {
          "type": "data-table",
          "label": "Presupuesto de materiales",
          "title": "Presupuesto del mural",
          "headers": [
            "Material",
            "Cantidad",
            "Precio unitario",
            "Subtotal"
          ],
          "rows": [
            [
              "Cartulina",
              "4",
              "$18",
              "$72"
            ],
            [
              "Pintura",
              "3",
              "$42",
              "$126"
            ],
            [
              "Cinta",
              "5",
              "$16",
              "$80"
            ],
            [
              "Impresión",
              "2",
              "$35",
              "$70"
            ]
          ]
        },
        "prompt": "¿Qué representa el valor $126 en la fila Pintura?",
        "options": [
          {
            "value": "subtotal",
            "label": "El costo de las tres pinturas"
          },
          {
            "value": "unit",
            "label": "El precio de una pintura"
          },
          {
            "value": "quantity",
            "label": "La cantidad de pinturas"
          },
          {
            "value": "total",
            "label": "El costo de todo el proyecto"
          }
        ],
        "hints": [
          "Sigue la fila Pintura y después identifica el encabezado de la columna.",
          "3 × $42 produce el valor observado."
        ]
      },
      {
        "id": "calcula-total",
        "type": "single-choice",
        "kicker": "Suma",
        "scene": {
          "type": "data-table",
          "label": "Subtotales del presupuesto",
          "title": "Presupuesto del mural",
          "headers": [
            "Material",
            "Subtotal"
          ],
          "rows": [
            [
              "Cartulina",
              "$72"
            ],
            [
              "Pintura",
              "$126"
            ],
            [
              "Cinta",
              "$80"
            ],
            [
              "Impresión",
              "$70"
            ]
          ],
          "note": "Total = suma de todos los subtotales"
        },
        "prompt": "¿Cuál es el gasto total planeado?",
        "options": [
          {
            "value": "348",
            "label": "$348"
          },
          {
            "value": "278",
            "label": "$278"
          },
          {
            "value": "313",
            "label": "$313"
          },
          {
            "value": "366",
            "label": "$366"
          }
        ],
        "hints": [
          "Suma 72 + 126 + 80 + 70.",
          "Primero 72 + 126 = 198; después añade los otros dos subtotales."
        ]
      },
      {
        "id": "calcula-promedio",
        "type": "single-choice",
        "kicker": "Promedio",
        "scene": {
          "type": "data-table",
          "label": "Subtotales para promediar",
          "title": "Cuatro categorías de gasto",
          "headers": [
            "Categoría",
            "Subtotal"
          ],
          "rows": [
            [
              "A",
              "$72"
            ],
            [
              "B",
              "$126"
            ],
            [
              "C",
              "$80"
            ],
            [
              "D",
              "$70"
            ]
          ],
          "note": "Promedio = suma ÷ número de categorías"
        },
        "prompt": "Si el total es $348 y existen cuatro categorías, ¿cuál es el subtotal promedio?",
        "options": [
          {
            "value": "87",
            "label": "$87"
          },
          {
            "value": "116",
            "label": "$116"
          },
          {
            "value": "86",
            "label": "$86"
          },
          {
            "value": "348",
            "label": "$348"
          }
        ],
        "hints": [
          "Divide el total entre cuatro, no entre la cantidad de artículos.",
          "348 ÷ 4 puede resolverse como 320 ÷ 4 más 28 ÷ 4."
        ]
      },
      {
        "id": "identifica-maximo",
        "type": "single-choice",
        "kicker": "Comparación",
        "scene": {
          "type": "data-table",
          "label": "Comparación de subtotales",
          "title": "Presupuesto del mural",
          "headers": [
            "Material",
            "Subtotal"
          ],
          "rows": [
            [
              "Cartulina",
              "$72"
            ],
            [
              "Pintura",
              "$126"
            ],
            [
              "Cinta",
              "$80"
            ],
            [
              "Impresión",
              "$70"
            ]
          ]
        },
        "prompt": "¿Qué material concentra el mayor gasto y qué evidencia lo demuestra?",
        "options": [
          {
            "value": "paint",
            "label": "Pintura, porque $126 es el subtotal máximo"
          },
          {
            "value": "tape",
            "label": "Cinta, porque se compran cinco unidades"
          },
          {
            "value": "print",
            "label": "Impresión, porque aparece al final"
          },
          {
            "value": "card",
            "label": "Cartulina, porque es la primera fila"
          }
        ],
        "hints": [
          "Compara la misma columna en todas las filas.",
          "La cantidad de unidades no es igual al costo total de la categoría."
        ]
      },
      {
        "id": "detecta-incoherencia",
        "type": "single-choice",
        "kicker": "Control de calidad",
        "scene": {
          "type": "data-table",
          "label": "Tabla con un dato incoherente",
          "title": "Revisión antes de aprobar",
          "flaggedRow": 2,
          "headers": [
            "Material",
            "Cantidad",
            "Precio unitario",
            "Subtotal"
          ],
          "rows": [
            [
              "Cartulina",
              "4",
              "$18",
              "$72"
            ],
            [
              "Pintura",
              "3",
              "$42",
              "$126"
            ],
            [
              "Cinta",
              "5",
              "$16",
              "$800"
            ],
            [
              "Impresión",
              "2",
              "$35",
              "$70"
            ]
          ]
        },
        "prompt": "¿Qué corrección necesita la tabla?",
        "options": [
          {
            "value": "80",
            "label": "Cambiar el subtotal de Cinta de $800 a $80"
          },
          {
            "value": "160",
            "label": "Cambiarlo a $160"
          },
          {
            "value": "5",
            "label": "Cambiar el subtotal a 5"
          },
          {
            "value": "none",
            "label": "No necesita corrección"
          }
        ],
        "hints": [
          "Comprueba cada subtotal multiplicando cantidad por precio unitario.",
          "5 × 16 tiene un cero menos que el valor mostrado."
        ]
      }
    ]
  },
  {
    "id": "hd2-ia-se-equivoco",
    "number": 5,
    "title": "La IA se equivocó",
    "shortDescription": "Separa afirmaciones verificables de respuestas convincentes pero débiles.",
    "diagnoses": "Pensamiento crítico, IA, verificación y criterio informacional",
    "estimatedMinutes": 22,
    "icon": "◎",
    "implemented": true,
    "completionTitle": "¡Verificación completada!",
    "completionMessage": "Trataste la respuesta de IA como un borrador que requiere evidencia, contexto y revisión humana.",
    "steps": [
      {
        "id": "detecta-afirmaciones",
        "type": "multiple-choice",
        "kicker": "Lectura crítica",
        "scene": {
          "type": "ai-response",
          "label": "Respuesta de IA sobre ebullición",
          "prompt": "¿El agua siempre hierve exactamente a 100 °C?",
          "response": "Sí. En cualquier lugar del mundo el agua hierve exactamente a 100 °C, sin importar la altitud ni la presión.",
          "sourceNote": "La respuesta no incluye fuente."
        },
        "prompt": "¿Qué partes requieren verificación antes de utilizarlas en una tarea?",
        "options": [
          {
            "value": "anywhere",
            "label": "“En cualquier lugar del mundo”"
          },
          {
            "value": "pressure",
            "label": "“Sin importar la altitud ni la presión”"
          },
          {
            "value": "topic",
            "label": "La pregunta habla del agua"
          },
          {
            "value": "grammar",
            "label": "La respuesta usa punto final"
          }
        ],
        "hints": [
          "Busca afirmaciones absolutas que eliminan condiciones físicas.",
          "Palabras como siempre, cualquier y sin importar merecen revisión."
        ]
      },
      {
        "id": "elige-verificacion",
        "type": "single-choice",
        "kicker": "Plan de comprobación",
        "scene": {
          "type": "search-results",
          "label": "Posibles fuentes de comprobación",
          "query": "punto de ebullición agua altitud presión",
          "results": [
            {
              "url": "universidad.mx/quimica",
              "title": "Presión y cambios de estado",
              "snippet": "Material del departamento de química con experimento y referencias.",
              "author": "Facultad de Ciencias",
              "date": "2025"
            },
            {
              "url": "opiniones.example",
              "title": "Lo que yo recuerdo del agua",
              "snippet": "Entrada sin bibliografía ni autor identificable.",
              "author": "Usuario anónimo",
              "date": "Sin fecha"
            }
          ]
        },
        "prompt": "¿Qué acción comprueba mejor la afirmación de la IA?",
        "options": [
          {
            "value": "compare",
            "label": "Consultar la fuente universitaria y contrastarla con otra fuente científica"
          },
          {
            "value": "repeat",
            "label": "Preguntar lo mismo a la IA hasta que responda diferente"
          },
          {
            "value": "first",
            "label": "Copiar el primer resultado sin abrirlo"
          },
          {
            "value": "trust",
            "label": "Confiar porque la respuesta suena segura"
          }
        ],
        "hints": [
          "Verificar no significa pedir otra redacción del mismo sistema.",
          "Busca evidencia independiente y compárala."
        ]
      },
      {
        "id": "evidencia-suficiente",
        "type": "multiple-choice",
        "kicker": "Evidencia",
        "scene": {
          "type": "ai-response",
          "label": "Respuesta con referencias incompletas",
          "prompt": "¿Por qué cambia el punto de ebullición?",
          "response": "Cambia por la presión atmosférica. Fuente: Internet.",
          "claims": [
            "No identifica autor.",
            "No enlaza documento.",
            "No indica fecha."
          ]
        },
        "prompt": "¿Qué datos mínimos añadirías para que la afirmación pueda comprobarse?",
        "options": [
          {
            "value": "author",
            "label": "Autor o institución responsable"
          },
          {
            "value": "title",
            "label": "Título y enlace del documento"
          },
          {
            "value": "date",
            "label": "Fecha de publicación o actualización"
          },
          {
            "value": "emoji",
            "label": "Un emoji relacionado"
          },
          {
            "value": "confidence",
            "label": "Que la IA diga “estoy segura”"
          }
        ],
        "hints": [
          "La evidencia debe permitir que otra persona localice y evalúe la fuente.",
          "Seguridad verbal y decoración no sustituyen procedencia."
        ]
      },
      {
        "id": "corrige-respuesta",
        "type": "single-choice",
        "kicker": "Redacción responsable",
        "scene": {
          "type": "ai-response",
          "label": "Cuatro posibles correcciones",
          "prompt": "Corrige la afirmación inicial.",
          "response": "El agua hierve a 100 °C en condiciones de presión atmosférica estándar; el valor puede cambiar con la altitud y la presión."
        },
        "prompt": "¿Por qué esta versión es mejor que la respuesta inicial?",
        "options": [
          {
            "value": "context",
            "label": "Incluye la condición y reconoce que el valor puede variar"
          },
          {
            "value": "longer",
            "label": "Solamente porque tiene más palabras"
          },
          {
            "value": "ai",
            "label": "Porque la volvió a escribir una IA"
          },
          {
            "value": "exact",
            "label": "Porque mantiene que siempre son exactamente 100 °C"
          }
        ],
        "hints": [
          "Compara qué ocurre con las palabras absolutas.",
          "La mejora importante es conceptual, no la longitud."
        ]
      },
      {
        "id": "decide-uso",
        "type": "sorting",
        "kicker": "Flujo humano-IA",
        "scene": {
          "type": "workflow",
          "label": "Proceso responsable con IA",
          "title": "De borrador a información utilizable",
          "items": [
            "Definir",
            "Preguntar",
            "Separar",
            "Verificar",
            "Redactar"
          ]
        },
        "prompt": "Ordena el proceso para usar una respuesta de IA sin convertirla automáticamente en evidencia.",
        "items": [
          {
            "id": "verify",
            "label": "Verificar afirmaciones importantes con fuentes externas"
          },
          {
            "id": "ask",
            "label": "Formular una pregunta con contexto"
          },
          {
            "id": "final",
            "label": "Redactar la conclusión e indicar las fuentes"
          },
          {
            "id": "goal",
            "label": "Definir qué necesitas saber"
          },
          {
            "id": "claims",
            "label": "Separar datos, opiniones y afirmaciones dudosas"
          }
        ],
        "initialOrder": [
          "ask",
          "final",
          "goal",
          "verify",
          "claims"
        ],
        "hints": [
          "El objetivo se define antes de formular la petición.",
          "La conclusión viene después de separar y verificar afirmaciones."
        ]
      }
    ]
  },
  {
    "id": "hd2-reto-integrador",
    "number": "★",
    "title": "Reto integrador: Festival con datos",
    "shortDescription": "Organiza una actividad escolar combinando presupuesto, tareas y herramientas.",
    "diagnoses": "Integración de habilidades, sin categoría adicional",
    "estimatedMinutes": 24,
    "icon": "★",
    "implemented": true,
    "isIntegrator": true,
    "completionTitle": "¡Plan digital listo!",
    "completionMessage": "Construiste una estrategia coherente para organizar información, calcular, colaborar y verificar.",
    "steps": [
      {
        "id": "organiza-tareas",
        "type": "classification",
        "kicker": "Mapa de trabajo",
        "scene": {
          "type": "mission",
          "label": "Festival escolar por organizar",
          "icon": "★",
          "eyebrow": "Restricciones",
          "title": "Presupuesto máximo: $1,200",
          "items": [
            "Votar temática",
            "Calcular gastos",
            "Redactar permisos",
            "Presentar plan"
          ]
        },
        "prompt": "Asigna una herramienta principal a cada necesidad.",
        "categories": [
          {
            "value": "forms",
            "label": "Forms"
          },
          {
            "value": "sheets",
            "label": "Sheets"
          },
          {
            "value": "docs",
            "label": "Docs"
          },
          {
            "value": "slides",
            "label": "Slides"
          }
        ],
        "items": [
          {
            "id": "vote",
            "label": "Recopilar votos de 30 alumnos",
            "icon": "☑"
          },
          {
            "id": "budget",
            "label": "Calcular presupuesto",
            "icon": "∑"
          },
          {
            "id": "permission",
            "label": "Redactar solicitud formal",
            "icon": "¶"
          },
          {
            "id": "pitch",
            "label": "Exponer propuesta",
            "icon": "▶"
          }
        ],
        "hints": [
          "Relaciona recopilar, calcular, redactar y presentar con la función principal de cada aplicación.",
          "No es necesario forzar todas las tareas dentro de una sola herramienta."
        ]
      },
      {
        "id": "revisa-presupuesto",
        "type": "single-choice",
        "kicker": "Decisión con datos",
        "scene": {
          "type": "data-table",
          "label": "Propuestas de gasto",
          "title": "Presupuesto preliminar",
          "headers": [
            "Concepto",
            "Costo"
          ],
          "rows": [
            [
              "Materiales",
              "$420"
            ],
            [
              "Sonido",
              "$350"
            ],
            [
              "Difusión",
              "$180"
            ],
            [
              "Decoración",
              "$310"
            ]
          ],
          "note": "Límite total: $1,200"
        },
        "prompt": "El total es $1,260. ¿Qué ajuste mantiene todas las categorías y respeta el límite?",
        "options": [
          {
            "value": "reduce60",
            "label": "Reducir Decoración en $60"
          },
          {
            "value": "add60",
            "label": "Aumentar Difusión en $60"
          },
          {
            "value": "reduce40",
            "label": "Reducir Materiales en $40"
          },
          {
            "value": "none",
            "label": "No hacer cambios"
          }
        ],
        "hints": [
          "Compara el total con el límite para encontrar cuánto sobra.",
          "$1,260 − $1,200 = $60."
        ]
      },
      {
        "id": "estructura-drive",
        "type": "single-choice",
        "kicker": "Organización",
        "scene": {
          "type": "file-browser",
          "label": "Carpeta del festival",
          "breadcrumb": [
            "Mi unidad",
            "Festival escolar"
          ],
          "items": [
            {
              "type": "document",
              "name": "cosas.docx",
              "meta": "Permisos"
            },
            {
              "type": "unknown",
              "name": "finalfinal.xlsx",
              "meta": "Presupuesto"
            },
            {
              "type": "image",
              "name": "IMG_201.jpg",
              "meta": "Cartel"
            }
          ]
        },
        "prompt": "¿Qué estructura permite colaborar con menos confusión?",
        "options": [
          {
            "value": "functional",
            "label": "01_Planeacion, 02_Presupuesto, 03_Difusion y 04_Entrega"
          },
          {
            "value": "all",
            "label": "Una carpeta llamada Todo"
          },
          {
            "value": "people",
            "label": "Una carpeta privada por alumno con copias"
          },
          {
            "value": "random",
            "label": "Dejar los archivos donde están y buscarlos por fecha"
          }
        ],
        "hints": [
          "La estructura debe ser entendible por cualquier integrante.",
          "Organiza por función y etapa, no por memoria personal."
        ]
      },
      {
        "id": "valida-propuesta-ia",
        "type": "multiple-choice",
        "kicker": "IA y evidencia",
        "scene": {
          "type": "ai-response",
          "label": "Sugerencia de IA sobre el festival",
          "prompt": "Propón un presupuesto para nuestro festival escolar en México.",
          "response": "Contrata sonido profesional por $200 y compra alimentos para 100 personas por $300. Esos precios son actuales y funcionan en cualquier ciudad.",
          "sourceNote": "No se indica ciudad, fecha, proveedor ni fuente."
        },
        "prompt": "¿Qué debes comprobar antes de incorporar esas cifras al plan?",
        "options": [
          {
            "value": "local",
            "label": "Cotizaciones reales de proveedores locales"
          },
          {
            "value": "date",
            "label": "Fecha y vigencia de los precios"
          },
          {
            "value": "needs",
            "label": "Cantidad real de asistentes y necesidades"
          },
          {
            "value": "tone",
            "label": "Si la respuesta suena entusiasta"
          },
          {
            "value": "length",
            "label": "Si tiene exactamente dos oraciones"
          }
        ],
        "hints": [
          "Los costos dependen de contexto, momento y alcance.",
          "Una afirmación segura de la IA no sustituye cotizaciones ni requisitos."
        ]
      },
      {
        "id": "ordena-proyecto",
        "type": "sorting",
        "kicker": "Estrategia final",
        "scene": {
          "type": "workflow",
          "label": "Flujo integral del festival",
          "title": "De la necesidad a la propuesta",
          "items": [
            "Definir",
            "Recopilar",
            "Analizar",
            "Organizar",
            "Comunicar"
          ]
        },
        "prompt": "Ordena el flujo para que cada paso produzca la información necesaria para el siguiente.",
        "items": [
          {
            "id": "present",
            "label": "Presentar el plan y sus evidencias"
          },
          {
            "id": "collect",
            "label": "Recopilar preferencias y cotizaciones"
          },
          {
            "id": "define",
            "label": "Definir objetivo, límite y responsabilidades"
          },
          {
            "id": "organize",
            "label": "Organizar archivos y redactar acuerdos"
          },
          {
            "id": "analyze",
            "label": "Calcular costos y comparar opciones"
          }
        ],
        "initialOrder": [
          "collect",
          "present",
          "define",
          "organize",
          "analyze"
        ],
        "hints": [
          "No puedes recopilar información útil sin definir primero qué necesitas.",
          "La presentación comunica un plan que ya fue analizado y organizado."
        ]
      }
    ]
  }
];
