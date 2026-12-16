// /lib/data.ts
import type { Education, Experience, PersonalInfo, Project, SkillCategory } from "@/lib/types";

export const personalInfo: PersonalInfo = {
  name: "Aavash Bhattarai",
  title: "AI Engineer",
  tagline:
    "Building production agentic systems and deploying them with clients: LLM agents, RAG, and evaluations in Python and TypeScript, shipped on AWS and Azure with Kubernetes and Terraform.",
  email: "aavashbhattarai@gmail.com",
  location: "Richmond, Virginia",
  github: "https://github.com/bhattarai-aavash",
  linkedin: "https://www.linkedin.com/in/aavash-bhattarai-256281141/?skipRedirect=true",
  resumeUrl: "/resume.pdf",
};

export const about = {
  profileImage: "/images/aavash.jpeg",
  bio: `AI engineer based in Richmond, Virginia who builds production agentic systems and deploys them with clients — LLM agents, RAG, and evaluations in Python and TypeScript, shipped on AWS and Azure with Kubernetes and Terraform. With an M.S. in Computer Science from the University of Wyoming, my work spans offline eval pipelines, distributed ML and forecasting systems, edge computer vision on NVIDIA Jetson, and full-stack AI applications.`,
  stats: [
    { label: "Years of Experience", value: "3+" },
    { label: "Concurrent Requests", value: "1,000+" },
    { label: "RAG Docs Indexed", value: "50,000+" },
    { label: "Inference Cost Cut", value: "40%+" },
  ],
};

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "Go",
      "C",
      "C++",
      "Bash",
      "Java",
      "C#",
    ],
  },
  {
    category: "Agents & LLMs",
    items: [
      "LangGraph",
      "LangChain",
      "LlamaIndex",
      "OpenAI Agents SDK",
      "Pydantic AI",
      "MCP",
      "RAG",
      "Tool Calling",
    ],
  },
  {
    category: "LLM Platforms",
    items: [
      "Anthropic API",
      "OpenAI API",
      "Gemini API",
      "Azure OpenAI",
      "AWS Bedrock",
      "Hugging Face",
      "Ollama",
    ],
  },
  {
    category: "AI Coding",
    items: [
      "Claude Code",
      "Codex",
      "Cursor",
      "GitHub Copilot",
      "Repo Instruction Files",
      "Parallel Agents",
    ],
  },
  {
    category: "Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "TensorRT",
      "Computer Vision",
      "Time-Series Forecasting",
    ],
  },
  {
    category: "Back End & Web",
    items: ["FastAPI", "Node.js", "Express", "React", "Next.js", "REST APIs", "GraphQL", "gRPC"],
  },
  {
    category: "Data",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Kafka",
      "PySpark",
      "Airflow",
      "dbt",
      "Pandera",
      "Databricks",
      "Snowflake",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Helm", "Terraform", "CI/CD", "GitLab CI"],
  },
  {
    category: "Evals & Observability",
    items: [
      "MLflow",
      "Weights & Biases",
      "LangSmith",
      "Braintrust",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    category: "Security & Testing",
    items: ["OAuth 2.0", "OpenID Connect", "PKI Fundamentals", "pytest", "Playwright", "mypy", "ruff"],
  },
];

