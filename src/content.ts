/* Single source of truth for every word on the site.
   Values marked TODO are placeholders — replace, nothing else needs to change. */

export const profile = {
  name: "Kuntala Shiva Sai Rahul",
  role: "AI & ML Engineer",
  // The one sentence the whole page hangs on. TODO: make it yours.
  headline: "I'm Rahul, an AI engineer building retrieval systems that know when they're wrong.",
  location: "Hyderabad, India",
  email: "rahulkuntala2006@gmail.com",
  resumeUrl: "/rahul_kuntala.pdf", // TODO: drop the PDF into public/
  portrait: "/portrait.jpg",
  availability: "Final year at Anurag University, graduating 2027. Open to placement.",
  // Short form for the hero pill; the sentence above is the one Contact uses.
  availabilityShort: "Open to placement, 2027",
  /* Segments rather than one string so the two phrases worth scanning can carry
     weight. A flat grey paragraph gets skipped; the reference bolds its subject too. */
  summary: [
    { text: "Final year AI & ML student building and deploying AI systems end to end. Built a " },
    { text: "production medical RAG pipeline", strong: true },
    { text: " and led a technical team in a research setting with " },
    { text: "IIIT Hyderabad", strong: true },
    { text: "." },
  ],
};

/* Four measured results, lifted to the hero so the numbers land before the first
   scroll. Every value here is already stated somewhere further down the page. */
export const highlights = [
  { value: "+40%", label: "retrieval relevance" },
  { value: "30s → 8s", label: "pipeline latency" },
  { value: "Top 6%", label: "LeetCode global" },
  { value: "10k+", label: "samples indexed" },
];

export const links = [
  { label: "GitHub", href: "https://github.com/kuntalashivasairahul" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shivasairahulkuntala/" },
  { label: "Hugging Face", href: "https://huggingface.co/rahulkuntala" },
  { label: "Kaggle", href: "https://www.kaggle.com/kuntalashivasairahul" },
  { label: "Email", href: `mailto:${profile.email}` },
];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    id: "harrisongpt",
    name: "HarrisonGPT",
    year: "2025",
    status: "",
    blurb:
      "Medical QA over Harrison's Principles of Internal Medicine, using hybrid retrieval " +
      "that fuses semantic and keyword search, then audits its own answers.",
    stack: ["FastAPI", "FAISS", "BM25", "Sentence Transformers", "Groq LLaMA", "Streamlit"],
    metrics: [
      { value: "+40%", label: "answer relevance over single-method retrieval" },
      { value: "30s → 8s", label: "response time after pipeline optimization" },
      { value: "4,200+", label: "textbook images served inline" },
    ],
    notes: [
      "Semantic search (FAISS) and keyword search (BM25) merged via Reciprocal Rank Fusion, then cross-encoder reranked.",
      "Self-verification layer audits generated answers against source passages and rewrites unsupported claims.",
      "Validated across a 500+ query test set.",
    ],
    demoUrl: "", // TODO: live site, once it ships
    repoUrl: "", // TODO
    /* The product's own landing page. A frame showing a real answer with its citations
       would argue the +40% claim harder, so swap this if you capture one. */
    image: "/harrisongpt.png",
    mediaCaption: "The HarrisonGPT landing page, listing the five retrieval stages",
  },
  {
    id: "multi-agent-qa",
    name: "Multi-Agent QA System",
    year: "2025",
    // Shown as a badge. Saying so beats letting an empty metrics list imply it stalled.
    status: "In progress",
    blurb:
      "Three agents: Retrieval, Reasoning, and a Judge. The Judge scores answer quality " +
      "and sends the query back for retrieval when confidence drops below threshold.",
    stack: ["LangGraph", "FastAPI", "Groq LLaMA", "Python"],
    // TODO: no measured results yet. Confidence threshold, retry rate,
    // accuracy vs the single-agent baseline — any one of these earns a row.
    metrics: [],
    notes: [
      "Agent communication and conditional branching orchestrated with LangGraph.",
      "Backend served via FastAPI.",
    ],
    demoUrl: "", // TODO
    repoUrl: "", // TODO
    /* Architecture, not a UI: this one has no frontend, and the conditional loop back
       from the Judge is the part worth seeing. Regenerate from the real graph with
       graph.get_graph().draw_mermaid_png() once the system runs end to end. */
    image: "/agent-graph.png",
    mediaCaption: "The agent graph, with a Judge retry in flight",
  },
];

export const experience = [
  {
    role: "Tech Lead Intern, Summer of AI 2025",
    org: "Viswam.AI / Swecha, with IIIT Hyderabad",
    location: "Hyderabad, India",
    period: "May 2025 - Jul 2025",
    points: [
      "Led an NLP pipeline for a domain-specific conversational AI system: preprocessing, embedding generation, and vector indexing across 10,000+ text samples.",
      "Managed 4 interns through task planning, code reviews, and model integration, catching integration bugs before each deployment cycle.",
      "Packaged and deployed on Hugging Face Spaces with Docker; retrieval accuracy up 30% over baseline across 200+ domain test queries.",
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "Java", "C++", "SQL"] },
  {
    group: "AI / ML",
    items: [
      "RAG",
      "NLP",
      "Transformers",
      "FAISS",
      "BM25",
      "Reciprocal Rank Fusion",
      "Cross-Encoder Reranking",
      "LangGraph",
      "Multi-Agent Systems",
    ],
  },
  {
    group: "Frameworks",
    items: ["PyTorch", "Hugging Face Transformers", "LangChain", "FastAPI", "Flask", "Streamlit"],
  },
  {
    group: "Web & Backend",
    items: ["Java Full Stack", "Node.js", "REST APIs", "PostgreSQL", "JavaScript"],
  },
  {
    group: "Tools",
    items: ["Git", "Linux", "Docker", "Hugging Face Spaces", "Render", "Vercel", "MySQL"],
  },
];

/* Codeforces (685, 21 solved) is deliberately left off the site — shown beside a
   top-6% LeetCode rating it invites the reader to average the two. Add rows back
   here if you want it, or once the rating climbs. */
export const competitive = {
  href: "https://leetcode.com/u/rahulkuntala/",
  rows: [
    { value: "1854", label: "LeetCode contest rating, top 6% globally" },
    { value: "166", label: "LeetCode problems solved" },
  ],
};

export const education = [
  {
    school: "Anurag University",
    detail: "B.Tech, Artificial Intelligence & Machine Learning · CGPA 8.22",
    period: "2023 - 2027",
  },
  { school: "Sri Chaitanya Jr College", detail: "Intermediate (Class 12) · 91%", period: "2021 - 2023" },
  { school: "Johnson Grammar School", detail: "ICSE (Class 10) · 86%", period: "2021" },
];

export const certifications = [
  { name: "SmartInterview Diamond, Certified Smart Coder", issuer: "Global rank 2159 / 56,579", date: "2025" },
  { name: "Google AI Essentials", issuer: "Google", date: "2025" },
  { name: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", date: "Apr 2026" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Apr 2026" },
  { name: "Data Analytics Essentials", issuer: "Cisco Networking Academy", date: "May 2026" },
];
