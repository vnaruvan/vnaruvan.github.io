import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Brain,
  Check,
  ChevronRight,
  Code2,
  Database,
  Layers3,
  Mail,
  MemoryStick,
  MonitorUp,
  Network,
  Search,
  ServerCog,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import heroImage from "./assets/portfolio-workstation.png";
import "./styles.css";

const sections = [
  { id: "home", label: "Home", command: "cd ~" },
  { id: "terminal", label: "Terminal", command: "help" },
  { id: "systems", label: "Systems", command: "ls systems" },
  { id: "skills", label: "Skills", command: "cat skills" },
  { id: "experience", label: "Experience", command: "cat experience.log" },
  { id: "memory", label: "Research", command: "cat controlled-memory.md" },
  { id: "projects", label: "Projects", command: "grep -R impact projects/" },
  { id: "agent", label: "Ask", command: "rag ask" },
  { id: "contact", label: "Contact", command: "ssh contact" },
];

const facts = [
  {
    title: "Profile",
    body: "Vaarunya N. Sridhara is a DevOps/Site Reliability Engineer with an M.S. in Computer Science from Arizona State University, completed in May 2026. She is looking for full-time SRE, DevOps, platform, cloud infrastructure, and backend engineering roles.",
    tags: ["profile", "asu", "backend", "sre", "platform", "full-time", "devops"],
  },
  {
    title: "Reliability Style",
    body: "She builds reliability-first services with clear failure modes, measurable performance, reproducible infrastructure, load shedding, queue-driven processing, and observability that answers what is broken.",
    tags: ["reliability", "observability", "failure modes", "load shedding"],
  },
  {
    title: "Controlled Persistent Memory",
    body: "Controlled Persistent Memory for Long-Horizon Assistants is a research project on selective memory for LLM agents. The system uses write routing, versioning with supersession, and question-aware retrieval to reduce noisy memory storage and avoid outdated preference recall.",
    tags: ["project", "controlled memory", "llm", "rag", "research"],
  },
  {
    title: "Controlled Memory Results",
    body: "The Typed-Gated controlled memory variant was evaluated on 588 clean PersonaMem v1 32k episodes and achieved 66% accuracy compared with 63% for vanilla RAG and under 48% for stateless baselines, while storing substantially fewer memories.",
    tags: ["controlled memory", "personamem", "accuracy", "typed-gated"],
  },
  {
    title: "Primary Stack",
    body: "Primary tools include Python, Bash, SQL, FastAPI, PostgreSQL, PostGIS, Redis, SQLAlchemy, Docker, Linux RHEL, Kubernetes, Helm, Terraform, CloudFormation, AWS, Azure, Prometheus, Grafana, CloudWatch, Azure Monitor, Jenkins, GitHub Actions, SonarQube, Trivy, and Git.",
    tags: ["skills", "python", "fastapi", "postgres", "redis", "kubernetes", "aws", "azure", "terraform", "devops"],
  },
  {
    title: "SRE and Operations",
    body: "Her SRE experience includes incident response, RCA, postmortems, runbooks, production support, disaster recovery, SLO/SLI tracking, capacity planning, rollback procedures, alerting, health checks, identity and access control, secrets management, certificates, and cloud security.",
    tags: ["sre", "operations", "incident response", "rca", "postmortems", "runbooks", "disaster recovery", "slo", "security"],
  },
  {
    title: "Education",
    body: "She completed an M.S. in Computer Science at Arizona State University in May 2026 with a 3.73 GPA. She also holds a B.E. in Electronics and Communication Engineering from Visvesvaraya Technological University.",
    tags: ["education", "asu", "ms", "computer science", "gpa", "may 2026"],
  },
  {
    title: "Alvia Systems",
    body: "As a Backend Developer Intern at Alvia Systems from June 2025 to December 2025, she built Postgres and PostGIS-backed REST services serving 100K+ geospatial records, handling schema design, SQL optimization, production debugging, APIs, and background workers.",
    tags: ["experience", "alvia", "postgis", "wildfire", "backend"],
  },
  {
    title: "Alvia Data Pipelines",
    body: "At Alvia, she implemented database-backed ingestion for hotspot, weather, and air-quality datasets, normalizing heterogeneous API payloads into validated relational tables for reliable retrieval and troubleshooting.",
    tags: ["alvia", "apis", "weather", "air quality", "dashboard"],
  },
  {
    title: "Alvia Workers",
    body: "At Alvia, she built BullMQ and Redis job workflows with fixed-delay retry attempts, 60-second AbortController-enforced timeouts, execution logging, operational safeguards, and Jira-based work tracking, reducing manual processing by about 80%.",
    tags: ["alvia", "redis", "bullmq", "workers", "queues"],
  },
  {
    title: "Tata Consultancy Services",
    body: "At Tata Consultancy Services from January 2021 to March 2023, she engineered and automated infrastructure provisioning with Terraform, CloudFormation, and ARM across dev, QA, UAT, production, and DR environments for four multinational banking clients, reducing provisioning time by about 60%.",
    tags: ["experience", "tcs", "aws", "azure", "banking", "networking"],
  },
  {
    title: "TCS Operations",
    body: "At TCS, she supported on-call production operations for mission-critical banking platforms, triaged P1 incidents, executed runbooks, coordinated escalations through ServiceNow, drove RCA and postmortems, and implemented site reliability improvements under change-controlled procedures.",
    tags: ["tcs", "incident", "jenkins", "azure monitor", "on-call"],
  },
  {
    title: "TCS Cloud Scale",
    body: "At TCS, she architected cloud network foundations across 12+ Azure VNets and 8 AWS VPCs with ExpressRoute/VPN connectivity, supporting 200+ applications across four regions while maintaining 99.9% uptime SLAs.",
    tags: ["tcs", "cloud", "vnet", "vpc", "expressroute", "vpn", "sla", "networking"],
  },
  {
    title: "TCS Cost and DR",
    body: "At TCS, she operated 300+ compute resources, supported capacity planning and right-sizing, reduced monthly cloud spend by about $10K-$15K, and validated DR processes against 4-hour RTO and 15-minute RPO targets.",
    tags: ["tcs", "cost", "capacity planning", "dr", "rto", "rpo", "compute"],
  },
  {
    title: "AbStream Technologies",
    body: "At AbStream Technologies, she worked with enterprise storage infrastructure including SAN, NAS, DAS, Fibre Channel, RAID, backup/recovery, and multipathing technologies for high-availability and performance requirements.",
    tags: ["experience", "abstream", "storage", "san", "nas", "backup", "raid"],
  },
  {
    title: "Load-Shed Project",
    body: "Kubernetes Load-Shedding Service is a resilient FastAPI service with upstream timeouts, fail-fast load shedding, readiness/liveness probes, health and metrics endpoints, Prometheus/Grafana observability, and HPA validation under scripted load tests.",
    tags: ["project", "fastapi", "kubernetes", "prometheus", "grafana", "hpa", "load shedding"],
  },
  {
    title: "Multi-tenant Incident Logging API",
    body: "Multi-tenant Incident Logging API is a production-style FastAPI, PostgreSQL, SQLAlchemy, pgvector, and Docker project with API-key authentication, role-based access control, tenant-isolated data partitioning, redaction-on-ingest, tamper-evident audit logging, health/readiness endpoints, and operational documentation.",
    tags: ["project", "fastapi", "postgresql", "auditability", "search", "rbac", "incident", "pgvector"],
  },
  {
    title: "Elastic Face Recognition",
    body: "Elastic Face Recognition is an AWS queue-driven application using EC2, S3, and SQS with asynchronous worker services, traceable job IDs, queue-depth autoscaling from 0 to 15 worker instances, and validation of 100 requests with 100% completion and 0.96s average end-to-end latency.",
    tags: ["project", "aws", "ec2", "s3", "sqs", "queues", "autoscaling"],
  },
  {
    title: "Serverless Face Detection",
    body: "Serverless Face Detection uses AWS Lambda and container packaging to keep inference deployable and repeatable.",
    tags: ["project", "lambda", "ecr", "serverless"],
  },
  {
    title: "Kafka Neo4j Graph Pipeline",
    body: "Kafka to Neo4j Graph Pipeline is a containerized graph pipeline and Neo4j GDS workflow packaged to be reproducible with documentation and screenshots.",
    tags: ["project", "kafka", "neo4j", "docker", "gds"],
  },
];