export const experience: Experience[] = [
  {
    company: "University of Wyoming",
    role: "Graduate Research Assistant",
    location: "Laramie, WY",
    dates: "Aug 2024 – Aug 2026",
    bullets: [
      "Built offline eval and regression pipelines in MLflow and Weights & Biases with feedback loops and guardrails, benchmarking LLM and model accuracy, latency, and cost and blocking releases below quality thresholds.",
      "Forecast soil moisture change across 12 RISMA sensor networks (2011–2023) with PyTorch GRU and graph neural networks; the GRU reached 99%, 90%, and 80% R² at 1, 3, and 14 days, with comparable graph-model results.",
      "Applied Bayesian methods to reason about forecast uncertainty, running experiments on HPC with SLURM.",
      "Designed a gossip-based decentralized training scheme across distributed sensor clusters, exchanging gradients peer-to-peer with no central parameter server so models train directly on locally collected data.",
      "Ran distributed graph-coloring experiments with causal consistency on KeyDB, a C/C++ in-memory datastore, to test and compare consistency models.",
      "Built an auto-labeling pipeline with GroundingDINO for about 1,000 images of 10 native Wyoming plant classes and trained a segmentation and classification model (95% mIoU).",
      "Optimized the model with TensorRT and deployed it on NVIDIA Jetson in a controlled-environment greenhouse, raising inference from 20–30 to 90+ FPS; demoed it at a workshop for middle and high school students.",
      "Connected moisture, light, and pH sensors and a camera on a Raspberry Pi to monitor greenhouse conditions.",
      "Installed and configured Windows and Linux on multiple machines for a distributed systems lab.",
    ],
  },
  {
    company: "FuseMachines",
    role: "Machine Learning Engineer",
    location: "New York, NY (Remote)",
    dates: "Jul 2023 – Jul 2024",
    bullets: [
      "Shipped production agentic AI systems (GPT-4, LangGraph, FastAPI) with RAG, tool calling, persistent memory, and structured output parsing, serving 1,000+ concurrent requests and improving user engagement by 10%.",
      "On a team of 7, worked directly with a startup client to build a production chatbot (LangChain, FastAPI, ChromaDB) that ingests their PDFs and Excel files for Q&A, op-ed drafting, and speech generation grounded in real documents, using sentiment analysis and domain expert feedback loops to improve accuracy.",
      "Operated live AI systems: measured production behavior, identified failure modes, iterated on prompt and agent logic, and presented weekly performance updates and recommendations to stakeholders.",
      "Evaluated LLM output quality with LangSmith and Braintrust; tracked experiments in Weights & Biases and MLflow.",
      "Worked hands-on with open-weight LLMs (Mistral via Ollama) locally and on HPC alongside GPT-4, integrating and fine-tuning models for conversational AI.",
      "Deployed AI microservices on AWS and Azure with Docker, Kubernetes, and Terraform, using CI/CD pipelines with automated testing and staged rollouts.",
      "Implemented OAuth 2.0 flows to secure API integrations between internal services and third-party systems.",
      "Prepared tutorials and walkthroughs on deep unsupervised learning and LLM fine-tuning for 200+ students.",
    ],
  },
  {
    company: "FuseMachines",
    role: "AI Intern",
    location: "New York, NY (Remote)",
    dates: "Apr 2023 – Jul 2023",
    bullets: [
      "Built a RAG pipeline over 50,000+ unstructured documents with ChromaDB, embeddings, and prompt engineering, improving extraction accuracy by 5% and cutting latency by 35%.",
      "Fine-tuned Hugging Face transformers on DocVQA and SQuAD 2.0 for structured extraction, with automated eval pipelines benchmarking quality before deployment.",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "alex-the-pt",
    title: "Alex the Personal Trainer",
    description:
      "Solo-built live AI personal trainer for workouts, nutrition, recovery, and form, with a LangGraph agent, OAuth 2.0, AWS/Terraform deployment, and cost-aware multi-model routing that cut inference cost by over 40%.",
    details:
      "Solo-built and shipped a live AI personal trainer that users chat with about workouts, nutrition, recovery, and form. Powered by a Next.js, React, and TypeScript front end and a FastAPI and LangGraph agent with retrieval, tool calling, persistent memory across sessions, and OAuth 2.0 authentication. Deployed on AWS with Terraform-managed infrastructure, CI/CD, structured logging, and observability.",
    highlights: [
      "Solo-built and shipped a live AI personal trainer that users chat with about workouts, nutrition, recovery, and form.",
      "Next.js, React, and TypeScript front end; FastAPI and LangGraph agent with retrieval, tool calling, and memory across sessions; OAuth 2.0 authentication.",
      "Deployed on AWS with Terraform-managed infrastructure, CI/CD, structured logging, and observability; cost-aware multi-model routing cut inference cost by over 40%.",
    ],
    image: "",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "RAG",
      "OAuth 2.0",
      "AWS",
      "Terraform",
      "CI/CD",
    ],
    github: "https://github.com/bhattarai-aavash/alex_the_pt",
    demo: "https://alex-the-pt.vercel.app",
  },
  {
    slug: "grounded-read",
    title: "GroundedRead",
    description:
      "Citation-grounded question-answering agent over 33 distributed-systems papers using a LangGraph supervisor, writer, and critic on a local Llama 3.1 model with hybrid retrieval and fail-closed grounding checks.",
    details:
      "A citation-grounded question-answering agent over 33 distributed-systems papers (Raft, Paxos, Spanner, Dynamo, GFS), built with a LangGraph supervisor, writer, and critic on a local Llama 3.1 model. Uses hybrid retrieval and reciprocal rank fusion, iterated via a 38-question config-flag-driven evaluation harness, and enforces fail-closed grounding and abstention guards.",
    highlights: [
      "A citation-grounded question-answering agent over 33 distributed-systems papers (Raft, Paxos, Spanner, Dynamo, GFS): a LangGraph supervisor, writer, and critic on a local Llama 3.1 model.",
      "Hybrid retrieval: column-aware PyMuPDF extraction for two-column ACM/USENIX papers, contextual chunk prefixes, all-MiniLM-L6-v2 embeddings in Chroma, and BM25 fused by reciprocal rank fusion.",
      "A config-flag-driven eval harness (38 questions, including abstention and prompt-injection cases) drove ablations: column-aware extraction +0.125 recall, contextual prefixes +0.056 recall@k, BM25 fusion +0.093 MRR; a cross-encoder reranker cut hit@k by 0.139 and was left disabled.",
      "Fail-closed grounding checks, citation enforcement, input sanitization, and an abstention guard that returns INSUFFICIENT_CONTEXT instead of ungrounded or injected output, covered by pytest unit and graph tests.",
    ],
    image: "",
    tech: [
      "Python",
      "LangGraph",
      "Llama 3.1",
      "Chroma",
      "BM25",
      "PyMuPDF",
      "Reciprocal Rank Fusion",
      "pytest",
    ],
    github: "https://github.com/bhattarai-aavash/groundedRead",
    demo: "",
  },
  {
    slug: "citi-bike-data-platform",
    title: "Citi Bike Data Platform",
    description:
      "Medallion-architecture data platform processing 3.9M+ monthly NYC Citi Bike trips with Airflow 2.9, PySpark, dbt-duckdb gold marts, and Pandera quality gates keeping 99.96% of trips valid.",
    details:
      "A medallion-architecture data platform (raw, bronze, silver, gold) processing 3.9M+ monthly NYC Citi Bike trips, orchestrated with Airflow 2.9 and PySpark on a standalone Spark cluster, with dbt-duckdb gold marts for SQL analysis. Enforces explicit schemas across multi-year format changes, Pandera quality gates, idempotent S3 ingestion, and SCD Type 2 station history.",
    highlights: [
      "A medallion-architecture data platform (raw, bronze, silver, gold) processing 3.9M+ monthly NYC Citi Bike trips, orchestrated with Airflow 2.9 and PySpark on a standalone Spark cluster, with dbt-duckdb gold marts for SQL analysis.",
      "Explicit schemas handle format changes across years of files; Pandera quality gates keep 99.96% of trips valid with zero schema violations; idempotent S3 ingestion and SCD Type 2 station history.",
    ],
    image: "",
    tech: [
      "PySpark",
      "Airflow 2.9",
      "dbt-duckdb",
      "Pandera",
      "AWS S3",
      "SQL",
      "Medallion Architecture",
      "SCD Type 2",
    ],
    github: "https://github.com/bhattarai-aavash/citi_bike_nyc",
    demo: "",
  },
  {
    slug: "wyoming-plant-recognition",
    title: "Wyoming Plant Recognition",
    description:
      "Computer vision on edge devices: GroundingDINO auto-labeling and a segmentation model for real-time inference on NVIDIA Jetson.",
    details:
      "Computer vision on edge devices: GroundingDINO auto-labeling and a segmentation model for real-time inference on NVIDIA Jetson.",
    highlights: [
      "Computer vision on edge devices: GroundingDINO auto-labeling and a segmentation model for real-time inference on NVIDIA Jetson.",
    ],
    image: "",
    tech: [
      "Python",
      "GroundingDINO",
      "NVIDIA Jetson",
      "Computer Vision",
      "Semantic Segmentation",
    ],
    github: "https://github.com/bhattarai-aavash/wyoming-plant-recognition",
    demo: "",
  },
];

export const education: Education[] = [
  {
    school: "University of Wyoming",
    degree: "M.S. in Computer Science",
    dates: "Aug 2026",
    gpa: "4.00",
  },
  {
    school: "Kathmandu Engineering College, Tribhuvan University",
    degree: "B.E. in Computer Engineering",
    dates: "Aug 2023",
    gpa: "",
  },
];

export const publications = [
  {
    title: "Improving Performance of Distributed Deep Learning in Malware and Intrusion Detection through Relaxed Consistency",
    venue: "IEEE 5th Cyber Awareness and Research Symposium (CARS'25)",
    year: "2025",
  },
];
