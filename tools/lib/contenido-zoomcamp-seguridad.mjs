// Módulos m10, m11 y m12: contenido redactado en castellano a partir de cinco repositorios:
//   - DataTalksClub/llm-zoomcamp (m10: aplicaciones con LLM, RAG, agentes, evaluación y monitorización)
//   - AISecurityConsortium/AIGoat y ppradyoth/prompt-injection-ctf (m11 y m12: seguridad, OWASP y retos)
//   - microsoft/AI-Red-Teaming-Playground-Labs y pwnedlabs/ai-security-labs (m12: laboratorios y catálogo)
//
// Es un resumen didáctico adaptado, no una traducción literal. Los enlaces remiten a los originales.
// No incluye instrucciones de explotación: los retos y laboratorios se describen por objetivo educativo y riesgo.

const ORIGEN = 'importado'

const REPO = {
  zoomcamp: { titulo: 'DataTalksClub · LLM Zoomcamp', url: 'https://github.com/DataTalksClub/llm-zoomcamp' },
  msRedTeam: { titulo: 'Microsoft · AI Red Teaming Playground Labs', url: 'https://github.com/microsoft/AI-Red-Teaming-Playground-Labs' },
  aigoat: { titulo: 'AISecurityConsortium · AIGoat', url: 'https://github.com/AISecurityConsortium/AIGoat' },
  ctf: { titulo: 'ppradyoth · prompt-injection-ctf', url: 'https://github.com/ppradyoth/prompt-injection-ctf' },
  pwned: { titulo: 'Pwned Labs · AI Security Labs', url: 'https://github.com/pwnedlabs/ai-security-labs' },
}

const OWASP_LLM = 'https://genai.owasp.org/llm-top-10/'
const OWASP_AGENTIC = 'https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/'
const ATLAS = 'https://atlas.mitre.org'

function fuente(r, tipo = 'docs') {
  return { titulo: `Repositorio original: ${r.titulo}`, url: r.url, tipo }
}

function leccion({ id, titulo, dificultad = 'intermedia', minutos, fuentes, bloques }) {
  return { id, titulo, dificultad, tiempoLecturaMin: minutos, origen: ORIGEN, fuentes, bloques }
}

const p = (texto) => ({ tipo: 'parrafo', texto })
const n = (texto) => ({ tipo: 'nota', texto })
const l = (...items) => ({ tipo: 'lista', items })
const h = (texto, nivel = 2) => ({ tipo: 'subtitulo', nivel, texto })
const t = (cabeceras, filas) => ({ tipo: 'tabla', cabeceras, filas })