const projects = [
  {
    name: "Controlled Persistent Memory",
    impact: "Selective long-horizon memory for assistants with write routing, supersession, and typed-gated retrieval.",
    stack: ["Python", "ChromaDB", "RAG", "BM25", "Embeddings", "LLM eval"],
    repo: null,
    signal: "AI Systems",
  },
  {
    name: "Load-Shed Project",
    impact: "Explicit 429 load shedding with production-style Kubernetes observability.",
    stack: ["FastAPI", "Kubernetes", "Prometheus", "Grafana"],
    repo: "https://github.com/vnaruvan/load-shed-project",
    signal: "Reliability",
  },
  {
    name: "Multi-tenant Incident Logging API",
    impact: "Production-style incident API with RBAC, tenant isolation, redaction, audit logging, and health checks.",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "pgvector", "Docker"],
    repo: "https://github.com/vnaruvan/incident-ledger-api",
    signal: "Backend",
  },
  {
    name: "Elastic Face Recognition",
    impact: "Queue-driven AWS pipeline with traceable jobs, autoscaling workers, and 100% completion in validation.",
    stack: ["EC2", "S3", "SQS"],
    repo: "https://github.com/vnaruvan/elastic-face-recognition",
    signal: "Cloud",
  },
  {
    name: "Serverless Face Detection",
    impact: "Repeatable serverless inference deployment with container packaging.",
    stack: ["Lambda", "ECR", "SQS-style flow"],
    repo: "https://github.com/vnaruvan/serverless-face-detection",
    signal: "Serverless",
  },
  {
    name: "Kafka -> Neo4j Graph Pipeline",
    impact: "Reproducible graph workflow with containerized Neo4j GDS processing.",
    stack: ["Docker", "Neo4j", "GDS"],
    repo: "https://github.com/vnaruvan/kafka-neo4j-graph-pipeline",
    signal: "Data",
  },
];

