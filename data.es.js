// ─────────────────────────────────────────────────────────────
//  Tradução para o espanhol do que está em `data.js`.
//  O que faltar aqui aparece em português, então dá para publicar
//  um projeto novo antes de traduzir.
//
//    interface  textos fixos da página, pela frase em português
//    termos     tipos, prêmios, tecnologias e rótulos de links que se repetem
//    categorias nome de cada categoria, pelo id
//    projetos   textos de cada projeto, pelo id; `galeria` é a lista
//               de legendas, na mesma ordem do `data.js`
// ─────────────────────────────────────────────────────────────
window.PORTFOLIO_ES = {
  cargo: "Ingeniero de Software · Fullstack · Cloud · Ciberseguridad",
  local: "Foz do Iguaçu, Brasil",
  fotoLegenda: "En el Festival Iguassu Inova · Latinoware 2025, en Foz do Iguaçu.",
  bio: "Proyectos que construí entre aplicaciones web, seguridad, cloud, hardware y visión por computadora. Campeón de dos CTF en 2025: OAS Cyber Challenge Paraguay y Semana de Seguridad de Itaipu.",

  interface: {
    "Guilherme Narde · Projetos": "Guilherme Narde · Proyectos",
    "Projetos de Guilherme Narde da Lapa: aplicações web, segurança, cloud e visão computacional.": "Proyectos de Guilherme Narde da Lapa: aplicaciones web, seguridad, cloud y visión por computadora.",
    "Projetos": "Proyectos",
    "Contato": "Contacto",
    "Idioma": "Idioma",
    "Mapa com a rota pelos projetos em destaque": "Mapa con la ruta por los proyectos destacados",
    "Foto de Guilherme Narde da Lapa": "Foto de Guilherme Narde da Lapa",
    "Guilherme Narde da Lapa com o crachá do Festival Iguassu Inova": "Guilherme Narde da Lapa con la credencial del Festival Iguassu Inova",
    "siga a rota até os projetos": "sigue la ruta hasta los proyectos",
    "clique numa categoria": "haz clic en una categoría",
    "A rota continua: cada parada é um projeto. Abra um para ver o problema, a solução e a stack.": "La ruta continúa: cada parada es un proyecto. Abre uno para ver el problema, la solución y el stack.",
    "Filtrar projetos": "Filtrar proyectos",
    "Fim da rota. Gostou de algum projeto?": "Fin de la ruta. ¿Te gustó algún proyecto?",
    "Vamos conversar: escolha um dos canais abaixo.": "Hablemos: elige uno de los canales de abajo.",
    "Fechar": "Cerrar",
    "Ver foto maior": "Ver foto más grande",
    "Ver projetos": "Ver proyectos",
    "Ver projetos de": "Ver proyectos de",
    "Vídeo do projeto": "Video del proyecto",
    "Imagem do projeto": "Imagen del proyecto",
    "Código privado": "Código privado",
    "Ver detalhes": "Ver detalles",
    "Todos": "Todos"
  },

  termos: {
    "Pesquisa pessoal": "Investigación personal",
    "TCC · nota 9,5": "Tesis de grado · nota 9,5",
    "Engenharia de Software": "Ingeniería de Software",
    "Pessoal": "Personal",
    "CTF · OEA": "CTF · OEA",
    "1º lugar": "1.er lugar",
    "3º lugar": "3.er lugar",
    "Criptografia": "Criptografía",
    "Forense": "Forense",
    "Engenharia reversa": "Ingeniería inversa",
    "Visão computacional": "Visión por computadora",
    "Hardware embarcado": "Hardware embebido",
    "Código no GitHub": "Código en GitHub",
    "Premiação oficial (PDF)": "Premiación oficial (PDF)",
    "Ranking oficial": "Ranking oficial",
    "Ver online": "Ver en línea",
    "Front-end": "Front-end"
  },

  categorias: {
    seguranca: "Seguridad",
    ctf: "Competencias",
    ia: "IA y datos",
    hardware: "Hardware e IoT",
    cloud: "Cloud",
    fullstack: "Fullstack"
  },

  projetos: {
    ghostwave: {
      titulo: "GhostWave · Detección de personas por Wi-Fi",
      resumo: "Detecta la presencia y el movimiento de personas mediante la señal Wi-Fi, sin cámara, con dos placas ESP32 y los routers de la casa.",
      detalhes: "Cuando alguien se mueve, el cuerpo altera la forma en que la señal Wi-Fi se propaga por el ambiente. GhostWave lee el CSI (Channel State Information) de cada paquete en las placas ESP32, lo compara con el ambiente vacío aprendido en la calibración y decide en tiempo real si la habitación está quieta o si hay alguien caminando. En la prueba guiada, con fases alternadas de quedarse quieto y caminar, detectó la caminata el 97% del tiempo con un 4% de falsas alarmas.",
      pontos: [
        "Firmware en C (ESP-IDF) en las dos placas: intercambio de paquetes entre ellas, lectura de la señal de los routers y actualización inalámbrica firmada",
        "Puntaje de movimiento frente al ambiente vacío, con histéresis para decidir QUIETO o CAMINANDO",
        "Prueba guiada con etiquetas: 96% de exactitud balanceada, primera detección en cerca de 2,5 s",
        "Mapa web para celular y PC con habitaciones en vivo, memoria de la última posición y dirección (acercándose o alejándose)",
        "Visualizador en Python con puntaje de movimiento y mapa de calor de amplitud por subportadora"
      ],
      galeria: [
        "Visualizador de GhostWave reproduciendo una grabación real a 2×: la habitación quieta y, después, una persona caminando. El puntaje sube por encima del umbral y el mapa de amplitud se agita.",
        "Nadie se mueve: puntaje por debajo del umbral punteado y subportadoras estables.",
        "Persona caminando: puntaje muy por encima del umbral y el patrón de la señal deformándose.",
        "Informe de la prueba guiada en la línea de comandos, con la exactitud de cada fase y otras sensibilidades."
      ]
    },
    vuno: {
      titulo: "VunO · Orquestación de Vulnerabilidades",
      resumo: "Transforma una lista bruta de vulnerabilidades en un plan diario de corrección, priorizado por riesgo real. 3.er lugar en el hackathon del SBSeg 2025.",
      detalhes: "Los equipos de seguridad reciben miles de CVE y no logran corregir todo. VunO pasa los datos por un pipeline de cuatro etapas y entrega, cada día, las tareas que más reducen el riesgo, con un análisis escrito por un LLM que se ejecuta en la propia máquina. Obtuvo el 3.er lugar en el 3.er Hackathon del Programa Hackers do Bem, realizado en el XXV Simposio Brasileño de Ciberseguridad (SBSeg 2025), en Foz do Iguaçu, con un equipo de cinco personas.",
      pontos: [
        "ETL con deduplicación y estandarización de los datos de entrada",
        "Enriquecimiento de cada CVE con CISA KEV (explotadas en la práctica) y EPSS (probabilidad de explotación)",
        "Puntaje ponderado por CVSS, EPSS, KEV, criticidad del activo y antigüedad de la vulnerabilidad",
        "Análisis y plan diario generados por un LLM local (Ollama): ningún dato sale de la máquina",
        "CLI en Typer"
      ],
      galeria: [
        "Pipeline ejecutándose sobre un escaneo de ejemplo con CVE reales: elimina el duplicado, cruza con el catálogo CISA KEV (3 explotadas en la práctica) y busca el EPSS de cada CVE antes de calcular el puntaje.",
        "Plan del día: Log4Shell (CVE-2021-44228) aparece en primer lugar, con plazo de 24 horas, esfuerzo estimado y acción recomendada.",
        "Equipo VunO con la placa de 3.er lugar en el 3.er Hackathon del Programa Hackers do Bem, SBSeg 2025, Foz do Iguaçu."
      ]
    },
    oas: {
      resumo: "Campeón del desafío de ciberseguridad de la OEA en Paraguay.",
      detalhes: "Ejercicio de ciberseguridad promovido por la Organización de los Estados Americanos (OEA/CICTE) con el CERT-PY, el Ministerio de Tecnologías de la Información y Comunicación de Paraguay y hackrocks. Competí con el handle W4nd3r y terminé en 1.er lugar.",
      pontos: [
        "Criptografía: The Echo of the Bootsector",
        "Forense digital: Ghost Pixels",
        "Phishing: Ctrl+Phish",
        "Análisis de tráfico de red: The Ports Tower",
        "Ingeniería inversa: Fragmented Memory"
      ]
    },
    itaipu: {
      titulo: "CTF Semana de Seguridad de la Información 2025",
      resumo: "Campeón del CTF de la Semana de Seguridad de la Información, promovido por Itaipu Binacional e Itaipu Parquetec.",
      detalhes: "Competencia de 28 horas realizada del 10 al 12 de septiembre de 2025, en Foz do Iguaçu, que abarcó desde esteganografía hasta explotación de memoria. Terminé en 1.er lugar.",
      pontos: [
        "Esteganografía, ingeniería social y Wi-Fi hacking",
        "Forense digital, criptografía y web hacking",
        "OSINT, tecnología operacional (OT) e ingeniería inversa",
        "LLM prompt hacking y buffer overflow"
      ],
      galeria: ["Premiación del CTF en Itaipu Binacional, en septiembre de 2025."]
    },
    vaquimetro: {
      titulo: "Vaquímetro · Pesaje de ganado sin balanza",
      resumo: "Estimación del peso de bovinos en el campo, sin llevar el animal hasta la balanza. Tesis de grado aprobada con nota 9,5.",
      detalhes: "Pesar ganado exige llevar el animal hasta la balanza, lo que estresa al rebaño y cuesta tiempo. Vaquímetro estima el peso en el propio campo, combinando hardware embebido e IA. Fue mi trabajo final de la carrera de Ingeniería de Software, aprobado con nota 9,5.",
      pontos: [
        "Validado en campo de punta a punta, del hardware al software",
        "Trabajo final de la carrera de Ingeniería de Software, nota 9,5"
      ]
    },
    soc: {
      titulo: "Stack de monitoreo de seguridad",
      curto: "Monitoreo",
      resumo: "Central de detección y visualización de amenazas en un servidor Linux, montada para un cliente.",
      detalhes: "Implementación y configuración de un stack de seguridad open source: Wazuh recolecta y correlaciona eventos de los hosts, Suricata inspecciona el tráfico de red y Grafana reúne todo en paneles y alertas. El trabajo incluyó los diagramas de la arquitectura en la nube del cliente.",
      pontos: [
        "Wazuh como SIEM/XDR: recolección y correlación de eventos",
        "Suricata como IDS/IPS de red",
        "Paneles y alertas en Grafana",
        "Diagramas de arquitectura en la nube"
      ]
    },
    coffee: {
      resumo: "Sistema de pedidos para cafetería, desde una API serverless en Python hasta la tienda en Next.js.",
      detalhes: "Aplicación completa en dos partes: una API serverless en Python, con pruebas automatizadas, y un front-end en Next.js con TypeScript donde el cliente navega por el menú, arma el carrito y sigue sus pedidos.",
      pontos: [
        "API serverless en Python con pruebas automatizadas",
        "Catálogo con filtro por categoría, carrito e inicio de sesión",
        "Lista de pedidos y página de seguimiento por pedido"
      ],
      galeria: [
        "Menú con filtro por categoría (calientes, helados y cold brew) y botón para agregar al carrito.",
        "Inicio de sesión con Google o correo electrónico, con perfiles de cliente y de barista."
      ]
    },
    garagemthon: {
      titulo: "Garagemthon · Logística solidaria",
      resumo: "App que conecta ONG con voluntarios con vehículo para llevar donaciones a las víctimas de las inundaciones de Rio Grande do Sul, creada en equipo en un hackathon de Unilever.",
      detalhes: "Hecha durante las inundaciones de 2024 en Rio Grande do Sul. Las ONG registran pedidos de transporte de donaciones y los voluntarios se inscriben con sus vehículos. El sistema vincula cada pedido con un voluntario que tenga el medio de transporte adecuado y muestra todo en un mapa. Desarrollada en equipo durante el hackathon, con la app publicada y funcionando.",
      pontos: [
        "Registro de ONG, pedidos, voluntarios y vehículos",
        "Asignación de voluntarios a pedidos según el medio de transporte",
        "Mapa con las rutas bloqueadas de Rio Grande do Sul, para planificar el recorrido",
        "API tipada de punta a punta con tRPC y validación con Zod"
      ],
      galeria: [
        "ONG registradas, como la Cruz Roja y la Defensa Civil de RS, que pueden crear pedidos.",
        "Nuevo pedido: puntos de recolección y entrega, artículos y los medios de transporte aceptados, de auto a helicóptero.",
        "Mapa de las rutas con cambios en la circulación en Rio Grande do Sul."
      ]
    },
    sumo: {
      titulo: "Sitio de la competencia de robots sumo",
      curto: "Robots sumo",
      resumo: "Sitio oficial de una competencia de robótica sumo.",
      detalhes: "Desarrollado durante la pasantía en CTRL 3D, en Foz do Iguaçu, para difundir y organizar una competencia de robots sumo.",
      pontos: ["Desarrollado en Next.js", "Integrado con los sistemas de la empresa"]
    },
    blocos: {
      titulo: "Plataforma de programación en bloques",
      curto: "Programación en bloques",
      resumo: "Entorno al estilo Scratch para enseñar lógica de programación a niños.",
      detalhes: "Plataforma web creada en CTRL 3D para las clases de robótica: los niños arman programas encajando bloques, sin necesidad de escribir código.",
      pontos: ["Desarrollada en Next.js", "Pensada para las clases de robótica"]
    },
    parkinghub: {
      titulo: "ParkingHub · Gestión de estacionamiento",
      resumo: "Sistema web para administrar un estacionamiento: vehículos, conductores, entradas y salidas, y reglas de cobro.",
      detalhes: "Aplicación en Vue 3 con TypeScript que funciona en el navegador, incluso como PWA. El administrador registra marcas, modelos, vehículos y conductores, anota los movimientos de entrada y salida y configura el valor de la hora, la multa, el horario de funcionamiento, los descuentos y los lugares por tipo de vehículo.",
      pontos: [
        "Registro de marcas, modelos, vehículos y conductores con edición y eliminación",
        "Movimientos de entrada y salida por placa y CPF (documento brasileño) del conductor",
        "Configuración de cobro: valor de la hora, multa, descuentos y lugares para auto, moto y van",
        "Datos guardados en el propio navegador con IndexedDB",
        "Estado con Vuex y rutas con Vue Router"
      ],
      galeria: [
        "Registro de modelos por marca, con edición y eliminación.",
        "Registro de conductores (datos de ejemplo)."
      ]
    },
    facu: {
      titulo: "Trabajos de la facultad · Java y Angular",
      resumo: "Aplicaciones fullstack con API en Spring Boot y front-end en Angular, del modelado a la autenticación con JWT.",
      detalhes: "Colección de los trabajos prácticos de la carrera, uno por branch del repositorio: CRUD completos con API REST en Spring Boot y pantallas en Angular, autenticación con Spring Security y JWT y pruebas de front-end.",
      pontos: [
        "API REST en capas (controller, service, repository, DTO) con Spring Boot y JPA",
        "Inicio de sesión con Spring Security y token JWT, con filtro de autenticación y rutas protegidas",
        "Front-end en Angular con rutas, formularios y modales de registro y edición",
        "Pruebas de front-end con Jasmine y Karma"
      ]
    },
    clyde: {
      titulo: "Clyde · ETL con IA local",
      resumo: "Herramienta de línea de comandos que limpia, traduce y estandariza datos de investigación.",
      detalhes: "Pipeline de extracción y transformación de datos con etapas de limpieza, traducción, conversión de monedas y análisis por un LLM ejecutado localmente.",
      pontos: ["Extracción, limpieza, traducción y conversión de monedas", "Análisis por LLM local", "Pruebas unitarias"],
      galeria: ["Menú interactivo de Clyde: extraer, transformar, cargar, limpiar y analizar con IA."]
    },
    homelab: {
      resumo: "Raspberry Pi como servidor doméstico de red y automatización.",
      detalhes: "Servidor casero que protege la red y automatiza tareas del día a día.",
      pontos: ["Pi-hole filtrando el DNS de toda la red", "Flujos n8n que integran APIs y LLM, como un bot que recopila y resume noticias"]
    }
  }
};
