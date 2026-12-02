window.PORTFOLIO_DATA = {
  profile: {
    name: "Wojciech (Wojtek) Pluta",
    role: "AI Ecosystem & Technical GTM Leader",
    location: "Vevey / Zurich, Switzerland",
    email: "wspluta@gmail.com",
    linkedin: "https://www.linkedin.com/in/wspluta/",
    github: "https://github.com/WSPluta",
    oracleOrg: "https://github.com/oracle-devrel",
    oracleBuild: "https://oracle.com/build",
    oracleYoutube: "https://www.youtube.com/@OracleDevelopers",
    oracleBlogsAuthor: "https://blogs.oracle.com/authors/wojciechpluta/",
    theNewStackAuthor: "https://thenewstack.io/author/wojciech-pluta/",
  },
  metrics: [
    {
      id: "hub-stars",
      value: "4,509 ★",
      label: "Oracle AI Developer Hub",
      detail: "860 forks · flagship AI & agent repo",
    },
    {
      id: "org-scale",
      value: "317",
      label: "oracle-devrel Repos",
      detail: "1,135 org followers · developer platform",
    },
    {
      id: "dev-reach",
      value: "16,037",
      label: "Developers Enabled",
      detail: "vs. 5,000 target across 18 initiatives",
    },
    {
      id: "team-growth",
      value: "3 → 11",
      label: "Org Scaled · 17+ Yrs",
      detail: "Enterprise architecture, presales & AI",
    },
  ],
  featuredLead: {
    eyebrow: "Flagship Ecosystem & Platform Ownership",
    title: "Oracle Build & Oracle AI Developer Hub",
    summary:
      "Lead the team that built oracle.com/build, the Oracle AI Developer Hub on GitHub, Oracle Developers YouTube, and the developer blog—turning AI Database, retrieval, agent memory, and GPU infrastructure into runnable reference architectures.",
    links: [
      {
        label: "oracle-ai-developer-hub",
        url: "https://github.com/oracle-devrel/oracle-ai-developer-hub",
        primary: true,
      },
      {
        label: "oracle.com/build",
        url: "https://oracle.com/build",
      },
      {
        label: "Oracle Agent Memory App",
        url: "https://github.com/oracle-devrel/oracle-ai-developer-hub/tree/main/apps/oracle-agent-memory",
      },
      {
        label: "IDP Reference App",
        url: "https://github.com/oracle-devrel/oracle-ai-developer-hub/tree/main/apps/idp-oracle-ai-database",
      },
    ],
  },
  featuredSolutions: [
    {
      tag: "Inference · NVIDIA NIM",
      title: "Scale NVIDIA NIM Inference",
      summary:
        "Deploying and scaling NVIDIA NIM microservices on OCI Kubernetes Engine (OKE) with NVIDIA GPUs and Object Storage model repositories for low-latency, high-throughput inference.",
      url: "https://www.oracle.com/artificial-intelligence/scale-nvidia-nim-inference/",
      cta: "Read architecture",
    },
    {
      tag: "Training · Distributed GPUs",
      title: "Using Data Parallelism to Train Custom AI Models Faster",
      summary:
        "Technical walkthrough on Oracle Developers YouTube demonstrating distributed data-parallelism patterns to accelerate custom model training.",
      url: "https://www.youtube.com/watch?v=9VYoH21h4Vk",
      cta: "Watch session",
    },
    {
      tag: "Multicloud · Google Vertex AI",
      title: "Build a Multicloud AI Chatbot with Google",
      summary:
        "Multicloud RAG reference architecture pairing Google Vertex AI with Oracle AI Database vector search via Oracle Database@Google Cloud.",
      url: "https://www.oracle.com/artificial-intelligence/build-multicloud-ai-chatbot-with-google/",
      cta: "Explore solution",
    },
  ],
  repositories: [
    {
      name: "oracle-devrel/oracle-ai-developer-hub",
      url: "https://github.com/oracle-devrel/oracle-ai-developer-hub",
      stars: "4,509 ★ · 860 forks",
      tags: ["Agents", "Agent Memory", "Hybrid RAG", "MCP"],
      description:
        "Reference apps, notebooks, and workshops for RAG, vector & hybrid search, AI agents, continual learning, and agent memory on Oracle AI Database and OCI GenAI.",
    },
    {
      name: "oracle-devrel/oci-oke-nvidia-operator-genai",
      url: "https://github.com/oracle-devrel/oci-oke-nvidia-operator-genai",
      stars: "NVIDIA GPU Operator",
      tags: ["Kubernetes", "NVIDIA GPUs", "GenAI"],
      description:
        "Configuring and operating NVIDIA GPU Operator on OCI Kubernetes Engine (OKE) for generative AI serving and workload orchestration.",
    },
    {
      name: "oracle-devrel/oci-genai-finetuning",
      url: "https://github.com/oracle-devrel/oci-genai-finetuning",
      stars: "11 ★ · 5 forks",
      tags: ["Fine-Tuning", "LLMs", "OCI GenAI"],
      description:
        "Hands-on guide and examples for efficiently fine-tuning large language models in OCI Generative AI.",
    },
    {
      name: "oracle-devrel/oci-terraform-genai-llm-on-gpuvms",
      url: "https://github.com/oracle-devrel/oci-terraform-genai-llm-on-gpuvms",
      stars: "6 ★ · 2 forks",
      tags: ["Terraform", "GPU VMs", "LLM Infra"],
      description:
        "Infrastructure-as-code Terraform automation for provisioning GPU virtual machines and deploying LLM inference stacks on OCI.",
    },
    {
      name: "oracle-devrel/oci-jet-garage-clock",
      url: "https://github.com/oracle-devrel/oci-jet-garage-clock",
      stars: "7 ★ · 6 forks · Red Bull Trackside",
      tags: ["Red Bull Racing", "TypeScript", "Preact / JET", "OCI Containers"],
      description:
        "Preact and Oracle JET TypeScript garage clock deployed via Docker to OCI Container Instances—used live by Oracle Red Bull Racing in their trackside garage.",
    },
    {
      name: "oracle-devrel/save-the-wildlife",
      url: "https://github.com/oracle-devrel/save-the-wildlife",
      stars: "5 ★ · 64 forks",
      tags: ["Three.js", "Kubernetes", "Terraform", "Coherence / Redis"],
      description:
        "Multiplayer Three.js cloud-native modernization workshop taking an app from Terraform VMs and Docker to Kubernetes with CI/CD, Kustomize, Coherence, and Redis for in-memory concurrency.",
    },
  ],
  articles: [
    {
      title: "The five checks that show what your AI agent carries into its next session",
      url: "https://thenewstack.io/five-ai-agent-memory-checks/",
      date: "Nov 2026",
      publication: "The New Stack",
      category: "agents",
      isExternal: true,
      summary:
        "Practical persistence verification checks covering what context, state, and memory an agent actually retains across session boundaries.",
    },
    {
      title: "How to Build a REST API for an AI Application",
      url: "https://blogs.oracle.com/developers/how-to-build-a-rest-api-for-an-ai-application",
      date: "Aug 2026",
      publication: "Oracle Developers",
      category: "agents",
      isExternal: false,
      summary:
        "FastAPI, Pydantic, and Oracle AI Database architectural patterns for serving model inference, retrieval, and durable conversation state.",
    },
    {
      title: "How I Taught an AI to Sound Like Me: Agent Memory with Oracle AI Database",
      url: "https://blogs.oracle.com/developers/how-i-taught-an-ai-to-sound-like-me-agent-memory-with-oracle-database-26ai",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "agents",
      isExternal: false,
      summary:
        "Designing scoped, persistent agent memory in Oracle AI Database so assistants retain style, preferences, and operational context.",
    },
    {
      title: "Build an Intelligent Document Processor in One Data Store",
      url: "https://blogs.oracle.com/developers/build-an-intelligent-document-processor-in-one-data-store",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "rag",
      isExternal: false,
      summary:
        "End-to-end multimodal document processing and retrieval pipeline consolidated inside a single enterprise data store.",
    },
    {
      title: "Build a Self-Improving Second Brain on Oracle AI Database",
      url: "https://blogs.oracle.com/developers/build-a-self-improving-second-brain-on-oracle-ai-database",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "agents",
      isExternal: false,
      summary:
        "Continual-learning knowledge workflow combining structured SQL state, vector recall, and feedback loops.",
    },
    {
      title: "Production RAG Evaluation: Keyword, Vector, SQL, or Hybrid Search?",
      url: "https://blogs.oracle.com/developers/production-rag-evaluation-keyword-vector-sql-or-hybrid-search",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "rag",
      isExternal: false,
      summary:
        "Benchmarking retrieval strategies across real enterprise queries to pick the right balance of keyword, vector, and SQL filtering.",
    },
    {
      title: "How to Troubleshoot Vector Search in an AI Application",
      url: "https://blogs.oracle.com/developers/how-to-troubleshoot-vector-search-in-an-ai-application",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "rag",
      isExternal: false,
      summary:
        "Systematic debugging playbook for recall drops, embedding mismatches, chunk boundaries, and index configuration issues.",
    },
    {
      title: "How to Detect RAG Index Drift: Deleted Docs, Stale Chunks, and Duplicate Embeddings",
      url: "https://blogs.oracle.com/developers/how-to-detect-rag-index-drift-deleted-docs-stale-chunks-and-duplicate-embeddings",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "rag",
      isExternal: false,
      summary:
        "Operational checks for preventing silent retrieval degradation from orphaned chunks, stale records, and duplicate vectors.",
    },
    {
      title: "Agent Memory Is Not RAG: Conversation IDs, Durable State, and Scoped Recall",
      url: "https://blogs.oracle.com/developers/agent-memory-is-not-rag",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "agents",
      isExternal: false,
      summary:
        "Why stateless document retrieval fails for multi-turn agents and how to model conversation IDs, durable state, and scoped recall.",
    },
    {
      title: "RAG Chunking and Parsing for Tables, PDFs, Transcripts, and Media",
      url: "https://blogs.oracle.com/developers/rag-chunking-and-parsing-for-tables-pdfs-transcripts-and-media",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "rag",
      isExternal: false,
      summary:
        "Structure-aware parsing and chunking techniques for complex financial tables, multi-column PDFs, transcripts, and media.",
    },
    {
      title: "Real-Time RAG: Live SQL, Incremental Indexing, and Freshness Tests",
      url: "https://blogs.oracle.com/developers/real-time-rag-live-sql-incremental-indexing-and-freshness-tests",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "rag",
      isExternal: false,
      summary:
        "Combining live transactional SQL queries with incremental vector indexing and automated data-freshness verification.",
    },
    {
      title: "Secure Enterprise RAG: ACLs, Tenant Filters, Provenance, and Oracle Deep Data Security",
      url: "https://blogs.oracle.com/developers/secure-enterprise-rag-acls-tenant-filters-provenance-and-oracle-deep-data-security",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "rag",
      isExternal: false,
      summary:
        "Enforcing row-level access controls, multi-tenant isolation, and source provenance inside regulated enterprise AI pipelines.",
    },
    {
      title: "How to Evaluate Production RAG: Keyword, Vector, SQL, and Hybrid Retrieval",
      url: "https://blogs.oracle.com/developers/how-to-evaluate-production-rag-keyword-vector-sql-and-hybrid-retrieval",
      date: "Jul 2026",
      publication: "Oracle Developers",
      category: "rag",
      isExternal: false,
      summary:
        "Evaluation harness design for measuring retrieval precision, recall, and latency across hybrid search pipelines.",
    },
    {
      title: "The Agent Communication Matrix: When MCP, A2A, and Plain REST Each Win",
      url: "https://blogs.oracle.com/developers/the-agent-communication-matrix-when-mcp-a2a-and-plain-rest-each-win",
      date: "Jun 2026",
      publication: "Oracle Developers",
      category: "agents",
      isExternal: false,
      summary:
        "Architectural trade-off guide comparing Model Context Protocol (MCP), Agent2Agent (A2A), and standard REST interfaces.",
    },
  ],
  timeline: [
    {
      period: "Jan 2024 – Present",
      location: "Switzerland / Global",
      company: "Oracle",
      role: "Director, AI Technical Product Marketing",
      highlights: [
        "Lead the team behind oracle.com/build, the oracle-devrel GitHub org (317 repos), Oracle AI Developer Hub (4.5k+ ★), Oracle Developers YouTube, and developer blog.",
        "Scaled the organization from 3 to 11 roles and drove 18 initiatives enabling 16,037 developers against a target of 5,000.",
        "Partner with Product, Engineering, Sales, and ecosystem partners to turn AI Database, GPU/NIM inference, RAG, and agent memory into runnable solutions.",
      ],
    },
    {
      period: "Apr 2022 – Apr 2024",
      location: "Switzerland / UK",
      company: "Oracle",
      role: "Developer Relations Lead, OCI Application Development",
      highlights: [
        "Led developer enablement for OCI application development, building cloud-native and AI demos and feeding developer requirements directly into Product planning.",
      ],
    },
    {
      period: "Feb 2019 – Jun 2022",
      location: "United Kingdom",
      company: "Oracle",
      role: "Principal Solutions Engineer",
      highlights: [
        "Led technical discovery, solution architecture, and executive trade-off briefings across multimillion-dollar enterprise SaaS and cloud evaluations.",
      ],
    },
    {
      period: "Feb 2016 – Feb 2019",
      location: "United Kingdom",
      company: "Oracle",
      role: "Senior Solutions Consultant",
      highlights: [
        "Guided enterprise customers through SaaS modernization, workflow design, and platform capability mapping.",
      ],
    },
    {
      period: "Jan 2014 – Feb 2016",
      location: "United Kingdom",
      company: "Nestlé Professional",
      role: "Application Architect",
      highlights: [
        "Designed and delivered an enterprise business intelligence platform while coordinating external agencies and systems integrators.",
      ],
    },
  ],
};