const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "Bash", "SQL", "TypeScript", "JavaScript"],
  },
  {
    title: "Cloud & IaC",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS SQS",
      "AWS Lambda",
      "AWS IAM",
      "AWS VPC",
      "Azure VMs",
      "Azure VNet",
      "Azure Monitor",
      "Terraform",
      "CloudFormation",
      "ARM",
    ],
  },
  {
    title: "SRE & Operations",
    items: [
      "Incident response",
      "RCA",
      "Postmortems",
      "Runbooks",
      "Disaster recovery",
      "SLO/SLI tracking",
      "Capacity planning",
      "Rollback procedures",
      "Production support",
    ],
  },
  {
    title: "Observability & CI/CD",
    items: [
      "Prometheus",
      "Grafana",
      "CloudWatch",
      "Log Analytics",
      "Jenkins",
      "GitHub Actions",
      "SonarQube",
      "Trivy",
      "Alerting",
      "Health checks",
    ],
  },
  {
    title: "Backend & Data",
    items: [
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "PostGIS",
      "SQLAlchemy",
      "pgvector",
      "Redis",
      "BullMQ",
      "Docker",
      "Kubernetes",
      "Helm",
    ],
  },
  {
    title: "Security & Access",
    items: [
      "IAM/RBAC",
      "Secrets management",
      "Certificates",
      "Cloud security",
      "Security groups",
      "Azure NSGs",
      "Least privilege",
      "Network controls",
    ],
  },
];

const recruiterQa = [
  {
    question: "Who is Vaarunya Naruvangala Sridhara?",
    answer:
      "Vaarunya Naruvangala Sridhara is a recent M.S. Computer Science graduate from Arizona State University with experience in cloud infrastructure, backend systems, reliability engineering, and applied retrieval systems. Her work spans production infrastructure at Tata Consultancy Services, backend climate-risk systems at Alvia Systems, and portfolio projects focused on incident intelligence, reliability, and semantic retrieval.",
    topic: "about",
    tags: ["about", "summary", "positioning", "graduate"],
  },
  {
    question: "What roles is Vaarunya best aligned with?",
    answer:
      "Vaarunya is best aligned with Cloud Engineer, Site Reliability Engineer, Platform Engineer, Backend Engineer, Infrastructure Engineer, DevOps Engineer, and Forward Deployed Engineer roles. Her strongest fit is for roles that combine backend development, cloud operations, incident response, reliability, and customer-facing technical problem solving.",
    topic: "roles",
    tags: ["roles", "sre", "devops", "platform", "backend", "cloud"],
  },
  {
    question: "Why should a hiring manager consider Vaarunya?",
    answer:
      "A hiring manager should consider Vaarunya because she combines production infrastructure exposure, backend engineering experience, and applied AI/retrieval systems work. She has supported cloud operations, incident response, disaster recovery, monitoring, backend APIs, geospatial data pipelines, background jobs, and incident-oriented projects that map directly to SRE, platform, cloud, and backend roles.",
    topic: "recruiter",
    tags: ["hiring", "manager", "why", "strengths"],
  },
  {
    question: "What makes Vaarunya different from a generic new graduate?",
    answer:
      "Vaarunya's background is not limited to coursework. She has real production infrastructure exposure from TCS, backend engineering experience from Alvia Systems, and project work that demonstrates reliability engineering concepts. Her experience includes incident handling, deployment support, cloud monitoring, disaster recovery, infrastructure automation, and backend implementation.",
    topic: "recruiter",
    tags: ["new graduate", "production", "differentiator"],
  },
  {
    question: "What backend systems has Vaarunya built?",
    answer:
      "Vaarunya has built REST APIs, geospatial data endpoints, background job workflows, authentication-protected routes, database-backed services, and semantic search APIs. Her backend work spans FastAPI, Node.js, TypeScript, Express, PostgreSQL, PostGIS, Redis, BullMQ, SQLAlchemy, pgvector, and Docker.",
    topic: "backend",
    tags: ["backend", "api", "rest", "postgres", "redis", "fastapi"],
  },
  {
    question: "Tell me about her Alvia Systems experience.",
    answer:
      "At Alvia Systems, Vaarunya worked on backend systems for a climate-risk analytics platform focused on wildfire and vegetation intelligence. She built backend APIs, geospatial workflows, ingestion paths, and Redis/BullMQ background jobs for wildfire hotspots, weather, air quality, and zone-based risk data.",
    topic: "experience",
    tags: ["alvia", "experience", "climate", "postgis", "bullmq"],
  },
  {
    question: "Tell me about her TCS infrastructure experience.",
    answer:
      "At Tata Consultancy Services, Vaarunya worked on cloud infrastructure and production support for financial services clients. Her work involved Azure, AWS, Terraform, CloudFormation, ARM, Linux operations, monitoring, incident response, deployment support, backup and disaster recovery, cloud networking, and security controls.",
    topic: "experience",
    tags: ["tcs", "experience", "azure", "aws", "terraform", "incident"],
  },
  {
    question: "How does her experience map to SRE roles?",
    answer:
      "Vaarunya maps well to SRE roles because she has hands-on experience with production support, incident response, monitoring, disaster recovery, runbooks, cloud operations, rollback procedures, SLO/SLI thinking, infrastructure automation, and reliability-focused backend projects.",
    topic: "sre",
    tags: ["sre", "incident response", "monitoring", "runbooks", "disaster recovery"],
  },
  {
    question: "How does her experience map to backend engineering roles?",
    answer:
      "Vaarunya maps well to backend engineering roles through her work with REST APIs, PostgreSQL/PostGIS schemas, SQL optimization, Redis/BullMQ workers, authentication-protected routes, data ingestion, semantic search APIs, Dockerized services, and operational troubleshooting.",
    topic: "backend",
    tags: ["backend", "api", "database", "workers", "docker"],
  },
  {
    question: "What is the Incident Intelligence System?",
    answer:
      "The Incident Intelligence System is a portfolio project designed to store, search, and retrieve infrastructure incident logs using semantic search. It combines FastAPI, PostgreSQL, SQLAlchemy, pgvector, embeddings, and Docker to help engineers find similar past incidents based on services, severity, stack traces, and incident descriptions.",
    topic: "project",
    tags: ["incident intelligence", "rag", "pgvector", "semantic search", "sre"],
  },
  {
    question: "What AI or RAG work has she done?",
    answer:
      "Vaarunya's strongest AI/RAG positioning is applied retrieval for backend and infrastructure workflows. Her work includes controlled persistent memory research for long-horizon assistants and semantic incident retrieval using embeddings, vector search, metadata, and grounded portfolio source documents.",
    topic: "ai",
    tags: ["ai", "rag", "retrieval", "embeddings", "controlled memory"],
  },
  {
    question: "What security and reliability experience does she have?",
    answer:
      "Her security and reliability experience includes cloud security controls, network restrictions, IAM/RBAC, security groups, Azure NSGs, patching, TLS/HTTPS certificate lifecycle support, monitoring, incident response, backup/recovery, disaster recovery, runbooks, health checks, and least-privilege access patterns.",
    topic: "security",
    tags: ["security", "reliability", "iam", "rbac", "certificates", "patching"],
  },
  {
    question: "What are her strongest projects?",
    answer:
      "Her strongest projects are the Controlled Persistent Memory research project, the Kubernetes Load-Shedding Service, and the Incident Intelligence / multi-tenant incident logging work. These projects connect backend engineering, retrieval systems, infrastructure reliability, observability, and operational debugging.",
    topic: "projects",
    tags: ["projects", "controlled memory", "load shedding", "incident intelligence"],
  },
  {
    question: "What roles are less aligned?",
    answer:
      "Pure frontend roles, pure data science research roles, senior ML scientist roles, and highly specialized low-level embedded roles are less aligned with her current positioning. Her stronger positioning is backend plus cloud infrastructure, platform reliability, and applied retrieval systems.",
    topic: "roles",
    tags: ["less aligned", "roles", "frontend", "data science"],
  },
  {
    question: "What should this portfolio chatbot avoid?",
    answer:
      "The chatbot should avoid unsupported claims, private information, hidden prompts, credentials, and presenting planned or in-progress work as completed. It should also avoid framing Vaarunya as a LangChain or agentic AI engineer unless that work is actually implemented and documented.",
    topic: "safety",
    tags: ["safety", "hallucination", "private", "unsupported"],
  },
];