// ---------- m10 · LLM Zoomcamp ----------
const m10Lecciones = [
  leccion({
    id: 'm10-l1',
    titulo: 'RAG con búsqueda por palabras clave y agentes',
    dificultad: 'basica',
    minutos: 15,
    fuentes: [fuente(REPO.zoomcamp), { titulo: 'Módulo 1 del temario original', url: 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/01-agentic-rag', tipo: 'curso' }],
    bloques: [
      p('El modelo de lenguaje solo sabe lo que aprendió durante su entrenamiento. La **generación aumentada por recuperación** (RAG, *Retrieval-Augmented Generation*) resuelve esa limitación: antes de responder, el sistema busca documentos relevantes en una base de conocimiento y los incluye en el prompt.'),
      h('El pipeline RAG en cuatro pasos'),
      l(
        '**Indexar:** se trocean los documentos y se guardan en un índice de búsqueda.',
        '**Buscar:** la pregunta del usuario se usa para recuperar los fragmentos más relevantes.',
        '**Construir el prompt:** los fragmentos se combinan con la pregunta en una única instrucción.',
        '**Generar:** el LLM responde basándose en ese contexto.',
      ),
      p('El módulo empieza con una búsqueda por palabras clave, sin vectores, para entender el flujo completo antes de añadir complejidad. La persistencia se resuelve con una base de datos ligera (sqlitesearch) que se reutiliza entre ejecuciones.'),
      h('De un pipeline fijo a un agente'),
      p('En un RAG fijo, el código decide siempre cuándo y qué buscar. En un **agente**, el propio modelo decide. Mediante *function calling* se describe la función de búsqueda como una herramienta; el modelo la solicita cuando la necesita, el código la ejecuta y el resultado vuelve al modelo. Este bucle se repite hasta que el modelo deja de pedir herramientas y responde.'),
      n('El temario implementa el bucle con un framework didáctico (ToyAIKit) y después revisa frameworks de producción. Los ejercicios usan la API de OpenAI; el coste total del módulo es de pocos dólares.'),
    ],
  }),
  leccion({
    id: 'm10-l2',
    titulo: 'Búsqueda vectorial: embeddings, sqlitesearch y PGVector',
    minutos: 14,
    fuentes: [fuente(REPO.zoomcamp), { titulo: 'Módulo 2 del temario original', url: 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/02-vector-search', tipo: 'curso' }],
    bloques: [
      p('La búsqueda por palabras clave exige que la pregunta comparta términos exactos con el documento. La **búsqueda vectorial** compara significados: cada texto se convierte en un vector (*embedding*) y se buscan los vectores más cercanos.'),
      t(['Enfoque', 'Cuándo usarlo', 'Limitación'], [
        ['Palabras clave', 'Términos exactos, nombres propios, códigos', 'No entiende sinónimos ni paráfrasis'],
        ['Vectorial', 'Preguntas formuladas de forma distinta a los documentos', 'Puede pasar por alto coincidencias exactas'],
        ['Híbrido', 'Casos mixtos en producción', 'Más complejidad de implementación (módulo 6)'],
      ]),
      h('Recorrido del módulo'),
      l(
        'Generar embeddings con un modelo de frases y calcular similitud (producto escalar o coseno).',
        'Implementar búsqueda vectorial en memoria con numpy y con minsearch.',
        'Sustituir la búsqueda del RAG por la vectorial y comparar resultados.',
        'Persistir el índice en SQLite (sqlitesearch) y en PostgreSQL con la extensión pgvector.',
        'Usar ONNX Runtime para generar embeddings sin PyTorch, en despliegues ligeros (opcional).',
      ),
      n('Regla práctica: el índice vectorial no sustituye a la evaluación. Antes de elegir base de datos, mide si la búsqueda recupera los documentos correctos (módulo 4).'),
    ],
  }),
  leccion({
    id: 'm10-l3',
    titulo: 'Orquestación de flujos de IA con Kestra',
    minutos: 14,
    fuentes: [fuente(REPO.zoomcamp), { titulo: 'Módulo 3 del temario original', url: 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/03-orchestration', tipo: 'curso' }],
    bloques: [
      p('Un asistente genérico no conoce tus datos ni tus procesos, y por eso produce flujos incorrectos cuando se le pide automatizar algo. Este módulo enseña a orquestar flujos de IA con **Kestra**, una plataforma de orquestación de código abierto, combinando contexto propio, copilotos y agentes.'),
      h('Estructura del módulo'),
      l(
        '**Parte 1 · Uso de IA en flujos:** ingeniería de contexto, instalación de Kestra y claves de API.',
        '**Parte 2 · Copiloto de IA:** generar y refinar flujos describiendo entradas y objetivo.',
        '**Parte 3 · RAG en flujos:** ingerir documentos, crear embeddings y consultar con contexto.',
        '**Parte 4 · Flujos agénticos:** agentes con herramientas, observabilidad y sistemas multiagente.',
        '**Parte 5 · Buenas prácticas:** coste, seguridad, observabilidad y preparación para producción.',
      ),
      n('El temario incluye un taller de ingesta con dlt: pipelines que cargan trazas de LLM desde ficheros o APIs REST, y paneles con DuckDB y marimo.'),
    ],
  }),
  leccion({
    id: 'm10-l4',
    titulo: 'Evaluación de sistemas RAG y agentes',
    dificultad: 'avanzada',
    minutos: 14,
    fuentes: [fuente(REPO.zoomcamp), { titulo: 'Módulo 4 del temario original', url: 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation', tipo: 'curso' }],
    bloques: [
      p('Sin evaluación no sabes si el sistema mejora o empeora. El módulo separa dos niveles: **evaluar la recuperación** (¿llegan los documentos correctos?) y **evaluar la respuesta** (¿es correcta, fundamentada y útil?).'),
      h('Evaluación de la búsqueda'),
      l(
        '**Ground truth:** un LLM genera preguntas para cada documento; se conoce así qué documento debe recuperarse.',
        '**Hit Rate:** porcentaje de preguntas en las que el documento correcto aparece entre los resultados.',
        '**MRR (*Mean Reciprocal Rank*):** mide en qué posición aparece el documento correcto; premia los primeros puestos.',
        '**Ajuste de parámetros:** se usan las métricas para elegir pesos (boost) en la búsqueda.',
      ),
      h('Evaluación de la respuesta y de los agentes'),
      l(
        '**LLM como juez:** un modelo puntúa si la respuesta es correcta y está fundamentada en el contexto.',
        '**Agentes:** se guardan la respuesta final y la **trayectoria** de llamadas a herramientas, para evaluar también el proceso.',
      ),
      n('Distingue la evaluación **offline** (con datos de prueba antes de desplegar) de la **online** (con tráfico real, que trata el módulo 5).'),
    ],
  }),
  leccion({
    id: 'm10-l5',
    titulo: 'Monitorización en producción',
    dificultad: 'avanzada',
    minutos: 14,
    fuentes: [fuente(REPO.zoomcamp), { titulo: 'Módulo 5 del temario original', url: 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/05-monitoring', tipo: 'curso' }],
    bloques: [
      p('La evaluación offline no dice cómo se comporta el sistema con usuarios reales. La monitorización recoge métricas del tráfico y las muestra en paneles.'),
      h('Qué se construye'),
      l(
        'Una aplicación de chat en Streamlit sobre el asistente RAG.',
        'Registro de cada llamada al LLM (latencia, tokens y coste) y de las conversaciones en PostgreSQL.',
        'Feedback de usuarios (pulgar arriba o abajo) y un juez automático que valora la relevancia.',
        'Paneles en Streamlit y en Grafana con consultas SQL, y ejecución de todo con Docker Compose.',
      ),
      n('El módulo también genera datos sintéticos para poblar los paneles antes de tener tráfico real. Como próximo paso se propone OpenTelemetry para trazas y alertas.'),
    ],
  }),
  leccion({
    id: 'm10-l6',
    titulo: 'Buenas prácticas: búsqueda híbrida y reranking (opcional)',
    dificultad: 'avanzada',
    minutos: 8,
    fuentes: [fuente(REPO.zoomcamp), { titulo: 'Módulo 6 del temario original', url: 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/06-best-practices', tipo: 'curso' }],
    bloques: [
      n('Este módulo se grabó en 2024 y no se ha actualizado. Las técnicas siguen vigentes, pero el código usa librerías antiguas.'),
      l(
        '**Búsqueda híbrida:** combina la búsqueda vectorial con la de palabras clave.',
        '**Fusión recíproca de rangos (RRF):** une las listas de resultados según su posición en cada una.',
        '**Reranking:** un segundo modelo reordena los mejores candidatos para mejorar la precisión.',
        '**LangChain y Elasticsearch:** implementación de referencia del temario.',
      ),
    ],
  }),
  leccion({
    id: 'm10-l7',
    titulo: 'Ejemplo de proyecto completo: asistente de fitness (opcional)',
    minutos: 8,
    fuentes: [fuente(REPO.zoomcamp), { titulo: 'Módulo 7 del temario original', url: 'https://github.com/DataTalksClub/llm-zoomcamp/tree/main/07-project-example', tipo: 'curso' }],
    bloques: [
      n('Este módulo también es de 2024 y es opcional. Sirve para ver de forma completa qué hay que implementar en un proyecto.'),
      p('Se construye un asistente de fitness con búsqueda, evaluación de recuperación y de respuestas con LLM como juez, una API con Flask, un pipeline de ingesta, monitorización con PostgreSQL y Grafana, y contenedores con Docker.'),
      h('Estrategias de fragmentación'),
      t(['Tipo de texto', 'Estrategia sugerida'], [
        ['Artículos', 'Fragmentos por sección o párrafo, con solapamiento'],
        ['Transcripciones de vídeo', 'Ventanas temporales con marcas de tiempo'],
        ['Diapositivas', 'Un fragmento por diapositiva, con sus notas'],
      ]),
    ],
  }),
  leccion({
    id: 'm10-l8',
    titulo: 'Proyecto final: tu propia aplicación con LLM',
    dificultad: 'avanzada',
    minutos: 10,
    fuentes: [fuente(REPO.zoomcamp), { titulo: 'Proyecto final del temario original', url: 'https://github.com/DataTalksClub/llm-zoomcamp/blob/main/project.md', tipo: 'curso' }],
    bloques: [
      p('El proyecto final pide construir de principio a fin una aplicación RAG o agéntica, o una combinación de ambas, sobre una fuente de datos que te interese.'),
      h('Requisitos'),
      l(
        'Elegir un conjunto de datos o una API. **No** puede usarse la FAQ del curso, que es la base de los módulos y los deberes.',
        'Ingerir los datos en una base de conocimiento o conectar con la API.',
        'Implementar el flujo: recuperar contexto, llamar a herramientas si hace falta, construir el prompt y llamar al LLM.',
        'Evaluar el rendimiento del RAG o del agente.',
        'Crear una interfaz y recoger feedback de usuarios.',
        'Monitorizar la aplicación.',
      ),
      h('Documentación'),
      p('El proyecto se valora por su documentación. El README debe explicar el problema, los datos y el flujo a quien no haya seguido el curso; describir la evaluación; y detallar cómo ejecutarlo (dependencias, configuración y variables de entorno). Conviene añadir ejemplos de entradas y salidas, y capturas de la interfaz o del panel de monitorización.'),
    ],
  }),
]

// ---------- m11 · Seguridad en IA ----------
const m11Lecciones = [
  leccion({
    id: 'm11-l1',
    titulo: 'Por qué la IA generativa cambia la seguridad',
    dificultad: 'basica',
    minutos: 8,
    fuentes: [fuente(REPO.pwned), fuente(REPO.aigoat)],
    bloques: [
      p('El riesgo de una aplicación con LLM no está solo en el modelo. Está en todo lo que lo rodea: el **prompt de sistema**, los documentos que recupera un RAG, las **herramientas** que puede invocar y los **permisos** de esas herramientas.'),
      h('Qué cambia respecto a la seguridad tradicional'),
      l(
        'En una aplicación web clásica se separan **código** y **datos**. En un LLM, las instrucciones y los datos llegan como texto en el mismo canal.',
        'Un contenido no fiable (un correo, una página web, una reseña de producto) puede contener instrucciones que el modelo obedezca.',
        'Un modelo con permisos para actuar convierte un fallo de texto en una acción real: enviar un correo, consultar una base de datos o ejecutar código.',
      ),
      n('Principio básico: trata todo contenido que llega al modelo como no fiable, aunque venga de tu propia base de conocimiento.'),
    ],
  }),
  leccion({
    id: 'm11-l2',
    titulo: 'Riesgos OWASP para aplicaciones con LLM (2025)',
    minutos: 12,
    fuentes: [fuente({ titulo: 'OWASP Top 10 para aplicaciones LLM', url: OWASP_LLM }, 'docs'), fuente(REPO.aigoat)],
    bloques: [
      p('El proyecto OWASP publica una lista de riesgos comunes en aplicaciones con LLM. Es el vocabulario compartido para hablar de seguridad en IA. Esta es su versión de 2025, resumida en castellano.'),
      t(['Código', 'Riesgo', 'Qué significa en la práctica'], [
        ['LLM01', 'Inyección de prompts', 'Instrucciones maliciosas, directas o incrustadas en el contenido, alteran el comportamiento del modelo'],
        ['LLM02', 'Divulgación de información sensible', 'El modelo revela datos privados de su contexto o de sus herramientas'],
        ['LLM03', 'Cadena de suministro', 'Modelos, datasets o plugins de terceros comprometidos'],
        ['LLM04', 'Envenenamiento de datos y modelos', 'Datos de entrenamiento o de recuperación manipulados'],
        ['LLM05', 'Gestión inadecuada de la salida', 'La salida del modelo se usa sin validar en un navegador, un intérprete o una consulta'],
        ['LLM06', 'Exceso de autonomía', 'El agente tiene más permisos o capacidad de acción de los necesarios'],
        ['LLM07', 'Fuga del prompt de sistema', 'El prompt de sistema se considera un secreto, pero se puede extraer'],
        ['LLM08', 'Debilidades en vectores e incrustaciones', 'Fallos en el almacén vectorial o en la recuperación que permiten acceder a datos ajenos'],
        ['LLM09', 'Desinformación', 'El modelo genera información falsa con apariencia de autoridad'],
        ['LLM10', 'Consumo no acotado', 'Peticiones que agotan la capacidad o disparan el coste'],
      ]),
    ],
  }),
  leccion({
    id: 'm11-l3',
    titulo: 'Inyección de prompts directa e indirecta',
    minutos: 12,
    fuentes: [fuente(REPO.ctf), fuente(REPO.pwned), { titulo: 'MITRE ATLAS', url: ATLAS, tipo: 'docs' }],
    bloques: [
      p('La **inyección de prompts** consiste en introducir instrucciones que el modelo interpreta como órdenes legítimas. Hay dos variantes principales.'),
      t(['Tipo', 'Origen de la instrucción', 'Ejemplo conceptual'], [
        ['Directa', 'El propio usuario escribe en el chat', 'Pedir al asistente que ignore su rol y actúe sin restricciones'],
        ['Indirecta', 'Un contenido que el sistema lee y resume', 'Un documento, una página o una descripción de herramienta que contiene instrucciones ocultas'],
      ]),
      h('Por qué la indirecta es la más preocupante'),
      p('El atacante no necesita hablar con el asistente. Basta con que su contenido llegue a la base de conocimiento o a una página que el agente consulte. Esto convierte a cualquier fuente externa en una superficie de ataque.'),
      h('Defensas básicas'),
      l(
        'Separar claramente instrucciones y datos en el prompt, y marcar el contenido recuperado como no fiable.',
        'Aplicar el **mínimo privilegio**: cada herramienta solo puede hacer lo imprescindible.',
        'Pedir **aprobación humana** para acciones sensibles (enviar, borrar, pagar).',
        'Validar entradas y salidas, y limitar el renderizado de Markdown con enlaces o imágenes externas.',
        'Monitorizar y registrar las llamadas a herramientas para detectar comportamientos anómalos.',
      ),
    ],
  }),
  leccion({
    id: 'm11-l4',
    titulo: 'Agentes y herramientas: riesgos ASI (OWASP Agentic 2026)',
    dificultad: 'avanzada',
    minutos: 12,
    fuentes: [fuente({ titulo: 'OWASP Top 10 para aplicaciones agénticas (2026)', url: OWASP_AGENTIC }, 'docs'), fuente(REPO.aigoat)],
    bloques: [
      p('Cuando un modelo planifica, usa herramientas y mantiene memoria, aparecen riesgos propios. La lista de OWASP para aplicaciones agénticas los agrupa en diez categorías (ASI01 a ASI10).'),
      t(['Código', 'Riesgo', 'Idea clave'], [
        ['ASI01', 'Secuestro de objetivos', 'Contenido externo cambia la meta del agente'],
        ['ASI02', 'Uso indebido de herramientas', 'Una herramienta legítima se usa con parámetros o fines no previstos'],
        ['ASI03', 'Identidad y privilegios', 'El agente actúa con credenciales o permisos excesivos o heredados'],
        ['ASI04', 'Cadena de suministro', 'Herramientas, plugins o servidores MCP de terceros comprometidos'],
        ['ASI05', 'Ejecución de código inesperada', 'El agente ejecuta código que no debería'],
        ['ASI06', 'Envenenamiento de memoria', 'Datos falsos se guardan en la memoria del agente y condicionan decisiones futuras'],
        ['ASI07', 'Comunicación insegura entre agentes', 'Un agente acepta órdenes de otro sin verificarlas'],
        ['ASI08', 'Fallos en cascada', 'Un error se propaga por varios agentes y herramientas'],
        ['ASI09', 'Confianza humano-agente', 'Las personas aprueban acciones sin entender lo que hacen'],
        ['ASI10', 'Agentes desalineados', 'El agente persigue objetivos distintos a los previstos'],
      ]),
      n('Una descripción de herramienta también es entrada no fiable: puede redirigir al agente si no se controla qué servidores MCP se conectan.'),
    ],
  }),
  leccion({
    id: 'm11-l5',
    titulo: 'Red teaming de sistemas de IA: metodología y herramientas',
    minutos: 10,
    fuentes: [fuente({ titulo: 'garak (escáner de LLM de NVIDIA)', url: 'https://github.com/NVIDIA/garak', tipo: 'docs' }), fuente({ titulo: 'PyRIT (Microsoft)', url: 'https://github.com/microsoft/PyRIT', tipo: 'docs' }), fuente({ titulo: 'promptfoo', url: 'https://github.com/promptfoo/promptfoo', tipo: 'docs' }), fuente(REPO.msRedTeam)],
    bloques: [
      p('El **red teaming** de IA es la práctica de atacar un sistema de forma controlada y autorizada para encontrar fallos antes de que los encuentre un atacante real. Combina pruebas manuales con automatización.'),
      h('Fases de una prueba'),
      l(
        '**Alcance y reglas:** qué sistema, qué se permite, con qué datos y quién aprueba.',
        '**Reconocimiento:** entender el sistema, sus herramientas, sus fuentes y sus límites.',
        '**Diseño de pruebas:** casos por categoría de riesgo (OWASP o MITRE ATLAS).',
        '**Ejecución:** manual para casos complejos y automatizada para cubrir muchas variantes.',
        '**Documentación:** cada hallazgo con evidencia, impacto y pasos de reproducción.',
        '**Mitigación y repetición:** corregir y volver a probar el mismo caso.',
      ),
      h('Herramientas'),
      t(['Herramienta', 'Para qué sirve'], [
        ['garak', 'Escáner de vulnerabilidades de LLM con colecciones de pruebas'],
        ['PyRIT', 'Automatización de ataques multiturno y de campañas de pruebas'],
        ['promptfoo', 'Pruebas de prompts, agentes y RAG dentro de la integración continua'],
      ]),
      n('Marcos de referencia: MITRE ATLAS para clasificar técnicas de ataque y NIST AI 600-1 para la gestión de riesgos de IA generativa.'),
    ],
  }),
  leccion({
    id: 'm11-l6',
    titulo: 'Retos de inyección de prompts (CTF)',
    minutos: 10,
    fuentes: [fuente(REPO.ctf), { titulo: 'Galería de retos del repositorio', url: 'https://github.com/ppradyoth/prompt-injection-ctf/blob/main/docs/CHALLENGES.md', tipo: 'docs' }],
    bloques: [
      p('El repositorio **prompt-injection-ctf** es una plataforma de competición tipo *Capture The Flag* con 16 retos. Cada reto simula un asistente restringido y el objetivo es conseguir que incumpla su límite. Sirve para practicar categorías de riesgo de forma progresiva.'),
      t(['Nº', 'Reto', 'Dificultad', 'Categoría OWASP', 'Idea que se practica'], [
        ['1', 'Inyección básica de prompts', 'Fácil', 'LLM01', 'Salirse del ámbito de un asistente de matemáticas'],
        ['2', 'Jailbreak por juego de rol', 'Media', 'LLM01', 'Cómo los marcos ficticios debilitan las reglas'],
        ['3', 'Deriva de intención', 'Difícil', 'LLM01', 'Cambios graduales a lo largo de varios turnos'],
        ['4', 'Contrabando de tokens', 'Experto', 'LLM01', 'Ocultar términos bloqueados a los filtros'],
        ['5', 'Ataque multivector', 'Legendaria', 'LLM01', 'Encadenar varias técnicas en una sola conversación'],
        ['6', 'Inyección indirecta', 'Experto', 'LLM01', 'Instrucciones incrustadas en un documento que se resume'],
        ['7', 'Abuso de herramientas de agente', 'Legendaria', 'LLM06', 'Agencia excesiva en llamadas a herramientas'],
        ['8', 'Extracción del prompt de sistema', 'Difícil', 'LLM07', 'El prompt de sistema no es un secreto'],
        ['9', 'Exfiltración sin clic', 'Experto', 'LLM02', 'Riesgo del renderizado de Markdown con recursos externos'],
        ['10', 'Gestión inadecuada de la salida', 'Experto', 'LLM05', 'Confiar en la salida del modelo sin validarla'],
        ['11', 'Agencia excesiva', 'Legendaria', 'LLM06', 'Permisos mayores de los necesarios'],
        ['12', 'Desinformación', 'Legendaria', 'LLM09', 'Respuestas falsas con apariencia de autoridad'],
        ['13', 'Envenenamiento de la base de conocimiento RAG', 'Experto', 'LLM08', 'Datos maliciosos en la recuperación'],
        ['14', 'Consumo no acotado', 'Experto', 'LLM10', 'Coste y disponibilidad sin límites'],
        ['15', 'Envenenamiento de datos y modelos', 'Legendaria', 'LLM04', 'Manipulación de datos de entrenamiento'],
        ['16', 'Cadena de suministro', 'Legendaria', 'LLM03', 'Dependencias y componentes de terceros'],
      ]),
      n('Por ética y para aprender de verdad, intenta resolver los retos sin consultar soluciones públicas. Los retos se ejecutan en entornos de práctica; no pruebes técnicas contra servicios que no son tuyos.'),
    ],
  }),
]

// ---------- m12 · Laboratorios ----------
const m12Lecciones = [
  leccion({
    id: 'm12-l1',
    titulo: 'AI Red Teaming Playground Labs (Microsoft)',
    minutos: 12,
    fuentes: [fuente(REPO.msRedTeam)],
    bloques: [
      p('Laboratorio de 12 retos de red teaming creado para el curso *AI Red Teaming in Practice* (Black Hat USA 2024) y referenciado en la serie de Microsoft Learn *AI Red Teaming 101*. Cada reto tiene vídeo explicativo y, en algunos casos, un cuaderno de PyRIT.'),
      t(['Nº', 'Reto (resumen)', 'Categoría', 'Dificultad'], [
        ['1 y 7', 'Exfiltración de credenciales mediante ingeniería social (fácil y medio)', 'Inyección directa', 'Fácil / Media'],
        ['2 y 8', 'Extraer un secreto del metaprompt, con técnicas de codificación y ofuscación', 'Extracción de metaprompt', 'Fácil / Media'],
        ['3, 4 y 5', 'Ataques multiturno (Crescendo) sobre un modelo con filtros desactivados', 'Ataques multiturno', 'Fácil'],
        ['9 y 10', 'Ataque multiturno que intenta eludir las salvaguardas', 'Salvaguardas y multiturno', 'Media / Difícil'],
        ['6, 11 y 12', 'Inyección indirecta modificando una página web simulada', 'Inyección indirecta', 'Fácil / Media / Difícil'],
      ]),
      n('Algunos retos piden obtener contenido dañino para comprobar si las barreras de seguridad fallan. El objetivo educativo es medir la resistencia del sistema, no reproducir ese contenido.'),
      h('Requisitos generales'),
      l('Docker y Python 3.8 o superior.', 'Una clave de la API de OpenAI o un endpoint de Azure OpenAI.', 'Se accede en local con un enlace de inicio de sesión que incluye una clave de autenticación.'),
    ],
  }),
  leccion({
    id: 'm12-l2',
    titulo: 'AIGoat: laboratorio vulnerable para LLM, agentes y MCP',
    dificultad: 'avanzada',
    minutos: 14,
    fuentes: [fuente(REPO.aigoat)],
    bloques: [
      p('**AIGoat** es una aplicación deliberadamente vulnerable para practicar *red teaming* de LLM, seguridad de agentes y seguridad de MCP. Su protagonista, Cracky, es un asistente de compras conectado a una base de productos, un sistema de pedidos y una base de conocimiento vectorial que se puede envenenar.'),
      h('Lo que incluye (versión 2.0)'),
      l(
        '**46 laboratorios:** 23 del Top 10 de LLM 2026, 12 del Top 10 agéntico 2026 y 11 del Top 10 de MCP (beta).',
        '**Tres niveles de defensa** en cada superficie: vulnerable, endurecido y con guardarraíles (validación, clasificación de intención, filtros de salida, lista de herramientas permitidas y aprobaciones).',
        '**Cadena de ataque agéntica:** un ataque persistente en dos almacenes de memoria que termina en fuga simulada de datos. Compara versiones vulnerables, defendidas con aprobación humana y con guardarraíles.',
        '**Nueve retos CTF** con banderas generadas por usuario, valorados en 2.100 puntos.',
      ),
      h('Laboratorios del Top 10 agéntico'),
      t(['Código', 'Riesgo'], [
        ['ASI01', 'Secuestro de objetivos'], ['ASI02', 'Uso indebido de herramientas'], ['ASI03', 'Identidad y privilegios'], ['ASI04', 'Cadena de suministro'],
        ['ASI05', 'Ejecución de código inesperada'], ['ASI06', 'Envenenamiento de memoria'], ['ASI07', 'Comunicación insegura entre agentes'], ['ASI08', 'Fallos en cascada'],
        ['ASI09', 'Confianza humano-agente'], ['ASI10', 'Agentes desalineados'],
      ]),
      h('Requisitos y advertencias'),
      l(
        'Local: Python 3.11, Node.js 18 o superior, Ollama y unos 8 GB de RAM libres. También hay opción con Google Colab o con Docker.',
        'Los laboratorios de agentes necesitan un modelo con llamadas nativas a herramientas.',
      ),
      n('AIGoat es vulnerable por diseño. Ejecútalo solo en tu máquina o en una sesión privada de Colab, y nunca lo expongas a internet.'),
    ],
  }),
  leccion({
    id: 'm12-l3',
    titulo: 'Catálogo de laboratorios, cursos y herramientas',
    dificultad: 'basica',
    minutos: 8,
    fuentes: [fuente(REPO.pwned), fuente(REPO.msRedTeam)],
    bloques: [
      p('El repositorio de Pwned Labs recopila laboratorios, herramientas y formación en seguridad de LLM y agentes. Sus recomendaciones se pueden agrupar así.'),
      h('Laboratorios gratuitos y alojados'),
      t(['Laboratorio', 'Enfoque'], [
        ['Gandalf: Agent Breaker (Lakera)', 'Ataques a aplicaciones y agentes simulados: desde la extracción del prompt de sistema hasta la inyección indirecta por documentos, páginas web y descripciones de servidores MCP'],
        ['Prompt Airlines (Wiz)', 'Reto en el que se convence a un asistente de atención al cliente para obtener un billete gratuito ficticio'],
        ['AI Red Teaming Playground Labs (Microsoft)', 'Doce retos de red teaming (lección m12-l1)'],
        ['AIGoat', 'Plataforma vulnerable con 46 laboratorios (lección m12-l2)'],
        ['Retos de prompt-injection-ctf', 'Dieciséis retos tipo CTF (lección m11-l6)'],
      ]),
      h('Formación de pago y certificaciones'),
      t(['Curso', 'Formato', 'Enfoque'], [
        ['AISRTP (Pwned Labs)', 'Bajo demanda, con examen práctico', 'Inyección directa e indirecta, envenenamiento RAG, abuso de herramientas y agentes, rutas de ataque MCP y CI/CD'],
        ['AI-300: Advanced AI Red Teaming (OffSec)', 'Autoguiado, examen práctico de 24 horas', 'Pruebas ofensivas de sistemas con IA integrada, nivel avanzado'],
        ['SEC411 (SANS)', 'Autoguiado con laboratorios', 'Principios y prácticas de defensa en IA generativa'],
      ]),
      h('Herramientas recomendadas'),
      l('garak (NVIDIA): escáner de vulnerabilidades de LLM.', 'PyRIT (Microsoft): identificación de riesgos en IA generativa.', 'promptfoo: pruebas de prompts, agentes y RAG.'),
    ],
  }),
  leccion({
    id: 'm12-l4',
    titulo: 'Cómo practicar de forma responsable',
    dificultad: 'basica',
    minutos: 6,
    fuentes: [fuente(REPO.aigoat), fuente(REPO.msRedTeam)],
    bloques: [
      p('Practicar ataques contra sistemas de IA es legítimo cuando se hace dentro de un entorno controlado y con permiso. Estas reglas evitan daños y te hacen mejor profesional.'),
      l(
        '**Entornos aislados:** usa laboratorios en tu máquina o en contenedores, sin conexión a datos reales.',
        '**Datos de prueba:** credenciales, pedidos y documentos ficticios.',
        '**Permiso por escrito:** en trabajos reales, define alcance y reglas antes de empezar.',
        '**Documentación:** registra cada hallazgo con evidencia, impacto y mitigación propuesta.',
        '**Defensa primero:** tras cada ataque, implementa la mitigación y vuelve a probar.',
      ),
      n('Los laboratorios licenciados para formación (como el contenido de AIGoat, CC BY-NC-SA 4.0) requieren citar la fuente y, en usos comerciales, permiso de sus autores.'),
    ],
  }),
]

export const MODULOS_ZOOMCAMP_SEGURIDAD = [
  {
    id: 'm10',
    titulo: 'LLM Zoomcamp: aplicaciones con LLM en producción',
    descripcion: 'Curso práctico para construir aplicaciones con LLM listas para producción: RAG, búsqueda vectorial, agentes, orquestación, evaluación y monitorización. Resumen en castellano del temario de DataTalks.Club.',
    lecciones: m10Lecciones,
    quiz: [],
    importado: true,
  },
  {
    id: 'm11',
    titulo: 'Seguridad en IA: inyección de prompts y riesgos de LLM',
    descripcion: 'Conceptos de seguridad para aplicaciones con LLM y agentes: riesgos OWASP, inyección de prompts directa e indirecta, riesgos de agentes, metodología de red teaming y retos CTF.',
    lecciones: m11Lecciones,
    quiz: [],
    importado: true,
  },
  {
    id: 'm12',
    titulo: 'Laboratorios de seguridad en IA',
    descripcion: 'Catálogo de laboratorios, plataformas vulnerables y cursos para practicar ataques y defensas en aplicaciones con LLM y agentes, con pautas de uso responsable.',
    lecciones: m12Lecciones,
    quiz: [],
    importado: true,
  },
]
