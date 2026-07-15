// Portfolio content — edit this file to update your site.
window.PORTFOLIO = {
  projects: [
    {
      title: "Where it all started — Agile Notes",
      description:
        "My first full-stack rodeo. CRUD, auth, the whole MERN stack — where I learned that shipping beats perfecting.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/satyasai1916/Agile-Notes",
    },
    {
      title: "Problem solver, me",
      description:
        "My first-ever software project — a UI to help people find COVID vaccination centers nearby. Small scope, real impact.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "",
    },
    {
      title: "My ML curiosity phase",
      description:
        "LSTM stock prediction on Google stock data. Spoiler: markets are hard.",
      tech: ["Python", "TensorFlow", "Pandas", "NumPy"],
      github: "https://github.com/satyasai1916/Stock-Prediction-using-LSTM",
    },
    {
      title: "Everyone does a RAG",
      description:
        "Intelligent chatbot with context-aware responses and vector search. Lives in production, not on GitHub.",
      tech: ["Python", "FastAPI", "OpenAI", "Qdrant"],
      github: "",
    },
    {
      title: "Streaming LLMs before it was cool",
      description:
        "Multi-provider LLM chat with real-time streaming and inference logging.",
      tech: ["TypeScript", "React", "Node.js", "OpenAI"],
      github: "https://github.com/satyasai1916/llm-inference-logger",
    },
    {
      title: "C++ vs Python — who wins?",
      description:
        "FastIndex — text parsing and search benchmarked across C++ and Python.",
      tech: ["C++", "Python", "Algorithms"],
      github: "https://github.com/satyasai1916/FastIndex",
    },
  ],

  experiences: [
    {
      company: "Rakuten Mobile Inc",
      role: "Software Engineer (BBB grade)",
      duration: "June 2026 – Present",
      current: true,
      points: [
        "Promoted to BBB grade — own the full product lifecycle for telecom optimization platforms at 100K+ cells serving 10M+ subscribers.",
        "Drive technical direction as a product-minded engineer across distributed systems.",
        "Mentor peers and lead initiatives that scale network optimization with measurable customer impact.",
      ],
    },
    {
      company: "Rakuten Mobile Inc",
      role: "Software Engineer",
      duration: "April 2025 – June 2026",
      points: [
        "Designed and shipped distributed optimization platforms across 1K+ cells, improving experience for 100K+ subscribers.",
        "Built microservice architectures from scratch on Kubernetes for greenfield telecom applications.",
        "Shifted from big-data engineering to production microservices at scale.",
      ],
    },
    {
      company: "Rakuten Mobile Inc",
      role: "Software Engineer",
      duration: "March 2024 – April 2025",
      points: [
        "Built ETL pipelines processing terabytes of telecom data with BigQuery and ClickHouse.",
        "Developed RAG-based agents for internal knowledge retrieval across large-scale datasets.",
      ],
    },
    {
      company: "Fiserv",
      role: "Summer Intern",
      duration: "May 2022 – June 2022",
      points: ["Python automations and internal tooling."],
    },
  ],

  skills: [
    {
      category: "Backend & Data",
      items: ["Node.js", "Python", "FastAPI", "PostgreSQL", "MongoDB", "BigQuery", "ClickHouse"],
    },
    {
      category: "Platform & DevOps",
      items: ["Kubernetes", "Docker", "CI/CD", "Linux", "Distributed Systems"],
    },
    {
      category: "AI & Product",
      items: ["RAG", "LLMs", "System Design", "Performance Optimization", "Agile"],
    },
  ],

  patents: [
    {
      title:
        "Explainability Framework for Analyzing Mobile Subscriber Data Usage Reduction Due to Location-Based Network Coverage Variations",
      status: "Under Review",
      number: "US — Application filed",
    },
  ],

  blogs: [
    {
      title: "Kubernetes Beyond the Basics: Production Lessons from Running Real Systems",
      date: "June 25, 2025",
      tags: ["Kubernetes", "DevOps", "Distributed Systems"],
      summary:
        "HPA can't fix bad application logic, probes must reflect real health, and observability turns chaos into predictable debugging.",
    },
    {
      title: "Building ML Models for Production: Beyond Jupyter Notebooks",
      date: "October 28, 2025",
      tags: ["Machine Learning", "MLOps", "Backend"],
      summary:
        "Training is easy. Serving reliably under latency budgets, drift, and schema changes is where engineering begins.",
    },
    {
      title: "Designing Distributed Systems at Scale",
      date: "February 10, 2026",
      tags: ["Distributed Systems", "Scalability"],
      summary:
        "Backpressure, idempotent consumers, dead-letter queues, and accepting eventual consistency where it matters.",
    },
    {
      title: "Event-Driven Architecture with Message Brokers",
      date: "February 18, 2026",
      tags: ["Kafka", "Microservices", "Architecture"],
      summary:
        "Decouple services, tolerate failures gracefully, and scale independently with disciplined event contracts.",
    },
  ],
};
