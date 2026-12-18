// ─────────────────────────────────────────────────────────────
//  Tradução para o inglês do que está em `data.js`.
//  Mesma estrutura do `data.es.js`; o que faltar aparece em português.
// ─────────────────────────────────────────────────────────────
window.PORTFOLIO_EN = {
  cargo: "Software Engineer · Fullstack · Cloud · Cybersecurity",
  local: "Foz do Iguaçu, Brazil",
  fotoLegenda: "At Festival Iguassu Inova · Latinoware 2025, in Foz do Iguaçu.",
  bio: "Projects I have built across web applications, security, cloud, hardware and computer vision. Winner of two CTFs in 2025: OAS Cyber Challenge Paraguay and Itaipu's Security Week.",

  interface: {
    "Guilherme Narde · Projetos": "Guilherme Narde · Projects",
    "Projetos de Guilherme Narde da Lapa: aplicações web, segurança, cloud e visão computacional.": "Projects by Guilherme Narde da Lapa: web applications, security, cloud and computer vision.",
    "Projetos": "Projects",
    "Contato": "Contact",
    "Idioma": "Language",
    "Mapa com a rota pelos projetos em destaque": "Map with the route through the featured projects",
    "Foto de Guilherme Narde da Lapa": "Photo of Guilherme Narde da Lapa",
    "Guilherme Narde da Lapa com o crachá do Festival Iguassu Inova": "Guilherme Narde da Lapa wearing the Festival Iguassu Inova badge",
    "siga a rota até os projetos": "follow the route to the projects",
    "clique numa categoria": "click a category",
    "A rota continua: cada parada é um projeto. Abra um para ver o problema, a solução e a stack.": "The route goes on: each stop is a project. Open one to see the problem, the solution and the stack.",
    "Filtrar projetos": "Filter projects",
    "Fim da rota. Gostou de algum projeto?": "End of the route. Did a project catch your eye?",
    "Vamos conversar: escolha um dos canais abaixo.": "Let's talk: pick one of the channels below.",
    "Fechar": "Close",
    "Ver foto maior": "View larger photo",
    "Ver projetos": "View projects",
    "Ver projetos de": "View projects in",
    "Vídeo do projeto": "Video of the project",
    "Imagem do projeto": "Image of the project",
    "Código privado": "Private code",
    "Ver detalhes": "View details",
    "Todos": "All"
  },

  termos: {
    "Pesquisa pessoal": "Personal research",
    "TCC · nota 9,5": "Final thesis · grade 9.5/10",
    "Engenharia de Software": "Software Engineering",
    "Pessoal": "Personal",
    "CTF · OEA": "CTF · OAS",
    "1º lugar": "1st place",
    "3º lugar": "3rd place",
    "Criptografia": "Cryptography",
    "Forense": "Forensics",
    "Engenharia reversa": "Reverse engineering",
    "Visão computacional": "Computer vision",
    "Hardware embarcado": "Embedded hardware",
    "Código no GitHub": "Code on GitHub",
    "Premiação oficial (PDF)": "Official awards (PDF)",
    "Ranking oficial": "Official ranking",
    "Ver online": "View live",
    "Front-end": "Front end"
  },

  categorias: {
    seguranca: "Security",
    ctf: "Competitions",
    ia: "AI and data",
    hardware: "Hardware and IoT",
    cloud: "Cloud",
    fullstack: "Fullstack"
  },

  projetos: {
    ghostwave: {
      titulo: "GhostWave · Detecting people over Wi-Fi",
      resumo: "Detects people's presence and movement from the Wi-Fi signal, with no camera, using two ESP32 boards and the home routers.",
      detalhes: "When someone moves, their body changes how the Wi-Fi signal spreads through the space. GhostWave reads the CSI (Channel State Information) of each packet on the ESP32 boards, compares it with the empty room learned during calibration and decides in real time whether the room is still or someone is walking. In the guided test, alternating between standing still and walking, it detected walking 97% of the time with 4% false alarms.",
      pontos: [
        "C firmware (ESP-IDF) on both boards: packet exchange between them, router signal readings and signed over-the-air updates",
        "Movement score against the empty room, with hysteresis to decide between STILL and WALKING",
        "Guided test with labels: 96% balanced accuracy, first detection in about 2.5 s",
        "Web map for phone and PC with live rooms, last known position and direction (approaching or moving away)",
        "Python viewer with movement score and amplitude heat map per subcarrier"
      ],
      galeria: [
        "GhostWave viewer replaying a real recording at 2×: the room is still, then a person walks. The score rises above the threshold and the amplitude map stirs.",
        "Nobody moving: score below the dashed threshold and stable subcarriers.",
        "Person walking: score far above the threshold and the signal pattern distorting.",
        "Guided test report on the command line, with the accuracy of each phase and other sensitivities."
      ]
    },
    vuno: {
      titulo: "VunO · Vulnerability Orchestration",
      resumo: "Turns a raw list of vulnerabilities into a daily remediation plan, prioritized by real risk. 3rd place in the SBSeg 2025 hackathon.",
      detalhes: "Security teams receive thousands of CVEs and cannot fix them all. VunO runs the data through a four-stage pipeline and delivers, every day, the tasks that reduce risk the most, with an analysis written by an LLM running on the local machine. It took 3rd place in the 3rd Hackers do Bem Program Hackathon, held at the 25th Brazilian Symposium on Cybersecurity (SBSeg 2025) in Foz do Iguaçu, with a team of five.",
      pontos: [
        "ETL with deduplication and standardization of the input data",
        "Enrichment of each CVE with CISA KEV (exploited in the wild) and EPSS (probability of exploitation)",
        "Score weighted by CVSS, EPSS, KEV, asset criticality and vulnerability age",
        "Analysis and daily plan generated by a local LLM (Ollama): no data leaves the machine",
        "CLI built with Typer"
      ],
      galeria: [
        "Pipeline running on a sample scan with real CVEs: it removes the duplicate, checks the CISA KEV catalog (3 exploited in the wild) and fetches the EPSS of each CVE before calculating the score.",
        "Plan of the day: Log4Shell (CVE-2021-44228) comes first, with a 24-hour deadline, estimated effort and recommended action.",
        "The VunO team with the 3rd place plaque at the 3rd Hackers do Bem Program Hackathon, SBSeg 2025, Foz do Iguaçu."
      ]
    },
    oas: {
      titulo: "OAS Cyber Challenge Paraguay 2025",
      resumo: "Winner of the OAS cybersecurity challenge in Paraguay.",
      detalhes: "Cybersecurity exercise organized by the Organization of American States (OAS/CICTE) with CERT-PY, Paraguay's Ministry of Information and Communication Technologies and hackrocks. I competed under the handle W4nd3r and finished in 1st place.",
      pontos: [
        "Cryptography: The Echo of the Bootsector",
        "Digital forensics: Ghost Pixels",
        "Phishing: Ctrl+Phish",
        "Network traffic analysis: The Ports Tower",
        "Reverse engineering: Fragmented Memory"
      ]
    },
    itaipu: {
      titulo: "Information Security Week CTF 2025",
      curto: "Itaipu CTF",
      resumo: "Winner of the Information Security Week CTF, organized by Itaipu Binacional and Itaipu Parquetec.",
      detalhes: "A 28-hour competition held from September 10 to 12, 2025, in Foz do Iguaçu, covering everything from steganography to memory exploitation. I finished in 1st place.",
      pontos: [
        "Steganography, social engineering and Wi-Fi hacking",
        "Digital forensics, cryptography and web hacking",
        "OSINT, operational technology (OT) and reverse engineering",
        "LLM prompt hacking and buffer overflow"
      ],
      galeria: ["CTF award ceremony at Itaipu Binacional, in September 2025."]
    },
    vaquimetro: {
      titulo: "Vaquímetro · Weighing cattle without a scale",
      resumo: "Estimates the weight of cattle in the field, without taking the animal to a scale. Final thesis approved with a grade of 9.5/10.",
      detalhes: "Weighing cattle means taking the animal to a scale, which stresses the herd and costs time. Vaquímetro estimates the weight right in the field, combining embedded hardware and AI. It was my final thesis in Software Engineering, approved with a grade of 9.5/10.",
      pontos: [
        "Validated end to end in the field, from hardware to software",
        "Final thesis in Software Engineering, grade 9.5/10"
      ]
    },
    soc: {
      titulo: "Security monitoring stack",
      curto: "Monitoring",
      resumo: "Threat detection and visualization hub on a Linux server, built for a client.",
      detalhes: "Deployment and configuration of an open source security stack: Wazuh collects and correlates host events, Suricata inspects network traffic and Grafana brings everything together in dashboards and alerts. The work included diagrams of the client's cloud architecture.",
      pontos: [
        "Wazuh as SIEM/XDR: event collection and correlation",
        "Suricata as network IDS/IPS",
        "Dashboards and alerts in Grafana",
        "Cloud architecture diagrams"
      ]
    },
    coffee: {
      titulo: "Coffee Orders",
      resumo: "Ordering system for a coffee shop, from a serverless Python API to the Next.js storefront.",
      detalhes: "A complete application in two parts: a serverless Python API with automated tests, and a Next.js front end in TypeScript where customers browse the menu, fill their cart and track their orders.",
      pontos: [
        "Serverless Python API with automated tests",
        "Catalog with category filter, cart and login",
        "Order list and a tracking page for each order"
      ],
      galeria: [
        "Menu with category filter (hot, iced and cold brew) and an add-to-cart button.",
        "Login with Google or email, with customer and barista profiles."
      ]
    },
    garagemthon: {
      titulo: "Garagemthon · Relief logistics",
      resumo: "App that connects NGOs with volunteers who have vehicles to take donations to victims of the Rio Grande do Sul floods, built by a team at a Unilever hackathon.",
      detalhes: "Made during the 2024 floods in Rio Grande do Sul, Brazil. NGOs post requests to transport donations and volunteers sign up with their vehicles. The system matches each request with a volunteer who has suitable transport and shows everything on a map. Developed by a team during the hackathon, with the app published and working.",
      pontos: [
        "Registration of NGOs, requests, volunteers and vehicles",
        "Volunteers matched to requests by means of transport",
        "Map of blocked highways in Rio Grande do Sul, for route planning",
        "End-to-end typed API with tRPC and validation with Zod"
      ],
      galeria: [
        "Registered NGOs, such as the Red Cross and the RS Civil Defense, which can open requests.",
        "New request: pickup and delivery points, items and accepted means of transport, from car to helicopter.",
        "Map of highways with traffic changes in Rio Grande do Sul."
      ]
    },
    sumo: {
      titulo: "Sumo robot competition website",
      curto: "Sumo robots",
      resumo: "Official website of a sumo robotics competition.",
      detalhes: "Developed during my internship at CTRL 3D, in Foz do Iguaçu, to promote and organize a sumo robot competition.",
      pontos: ["Built with Next.js", "Integrated with the company's systems"]
    },
    blocos: {
      titulo: "Block programming platform",
      curto: "Block programming",
      resumo: "A Scratch-style environment for teaching programming logic to children.",
      detalhes: "Web platform created at CTRL 3D for robotics classes: children build programs by snapping blocks together, with no need to type code.",
      pontos: ["Built with Next.js", "Designed for robotics classes"]
    },
    parkinghub: {
      titulo: "ParkingHub · Parking lot management",
      resumo: "Web system for running a parking lot: vehicles, drivers, entries and exits, and pricing rules.",
      detalhes: "A Vue 3 and TypeScript application that runs in the browser, including as a PWA. The administrator registers makes, models, vehicles and drivers, records entries and exits, and sets the hourly rate, fine, opening hours, discounts and spaces per vehicle type.",
      pontos: [
        "Records for makes, models, vehicles and drivers, with editing and deletion",
        "Entries and exits by license plate and the driver's CPF (Brazilian ID number)",
        "Pricing settings: hourly rate, fine, discounts and spaces for cars, motorcycles and vans",
        "Data stored in the browser itself with IndexedDB",
        "State with Vuex and routing with Vue Router"
      ],
      galeria: [
        "Models listed by make, with editing and deletion.",
        "Driver records (sample data)."
      ]
    },
    facu: {
      titulo: "University projects · Java and Angular",
      resumo: "Fullstack applications with a Spring Boot API and an Angular front end, from data modeling to JWT authentication.",
      detalhes: "A collection of practical assignments from my degree, one per repository branch: complete CRUDs with a Spring Boot REST API and Angular screens, authentication with Spring Security and JWT, and front-end tests.",
      pontos: [
        "Layered REST API (controller, service, repository, DTO) with Spring Boot and JPA",
        "Login with Spring Security and JWT tokens, with an authentication filter and protected routes",
        "Angular front end with routes, forms and modals for creating and editing",
        "Front-end tests with Jasmine and Karma"
      ]
    },
    clyde: {
      titulo: "Clyde · ETL with local AI",
      resumo: "Command-line tool that cleans, translates and standardizes research data.",
      detalhes: "Data extraction and transformation pipeline with steps for cleaning, translation, currency conversion and analysis by an LLM running locally.",
      pontos: ["Extraction, cleaning, translation and currency conversion", "Analysis by a local LLM", "Unit tests"],
      galeria: ["Clyde's interactive menu: extract, transform, load, clean and analyze with AI."]
    },
    homelab: {
      titulo: "Homelab",
      resumo: "Raspberry Pi as a home server for networking and automation.",
      detalhes: "A home server that protects the network and automates everyday tasks.",
      pontos: ["Pi-hole filtering DNS for the whole network", "n8n workflows connecting APIs and LLMs, such as a bot that collects and summarizes news"]
    }
  }
};
