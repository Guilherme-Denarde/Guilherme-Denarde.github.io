// ─────────────────────────────────────────────────────────────
//  Tudo o que aparece no site vem deste arquivo.
//  Para registrar um projeto novo, copie um bloco de `projetos` e edite.
//
//  Campos de cada projeto:
//    id        identificador curto, sem espaços (vira o link #id)
//    titulo    nome do projeto
//    curto     nome curto para a capa gerada
//    ano, tipo texto livre ("2025", "Hackathon", "Freelance"...)
//    areas     uma ou mais categorias (veja `categorias` abaixo)
//    premio    opcional: destaque dourado, ex.: "3º lugar"
//    resumo    uma ou duas frases para o cartão
//    detalhes  parágrafo maior, aparece ao abrir o projeto
//    pontos    lista de destaques técnicos
//    stack     lista de tecnologias
//    links     lista de { rotulo, url }
//    privado   opcional: true mostra "Código privado" quando não há links
//    imagem    opcional: capa com print do projeto ("img/arquivo.jpg", 16:9)
//    video     opcional: capa animada ("img/arquivo.webm"), usa `imagem` como pôster
//    galeria   opcional: lista de { src, legenda } (imagens .jpg/.png ou vídeos .webm)
//    destaque  true = capa maior
// ─────────────────────────────────────────────────────────────
window.PORTFOLIO = {
  nome: "Guilherme Narde da Lapa",
  cargo: "Engenheiro de Software · Fullstack · Cloud · Cibersegurança",
  local: "Foz do Iguaçu, PR",
  bio: "Projetos que construí entre aplicações web, segurança, cloud, hardware e visão computacional. Campeão de dois CTFs em 2025: OAS Cyber Challenge Paraguay e Semana de Segurança da Itaipu.",
  contato: {
    email: "guilhermenarde70@gmail.com",
    github: "https://github.com/Guilherme-Denarde",
    linkedin: "https://www.linkedin.com/in/~guilherme-narde-54b754240/"
  },

  // Categorias: viram os filtros e as paradas do mapa do topo, nesta ordem.
  categorias: [
    { id: "seguranca", nome: "Segurança", cor: "#d6127e" },
    { id: "ctf", nome: "Competições", cor: "#a77b00" },
    { id: "ia", nome: "IA e dados", cor: "#2f6b4f" },
    { id: "hardware", nome: "Hardware e IoT", cor: "#3f4a5a" },
    { id: "cloud", nome: "Cloud", cor: "#1f7fb0" },
    { id: "fullstack", nome: "Fullstack", cor: "#a8551b" }
  ],

  projetos: [
    {
      id: "ghostwave",
      titulo: "GhostWave · Detecção de pessoas por Wi-Fi",
      curto: "GhostWave",
      ano: "2026",
      tipo: "Pesquisa pessoal",
      areas: ["hardware", "ia"],
      destaque: true,
      imagem: "img/ghostwave/moving.jpg",
      resumo: "Detecta presença e movimento de pessoas pelo sinal Wi-Fi, sem câmera, com duas placas ESP32 e os roteadores da casa.",
      detalhes: "Quando alguém se move, o corpo altera a forma como o sinal Wi-Fi se espalha pelo ambiente. O GhostWave lê o CSI (Channel State Information) de cada pacote nas placas ESP32, compara com o ambiente vazio aprendido na calibração e decide em tempo real se o cômodo está parado ou se há alguém andando. No teste guiado, com fases alternadas de ficar parado e andar, detectou caminhada 97% do tempo com 4% de falsos alarmes.",
      pontos: [
        "Firmware em C (ESP-IDF) nas duas placas: troca de pacotes entre elas, leitura do sinal dos roteadores e atualização sem fio assinada",
        "Score de movimento contra o ambiente vazio, com histerese para decidir PARADO ou ANDANDO",
        "Teste guiado com rótulos: 96% de acurácia balanceada, primeira detecção em cerca de 2,5 s",
        "Mapa web para celular e PC com cômodos ao vivo, memória da última posição e direção (aproximando ou afastando)",
        "Visualizador em Python com score de movimento e mapa de calor de amplitude por subportadora"
      ],
      stack: ["C", "ESP-IDF", "ESP32", "Python", "NumPy", "PyQtGraph", "Wi-Fi CSI"],
      privado: true,
      links: [],
      galeria: [
        { src: "img/ghostwave/replay.webm", legenda: "Visualizador do GhostWave reproduzindo uma gravação real a 2×: o cômodo parado e, depois, uma pessoa andando. O score sobe acima do limiar e o mapa de amplitude se agita." },
        { src: "img/ghostwave/still.jpg", legenda: "Ninguém se movendo: score abaixo do limiar tracejado e subportadoras estáveis." },
        { src: "img/ghostwave/moving.jpg", legenda: "Pessoa andando: score muito acima do limiar e o padrão do sinal se deformando." },
        { src: "img/ghostwave/cli-report.png", legenda: "Relatório do teste guiado na linha de comando, com a acurácia de cada fase e outras sensibilidades." }
      ]
    },
    {
      id: "vuno",
      titulo: "VunO · Orquestração de Vulnerabilidades",
      curto: "VunO",
      ano: "2025",
      tipo: "Hackathon · SBSeg 2025",
      premio: "3º lugar",
      areas: ["seguranca", "ctf", "ia"],
      destaque: true,
      imagem: "img/vuno/capa.jpg",
      galeria: [
        { src: "img/vuno/podio.jpg", legenda: "Equipe VunO com a placa de 3º lugar no 3º Hackathon do Programa Hackers do Bem, SBSeg 2025, Foz do Iguaçu." }
      ],
      resumo: "Transforma uma lista bruta de vulnerabilidades em um plano diário de correção, priorizado por risco real. 3º lugar no hackathon do SBSeg 2025.",
      detalhes: "Times de segurança recebem milhares de CVEs e não conseguem corrigir tudo. O VunO passa os dados por um pipeline em quatro etapas e entrega, todo dia, as tarefas que mais reduzem risco, com uma análise escrita por um LLM que roda na própria máquina. Conquistou o 3º lugar no 3º Hackathon do Programa Hackers do Bem, realizado no XXV Simpósio Brasileiro de Cibersegurança (SBSeg 2025), em Foz do Iguaçu, com uma equipe de cinco pessoas.",
      pontos: [
        "ETL com deduplicação e padronização dos dados de entrada",
        "Enriquecimento de cada CVE com CISA KEV (exploradas na prática) e EPSS (probabilidade de exploração)",
        "Score ponderado por CVSS, EPSS, KEV, criticidade do ativo e idade da vulnerabilidade",
        "Análise e plano diário gerados por LLM local (Ollama): nenhum dado sai da máquina",
        "CLI em Typer"
      ],
      stack: ["Python", "Ollama", "Typer", "CISA KEV", "EPSS"],
      links: [
        { rotulo: "Código no GitHub", url: "https://github.com/Guilherme-Denarde/VunO_Vulnerability-Orchestration" },
        { rotulo: "Premiação oficial (PDF)", url: "https://sbseg2025.ppgia.pucpr.br/wp-content/uploads/2025/09/PremiacaoSBSEG-2025.pdf" }
      ]
    },
    {
      id: "oas",
      titulo: "OAS Cyber Challenge Paraguay 2025",
      curto: "OAS Cyber Challenge",
      ano: "2025",
      tipo: "CTF · OEA",
      premio: "1º lugar",
      areas: ["ctf", "seguranca"],
      destaque: true,
      resumo: "Campeão do desafio de cibersegurança da OEA no Paraguai.",
      detalhes: "Exercício de cibersegurança promovido pela Organização dos Estados Americanos (OEA/CICTE) com o CERT-PY, o Ministério de Tecnologias da Informação e Comunicação do Paraguai e a hackrocks. Competi com o handle W4nd3r e terminei em 1º lugar.",
      pontos: [
        "Criptografia: The Echo of the Bootsector",
        "Forense digital: Ghost Pixels",
        "Phishing: Ctrl+Phish",
        "Análise de tráfego de rede: The Ports Tower",
        "Engenharia reversa: Fragmented Memory"
      ],
      stack: ["Criptografia", "Forense", "Wireshark", "Ghidra", "Engenharia reversa"],
      links: []
    },
    {
      id: "itaipu",
      titulo: "CTF Semana de Segurança da Informação 2025",
      curto: "CTF Itaipu",
      ano: "2025",
      tipo: "CTF · Itaipu",
      premio: "1º lugar",
      areas: ["ctf", "seguranca"],
      destaque: true,
      imagem: "img/itaipu/capa.jpg",
      galeria: [
        { src: "img/itaipu/premiacao.jpg", legenda: "Premiação do CTF na Itaipu Binacional, em setembro de 2025." }
      ],
      resumo: "Campeão do CTF da Semana de Segurança da Informação, promovido pela Itaipu Binacional e pelo Itaipu Parquetec.",
      detalhes: "Competição de 28 horas realizada de 10 a 12 de setembro de 2025, em Foz do Iguaçu, cobrindo de esteganografia a exploração de memória. Terminei em 1º lugar.",
      pontos: ["Esteganografia, engenharia social e Wi-Fi hacking", "Forense digital, criptografia e web hacking", "OSINT, tecnologia operacional (OT) e engenharia reversa", "LLM prompt hacking e buffer overflow"],
      stack: ["Burp Suite", "Nmap", "Wireshark", "Ghidra", "OSINT"],
      links: []
    },
    {
      id: "vaquimetro",
      titulo: "Vaquímetro · Pesagem de gado sem balança",
      curto: "Vaquímetro",
      ano: "2025–2026",
      tipo: "TCC · nota 9,5",
      areas: ["ia", "hardware"],
      resumo: "Estimativa do peso de bovinos no campo, sem levar o animal até a balança. TCC aprovado com nota 9,5.",
      detalhes: "Pesar gado exige levar o animal até a balança, o que estressa o rebanho e custa tempo. O Vaquímetro estima o peso no próprio campo, combinando hardware embarcado e IA. Foi meu Trabalho de Conclusão de Curso em Engenharia de Software, aprovado com nota 9,5.",
      pontos: [
        "Validado em campo de ponta a ponta, do hardware ao software",
        "Trabalho de Conclusão de Curso em Engenharia de Software, nota 9,5"
      ],
      stack: ["Python", "Visão computacional", "Machine learning", "Hardware embarcado"],
      privado: true,
      links: []
    },
    {
      id: "soc",
      titulo: "Stack de monitoramento de segurança",
      curto: "Monitoramento",
      ano: "2025",
      tipo: "Freelance",
      areas: ["seguranca", "cloud"],
      resumo: "Central de detecção e visualização de ameaças em servidor Linux, montada para um cliente.",
      detalhes: "Implantação e configuração de uma stack de segurança open source: o Wazuh coleta e correlaciona eventos dos hosts, o Suricata inspeciona o tráfego de rede e o Grafana reúne tudo em painéis e alertas. O trabalho incluiu os diagramas da arquitetura em nuvem do cliente.",
      pontos: [
        "Wazuh como SIEM/XDR: coleta e correlação de eventos",
        "Suricata como IDS/IPS de rede",
        "Painéis e alertas no Grafana",
        "Diagramas de arquitetura em nuvem"
      ],
      stack: ["Wazuh", "Suricata", "Grafana", "Linux"],
      links: []
    },
    {
      id: "coffee",
      titulo: "Coffee Orders",
      curto: "Coffee Orders",
      ano: "2025–2026",
      tipo: "Fullstack",
      areas: ["fullstack", "cloud"],
      resumo: "Sistema de pedidos para cafeteria, de uma API serverless em Python até a loja em Next.js.",
      detalhes: "Aplicação completa em duas partes: uma API serverless em Python, com testes automatizados, e um front-end em Next.js com TypeScript onde o cliente navega pelo cardápio, monta o carrinho e acompanha os pedidos.",
      pontos: [
        "API serverless em Python com testes automatizados",
        "Catálogo com filtro por categoria, carrinho e login",
        "Lista de pedidos e página de acompanhamento por pedido"
      ],
      stack: ["Python", "Serverless", "Next.js", "TypeScript"],
      links: [
        { rotulo: "Ver online", url: "https://coffee-orders-next.vercel.app/login" },
        { rotulo: "Front-end", url: "https://github.com/Guilherme-Denarde/coffee-orders-next" },
        { rotulo: "API", url: "https://github.com/Guilherme-Denarde/coffee-orders-v1" }
      ]
    },
    {
      id: "sumo",
      titulo: "Site da competição de robôs sumô",
      curto: "Robôs sumô",
      ano: "2024",
      tipo: "CTRL 3D",
      areas: ["fullstack"],
      resumo: "Site oficial de uma competição de robótica sumô.",
      detalhes: "Desenvolvido durante o estágio na CTRL 3D, em Foz do Iguaçu, para divulgar e organizar uma competição de robôs sumô.",
      pontos: ["Desenvolvido em Next.js", "Integrado aos sistemas da empresa"],
      stack: ["Next.js", "React"],
      privado: true,
      links: []
    },
    {
      id: "blocos",
      titulo: "Plataforma de programação em blocos",
      curto: "Programação em blocos",
      ano: "2024",
      tipo: "CTRL 3D",
      areas: ["fullstack"],
      resumo: "Ambiente no estilo Scratch para ensinar lógica de programação a crianças.",
      detalhes: "Plataforma web criada na CTRL 3D para as aulas de robótica: as crianças montam programas encaixando blocos, sem precisar digitar código.",
      pontos: ["Desenvolvida em Next.js", "Pensada para as aulas de robótica"],
      stack: ["Next.js", "React"],
      privado: true,
      links: []
    },
    {
      id: "clyde",
      titulo: "Clyde · ETL com IA local",
      curto: "Clyde",
      ano: "2024",
      tipo: "Pessoal",
      areas: ["ia"],
      resumo: "Ferramenta de linha de comando que limpa, traduz e padroniza dados de pesquisa.",
      detalhes: "Pipeline de extração e transformação de dados com etapas de limpeza, tradução, conversão de moedas e análise por LLM rodando localmente.",
      pontos: ["Extração, limpeza, tradução e conversão de moedas", "Análise por LLM local", "Testes unitários"],
      stack: ["Python", "Ollama"],
      links: [{ rotulo: "Código no GitHub", url: "https://github.com/Guilherme-Denarde/Clyde-ETL" }]
    },
    {
      id: "homelab",
      titulo: "Homelab",
      curto: "Homelab",
      ano: "2024",
      tipo: "Pessoal",
      areas: ["hardware", "seguranca"],
      resumo: "Raspberry Pi como servidor doméstico de rede e automação.",
      detalhes: "Servidor caseiro que protege a rede e automatiza tarefas do dia a dia.",
      pontos: ["Pi-hole filtrando o DNS de toda a rede", "Fluxos n8n integrando APIs e LLMs, como um bot que coleta e resume notícias"],
      stack: ["Raspberry Pi", "Pi-hole", "n8n", "Linux"],
      links: []
    }
  ]
};