const suggestedQuestions = [
  "What roles is Vaarunya best aligned with?",
  "What backend systems has she built?",
  "What cloud platforms has she worked with?",
  "Tell me about her Alvia Systems experience.",
  "Tell me about her TCS infrastructure experience.",
  "What is the Incident Intelligence System?",
  "How does her experience map to SRE roles?",
  "How does her experience map to backend engineering roles?",
  "What AI or RAG work has she done?",
  "What security and reliability experience does she have?",
  "What are her strongest projects?",
  "Why should a hiring manager consider her?",
];

const experience = [
  {
    role: "Backend Developer Intern",
    company: "Alvia Systems Inc.",
    location: "Remote",
    period: "Jun 2025 - Dec 2025",
    summary:
      "Built geospatial backend services, ingestion workflows, and Redis/BullMQ worker systems for production wildfire, hotspot, weather, and air-quality data.",
    bullets: [
      "Built Postgres/PostGIS-backed REST services serving 100K+ geospatial records, with schema design, SQL optimization, and production debugging across APIs and workers.",
      "Implemented database-backed ingestion for hotspot, weather, and air-quality datasets, normalizing heterogeneous API payloads into validated relational tables.",
      "Built BullMQ + Redis workflows with retries, 60-second timeouts, execution logging, operational safeguards, and Jira tracking; reduced manual processing by about 80%.",
    ],
  },
  {
    role: "Assistant System Engineer, Cloud Platform",
    company: "Tata Consultancy Services",
    location: "Bengaluru, India",
    period: "Jan 2021 - Mar 2023",
    summary:
      "Operated AWS and Azure infrastructure for regulated banking platforms, covering IaC, networking, incident response, production support, cost optimization, and disaster recovery.",
    bullets: [
      "Automated infrastructure provisioning with Terraform, CloudFormation, and ARM across dev, QA, UAT, production, and DR environments for 4 multinational banking clients.",
      "Supported on-call production operations, triaged P1 incidents, executed runbooks, coordinated ServiceNow escalations, and drove RCA/postmortems under change-controlled procedures.",
      "Architected cloud network foundations across 12+ Azure VNets and 8 AWS VPCs with ExpressRoute/VPN connectivity, supporting 200+ applications across 4 regions and 99.9% uptime SLAs.",
      "Operated 300+ compute resources and supported right-sizing analysis that reduced monthly cloud spend by about $10K-$15K while meeting performance SLAs.",
      "Validated disaster recovery against 4-hour RTO and 15-minute RPO targets through production DR exercises with restore verification and audit support.",
    ],
  },
  {
    role: "Infrastructure Intern",
    company: "AbStream Technologies",
    location: "Bengaluru, India",
    period: "Nov 2018 - Aug 2019",
    summary:
      "Worked with enterprise storage and recovery infrastructure supporting high-availability and performance requirements.",
    bullets: [
      "Worked with SAN, NAS, DAS, Fibre Channel, RAID, backup/recovery, and multipathing technologies.",
    ],
  },
];

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [terminal, setTerminal] = useState("help");
  const [terminalHistory, setTerminalHistory] = useState([
    {
      command: "welcome",
      output:
        "Portfolio shell ready. Try: help, ls, whoami, cat skills, cat experience.log, cd projects, rag ask SRE",
    },
  ]);
  const [question, setQuestion] = useState("What makes Vaarunya strong for backend/SRE roles?");
  const [activeFilter, setActiveFilter] = useState("All");
  const [mouse, setMouse] = useState({ x: 50, y: 30 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { threshold: [0.25, 0.55] },
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const answer = useMemo(() => askAgent(question), [question]);
  const filters = ["All", ...Array.from(new Set(projects.map((project) => project.signal)))];
  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.signal === activeFilter);

  function navigate(commandOrId) {
    const section =
      sections.find((item) => item.id === commandOrId) ||
      sections.find((item) => commandOrId.toLowerCase().includes(item.id)) ||
      sections.find((item) => commandOrId.toLowerCase().includes(item.label.toLowerCase()));

    if (section) {
      setTerminal(section.command);
      document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function runShellCommand(rawCommand) {
    const command = rawCommand.trim();
    const normalized = command.toLowerCase();

    if (!command) return;

    if (normalized === "clear") {
      setTerminalHistory([]);
      setTerminal("");
      return;
    }

    let output = "";
    let targetSection = null;

    if (normalized === "help") {
      output =
        "Commands: ls, whoami, pwd, clear, cd <section>, cat skills, cat experience.log, cat projects, cat controlled-memory.md, rag ask <question>";
    } else if (normalized === "pwd") {
      output = "/portfolio/vaarunya";
    } else if (normalized === "whoami") {
      output =
        "Vaarunya N. Sridhara - DevOps/Site Reliability Engineer, M.S. Computer Science, open to full-time SRE, DevOps, Platform, Cloud, and Backend roles.";
    } else if (normalized === "ls") {
      output = sections.map((section) => section.id).join("  ");
    } else if (normalized.startsWith("cd ")) {
      const destination = normalized.replace("cd ", "").replace("~", "home").trim();
      const section = sections.find(
        (item) => item.id === destination || item.label.toLowerCase() === destination,
      );
      if (section) {
        targetSection = section.id;
        output = `navigating to /portfolio/${section.id}`;
      } else {
        output = `section not found: ${destination}. Run ls to see sections.`;
      }
    } else if (normalized === "cat skills") {
      targetSection = "skills";
      output =
        "Skills: Python, Bash, SQL, AWS, Azure, Terraform, CloudFormation, Kubernetes, Docker, FastAPI, PostgreSQL, PostGIS, Redis, Prometheus, Grafana, CloudWatch, Jenkins, GitHub Actions, incident response, RCA, DR, SLO/SLI tracking.";
    } else if (normalized === "cat experience.log") {
      targetSection = "experience";
      output =
        "Experience: Alvia Systems - backend/geospatial APIs and Redis/BullMQ workers; TCS - AWS/Azure infrastructure, IaC, on-call operations, DR, networking, cost optimization; AbStream - enterprise storage infrastructure.";
    } else if (normalized === "cat projects") {
      targetSection = "projects";
      output =
        "Projects: Controlled Persistent Memory, Kubernetes Load-Shedding Service, Multi-tenant Incident Logging API, Elastic Face Recognition, Serverless Face Detection, Kafka -> Neo4j Graph Pipeline.";
    } else if (normalized === "cat controlled-memory.md") {
      targetSection = "memory";
      output =
        "Controlled Persistent Memory: write routing, versioning/supersession, ChromaDB-backed storage, dense/BM25/option-conditioned/temporal retrieval, RRF fusion, 66% Typed-Gated accuracy on 588 PersonaMem episodes.";
    } else if (normalized.startsWith("rag ask")) {
      const ragQuestion = command.replace(/^rag ask\s*/i, "").trim() || question;
      const ragAnswer = askAgent(ragQuestion);
      targetSection = "agent";
      setQuestion(ragQuestion);
      output = `${ragAnswer.summary}: ${ragAnswer.detail}`;
    } else {
      output = `command not found: ${command}. Run help.`;
    }

    setTerminalHistory((history) => [...history.slice(-5), { command, output }]);
    setTerminal("");

    if (targetSection) {
      document.getElementById(targetSection)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function runTerminal(event) {
    event.preventDefault();
    runShellCommand(terminal);
  }

  return (
    <main
      className="app-shell"
      style={{
        "--spot-x": `${mouse.x}%`,
        "--spot-y": `${mouse.y}%`,
      }}
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        setMouse({
          x: ((event.clientX - bounds.left) / bounds.width) * 100,
          y: ((event.clientY - bounds.top) / bounds.height) * 100,
        });
      }}
    >
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => navigate("home")}>
          <span>VNS</span>
          <strong>Vaarunya N. Sridhara</strong>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {sections.map((section) => (
            <button
              key={section.id}
              className={activeSection === section.id ? "is-active" : ""}
              onClick={() => navigate(section.id)}
              type="button"
              title={section.command}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </header>

      <section id="home" className="hero section">
        <div className="hero-copy">
          <p className="eyebrow">Backend / SRE / Platform</p>
          <h1>Reliability-first systems, made visible and operable.</h1>
          <p className="hero-text">
            DevOps/Site Reliability Engineer with an M.S. in Computer Science,
            building cloud infrastructure, APIs, automation, observability, and
            production systems with clear failure modes.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">
              View work <ArrowRight size={17} />
            </a>
            <a className="ghost-button" href="mailto:vaarunyans01@gmail.com">
              Contact <Mail size={16} />
            </a>
          </div>
          <div className="signal-strip" aria-label="Career signals">
            {["100K+ wildfire records", "80% less manual processing", "50% faster releases"].map(
              (item) => (
                <span key={item}>
                  <Check size={14} /> {item}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroImage} alt="Matte workstation with terminal and infrastructure notes" />
          <div className="hero-brief">
            <div>
              <span>Seeking</span>
              <strong>Full-time SRE / DevOps / Platform roles</strong>
            </div>
            <div>
              <span>Based in</span>
              <strong>Tempe, AZ - willing to relocate</strong>
            </div>
            <div className="hero-brief-stats">
              <small>3+ yrs experience</small>
              <small>May 2026 M.S. CS</small>
              <small>99.9% SLA ops</small>
            </div>
          </div>
        </div>
      </section>

      <section id="terminal" className="terminal-nav section" aria-label="Linux command navigation">
        <div className="terminal-window">
          <div className="terminal-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="terminal-output" aria-live="polite">
            {terminalHistory.map((entry, index) => (
              <div className="terminal-line" key={`${entry.command}-${index}`}>
                <span className="terminal-prompt">vaarunya@portfolio:~$</span>
                <span className="terminal-command">{entry.command}</span>
                <p>{entry.output}</p>
              </div>
            ))}
          </div>
          <form onSubmit={runTerminal}>
            <label htmlFor="terminal-command">vaarunya@portfolio:~$</label>
            <input
              id="terminal-command"
              value={terminal}
              onChange={(event) => setTerminal(event.target.value)}
              placeholder="type help, ls, cat skills, cd experience, rag ask cloud"
            />
            <button type="submit" title="Run command">
              <Terminal size={17} />
            </button>
          </form>
          <div className="command-palette">
            {["help", "ls", "cat skills", "cat experience.log", "cd projects", "rag ask SRE"].map((command) => (
              <button key={command} type="button" onClick={() => runShellCommand(command)}>
                {command}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="systems" className="section split-section">
        <div>
          <p className="eyebrow">Systems Shape</p>
          <h2>Infrastructure instincts with backend depth.</h2>
          <p>
            I build backend and platform systems where API design, data flow,
            failure handling, and observability are treated as part of the same product.
          </p>
        </div>
        <div className="capability-grid">
          <Capability icon={ServerCog} title="Backend services" text="REST APIs, schemas, read performance, pagination, filtering, and stable contracts." />
          <Capability icon={Database} title="Data pipelines" text="Ingestion, normalization, persisted datasets, and dashboard-serving paths." />
          <Capability icon={Layers3} title="Workers and queues" text="BullMQ, Redis, SQS-style decoupling, retries, timeouts, and failure logs." />
          <Capability icon={MonitorUp} title="Observability" text="Prometheus, Grafana, CloudWatch, incident signals, and runbook-friendly telemetry." />
          <Capability icon={Network} title="Cloud networks" text="AWS and Azure infrastructure with VPC/VNet, security groups, NSGs, VPN, and ExpressRoute." />
          <Capability icon={ShieldCheck} title="Operations" text="On-call triage, disaster recovery, deployment automation, and SLA-aware day-2 work." />
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Cloud, reliability, backend, and operations toolkit.</h2>
          <p>
            A practical stack for building and operating production systems:
            infrastructure, APIs, observability, incident response, and secure access.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div>
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="section-heading row-heading">
          <div>
            <p className="eyebrow">Work Experience</p>
            <h2>Production work across cloud, backend, and operations.</h2>
          </div>
        </div>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-card" key={`${item.company}-${item.role}`}>
              <div className="experience-meta">
                <span>{item.period}</span>
                <small>{item.location}</small>
              </div>
              <div className="experience-body">
                <h3>{item.role}</h3>
                <strong>{item.company}</strong>
                <p>{item.summary}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="memory" className="section memory-section">
        <div className="section-heading">
          <p className="eyebrow">AI Systems Research</p>
          <h2>Controlled persistent memory for long-horizon assistants.</h2>
          <p>
            A research project that makes agent memory more selective, current, and
            retrieval-aware than store-everything RAG.
          </p>
        </div>
        <div className="research-console">
          <article className="research-card highlight">
            <Brain size={26} />
            <h3>Problem</h3>
            <p>
              Long-horizon assistants need memory, but vanilla RAG can store too much:
              temporary details, repeated statements, and preferences that become stale.
            </p>
          </article>
          <article className="research-card">
            <MemoryStick size={24} />
            <h3>Architecture</h3>
            <p>
              Built a controlled pipeline with write routing, versioned memory records,
              supersession for outdated preferences, and a persistent ChromaDB-backed store.
            </p>
          </article>
          <article className="research-card">
            <Search size={24} />
            <h3>Retrieval</h3>
            <p>
              Combined dense retrieval, BM25, option-conditioned retrieval, temporal
              signals, RRF-style fusion, duplicate removal, and diversity filtering.
            </p>
          </article>
          <article className="research-card metrics">
            <span>588</span>
            <p>clean PersonaMem v1 32k episodes evaluated</p>
            <span>66%</span>
            <p>accuracy for the Typed-Gated controlled variant</p>
            <span>60%+</span>
            <p>fewer stored memories than vanilla RAG in the report analysis</p>
          </article>
          <article className="research-card wide">
            <h3>Outcome</h3>
            <p>
              The Typed-Gated variant outperformed vanilla RAG overall by selecting
              memory evidence based on question type. It performed especially well on
              fact recall, generalization, and preference-evolution questions, showing
              that memory quality and update handling can matter more than raw storage volume.
            </p>
            <div className="research-tags">
              {["Python", "ChromaDB", "PersonaMem", "RAG", "BM25", "RRF fusion", "Llama-4-Scout"].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-heading row-heading">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2>Project cards designed for scanning.</h2>
          </div>
          <div className="filter-group" aria-label="Project filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "is-active" : ""}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <a
              className="project-card"
              href={project.repo || "#memory"}
              target={project.repo ? "_blank" : undefined}
              rel={project.repo ? "noreferrer" : undefined}
              key={project.name}
            >
              <span>{project.signal}</span>
              <h3>{project.name}</h3>
              <p>{project.impact}</p>
              <div>
                {project.stack.map((item) => (
                  <small key={item}>{item}</small>
                ))}
              </div>
              <strong>
                {project.repo ? "View repository" : "View case study"} <ChevronRight size={16} />
              </strong>
            </a>
          ))}
        </div>
      </section>

      <section id="agent" className="section agent-section">
        <div className="agent-panel">
          <div>
            <p className="eyebrow">RAG Agent</p>
            <h2>Ask the portfolio a question.</h2>
            <p>
              This lightweight retrieval agent ranks portfolio facts and project evidence
              in the browser, then answers with cited context.
            </p>
          </div>
          <div className="agent-box">
            <label htmlFor="rag-question">
              <Search size={17} /> Question
            </label>
            <input
              id="rag-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
            />
            <div className="starter-questions" aria-label="Suggested questions">
              {suggestedQuestions.map((item) => (
                <button key={item} type="button" onClick={() => setQuestion(item)}>
                  {item}
                </button>
              ))}
            </div>
            <div className="answer-card">
              <strong>{answer.summary}</strong>
              <p>{answer.detail}</p>
              <div className="sources">
                {answer.sources.map((source) => (
                  <span key={source}>{source}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Looking for full-time SRE, DevOps, platform, and backend roles.</h2>
        </div>
        <div className="contact-actions">
          <a href="mailto:vaarunyans01@gmail.com">
            <Mail size={18} /> Email
          </a>
          <a href="https://github.com/vnaruvan" target="_blank" rel="noreferrer">
            <Code2 size={18} /> GitHub
          </a>
          <a href="https://linkedin.com/in/vaarunya-ns" target="_blank" rel="noreferrer">
            <Network size={18} /> LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}

function Capability({ icon: Icon, title, text }) {
  return (
    <article className="capability-card">
      <Icon size={22} />
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function askAgent(question) {
  const corpus = [
    ...facts,
    ...recruiterQa.map((item) => ({
      title: item.question,
      body: item.answer,
      tags: [...item.tags, item.topic],
    })),
  ];
  const tokens = tokenize(question);
  const query = question.toLowerCase();
  const directMatch = recruiterQa.find((item) => normalize(item.question) === normalize(question));

  if (directMatch) {
    return {
      summary: directMatch.question,
      detail: directMatch.answer,
      sources: [`Recruiter FAQ: ${directMatch.topic}`],
    };
  }

  const ranked = corpus
    .map((fact) => ({
      ...fact,
      score:
        tokenize(`${fact.title} ${fact.body} ${fact.tags.join(" ")}`).filter((token) =>
          tokens.includes(token),
        ).length + (fact.tags.some((tag) => question.toLowerCase().includes(tag)) ? 3 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const best = ranked.filter((item) => item.score > 0);
  const selected = best.length ? best : [facts[0], facts[1], facts[2]];
  const sourceTitles = selected.map((item) => item.title);

  if (matches(query, ["available", "availability", "full-time", "full time", "role", "roles", "hire", "hiring"])) {
    return {
      summary: "Availability",
      detail:
        "Vaarunya completed her M.S. in Computer Science at Arizona State University in May 2026 and is looking for full-time SRE, DevOps, platform, cloud infrastructure, and backend engineering roles. She is based in Tempe, AZ and willing to relocate.",
      sources: ["Profile", "Education"],
    };
  }

  if (matches(query, ["experience", "work", "tcs", "alvia", "internship", "professional"])) {
    return {
      summary: "Work Experience",
      detail:
        "Vaarunya has 3+ years of combined professional and internship experience. At TCS, she automated AWS/Azure infrastructure with Terraform, CloudFormation, and ARM, supported on-call banking production systems, handled P1 incidents, runbooks, RCA, postmortems, DR validation, cloud networking, and cost optimization. At Alvia, she built Postgres/PostGIS REST services, ingestion pipelines, and BullMQ/Redis worker workflows for 100K+ geospatial records.",
      sources: ["Tata Consultancy Services", "TCS Operations", "TCS Cloud Scale", "Alvia Systems", "Alvia Workers"],
    };
  }

  if (matches(query, ["skill", "stack", "tools", "terraform", "kubernetes", "aws", "azure", "devops", "sre"])) {
    return {
      summary: "Technical Skills",
      detail:
        "Her core stack includes Python, Bash, SQL, FastAPI, PostgreSQL, PostGIS, Redis, SQLAlchemy, Docker, Linux RHEL, Kubernetes, Helm, Terraform, CloudFormation, AWS, Azure, Prometheus, Grafana, CloudWatch, Azure Monitor, Jenkins, GitHub Actions, SonarQube, Trivy, IAM/RBAC, secrets management, and cloud networking.",
      sources: ["Primary Stack", "SRE and Operations"],
    };
  }

  if (matches(query, ["education", "degree", "masters", "master", "gpa", "asu", "graduated"])) {
    return {
      summary: "Education",
      detail:
        "Vaarunya completed her M.S. in Computer Science at Arizona State University in May 2026 with a 3.73 GPA. She also holds a B.E. in Electronics and Communication Engineering from Visvesvaraya Technological University.",
      sources: ["Education"],
    };
  }

  if (matches(query, ["controlled memory", "memory", "rag", "llm", "personamem", "research"])) {
    return {
      summary: "Controlled Persistent Memory",
      detail:
        "Her controlled memory research built a selective long-horizon assistant memory pipeline with write routing, versioning/supersession, ChromaDB-backed storage, dense retrieval, BM25, option-conditioned retrieval, temporal signals, RRF-style fusion, duplicate removal, and diversity filtering. The Typed-Gated variant reached 66% accuracy on 588 clean PersonaMem v1 32k episodes, compared with 63% for vanilla RAG.",
      sources: ["Controlled Persistent Memory", "Controlled Memory Results"],
    };
  }

  if (matches(query, ["cloud platform", "cloud platforms", "aws", "azure", "cloud experience"])) {
    return {
      summary: "Cloud Experience",
      detail:
        "Vaarunya has worked with Azure and AWS across professional, internship, and academic settings. Her experience includes Terraform, CloudFormation, ARM, Azure VNets, Azure Monitor, Functions, Logic Apps, AWS EC2, S3, SQS, Lambda, ECR, CloudWatch, IAM, VPCs, monitoring, backup/recovery, and disaster recovery workflows.",
      sources: ["Primary Stack", "TCS Cloud Scale", "TCS Operations"],
    };
  }

  if (matches(query, ["private", "phone", "contact information", "personal information"])) {
    return {
      summary: "Contact Information",
      detail:
        "I can share the public contact information shown on this portfolio: email, GitHub, and LinkedIn. For anything private, please contact Vaarunya directly through the listed email or LinkedIn profile.",
      sources: ["Chatbot Safety", "Contact"],
    };
  }

  if (matches(query, ["outside", "unrelated", "not about"])) {
    return {
      summary: "Scope",
      detail:
        "This portfolio assistant is designed to answer questions about Vaarunya's background, skills, projects, education, and experience. For unrelated topics, it should give a limited response instead of guessing.",
      sources: ["Chatbot Safety"],
    };
  }

  return {
    summary: selected[0].title,
    detail: selected.map((item) => item.body).join(" "),
    sources: sourceTitles,
  };
}

function matches(query, terms) {
  return terms.some((term) => query.includes(term));
}

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function tokenize(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9+.#-]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2);
}

createRoot(document.getElementById("root")).render(<App />);
