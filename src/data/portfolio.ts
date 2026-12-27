// All portfolio content lives here. Edit this file to update the site.
import mock05 from "../assets/images/mock05.png";
import mock06 from "../assets/images/mock06.png";
import mock07 from "../assets/images/mock07.png";
import mock08 from "../assets/images/mock08.png";
import mock09 from "../assets/images/mock09.png";
import mock10 from "../assets/images/mock10.png";
import mock11 from "../assets/images/mock11.jpeg";
import mock12 from "../assets/images/mock12.jpeg";
import mock13 from "../assets/images/mock13.jpeg";
import mock14 from "../assets/images/mock14.jpeg";
import mock15 from "../assets/images/mock15.png";
import zariyaShot from "../assets/images/zariya.jpg";
import athenaHacks from "../assets/images/athenahacks-2026.jpg";
import laTechWeek from "../assets/images/la-tech-week-2026.jpg";
import portraitAlt from "../assets/images/1.jpg";
import logoPresaige from "../assets/images/logos/presaige.png";
import logoImogul from "../assets/images/logos/imogul.png";
import logoUsc from "../assets/images/logos/usc-viterbi.png";
import logoHighRadius from "../assets/images/logos/highradius.png";

export const links = {
  email: "anikaver@usc.edu",
  github: "https://github.com/anika0102",
  linkedin: "https://www.linkedin.com/in/anika-verma/",
  calendly: "https://calendly.com/anikaver-usc/let-s-connect",
  instagram: "https://www.instagram.com/an.ika_._",
  x: "https://x.com/12anikaverma00?s=11",
  source: "https://github.com/anika0102/Anika",
};

// Visitor stats (private dashboard, nothing shown on the site).
// Put your GoatCounter code here, e.g. "anika0102" for anika0102.goatcounter.com. Empty = off.
export const analytics = {
  goatcounter: "anika0102",
};

export const navItems: [string, string][] = [
  ["How I work", "how-i-work"],
  ["Achievements", "beyond"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

export const roles = [
  "Software Engineer",
  "Machine Learning Engineer",
  "AI Engineer",
  "Data Engineer",
];

/* ------------------------------------------------------------------ */
/* Intro                                                               */
/* ------------------------------------------------------------------ */

export const intro = {
  tagline: "An engineer by profession, a problem solver by instinct, and a curious builder at heart.",
  lede:
    "Hi, I’m **Anika Verma**, a Computer Science graduate from the **University of Southern California (Class of 2026)**. I work at the intersection of software engineering, data, and AI, turning complex problems into intelligent systems that deliver measurable impact.",
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Track = "swe" | "ml" | "data";

export const tracks: { key: "all" | Track; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "swe", label: "Software" },
  { key: "ml", label: "ML / AI" },
  { key: "data", label: "Data" },
];

export type Experience = {
  company: string;
  logo: string; // company logo (square image)
  role: string; // job title only
  team: string; // short focus area, shown as "Company · Team"
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, omit for current roles
  location: string;
  summary: string;
  highlights: { value: string; label: string }[];
  bullets: { text: string; tracks: Track[] }[]; // **bold** marks key terms
};

export const experience: Experience[] = [
  {
    company: "Presaige",
    logo: logoPresaige,
    role: "Software Engineer",
    team: "ML & Data Engineering",
    start: "2026-11",
    location: "Los Angeles, CA",
    summary: "Predictive models, multimodal ML pipelines and secure AI delivery.",
    highlights: [
      { value: "4×", label: "R² improved · 0.13 → 0.53" },
      { value: "315K", label: "records modeled" },
    ],
    bullets: [
      {
        text: "Improved **social-media engagement prediction** 4× (**R² 0.13 → 0.53**) with correlation analysis and **regression modeling** on **315K records**.",
        tracks: ["ml", "data"],
      },
      {
        text: "Built **AWS SageMaker** and **PySpark** pipelines to preprocess and train on **multimodal datasets** at scale, backed by **S3**, **DynamoDB** and **AWS SAM**.",
        tracks: ["ml", "data", "swe"],
      },
      {
        text: "Optimized a **computer vision** pipeline for video by migrating model inference to **ONNX Runtime**, enabling faster, more portable deployment without retraining the ML model.",
        tracks: ["ml", "swe"],
      },
      {
        text: "Shipped a **CI/CD pipeline** in production with **GitHub Actions**, **AWS SAM** and **Amazon Bedrock**.",
        tracks: ["swe", "ml"],
      },
      {
        text: "Architecting **GPU-fingerprinted, air-gapped** deployments for on-prem AI.",
        tracks: ["swe"],
      },
    ],
  },
  {
    company: "iMogul AI",
    logo: logoImogul,
    role: "Software Engineer",
    team: "Machine Learning",
    start: "2026-03",
    end: "2026-05",
    location: "Remote",
    summary: "RAG-powered semantic search for screenplays.",
    highlights: [
      { value: "42→68%", label: "Precision@3" },
      { value: "1,000+", label: "screenplays indexed" },
    ],
    bullets: [
      {
        text: "Shipped the **Narrative Resonance Engine**, a **RAG** screenplay search app with **hybrid retrieval** over keyword and **semantic + emotional embeddings**.",
        tracks: ["ml", "swe"],
      },
      {
        text: "Raised **Precision@3 from 42% to 68%** across **1,000+ screenplays**.",
        tracks: ["ml"],
      },
      {
        text: "Added **FAISS** Top-K retrieval and an **offline evaluation pipeline** to compare ranking strategies.",
        tracks: ["ml", "data"],
      },
    ],
  },
  {
    company: "eBay × USC",
    logo: logoUsc,
    role: "Research Assistant",
    team: "Graph Databases",
    start: "2025-05",
    end: "2025-08",
    location: "Los Angeles, CA",
    summary: "Distributed graph database performance at social-network scale.",
    highlights: [
      { value: "+35%", label: "query throughput" },
      { value: "−15 ms", label: "average latency" },
    ],
    bullets: [
      {
        text: "Deployed a **distributed graph database** on CloudLab: **JanusGraph** over **FoundationDB** and **BerkeleyDB** in 2- and 3-tier topologies.",
        tracks: ["swe", "data"],
      },
      {
        text: "Raised **query throughput 35%** and cut **latency 15 ms** by optimizing **Gremlin traversals** over **2M+ edges**.",
        tracks: ["swe", "data"],
      },
      {
        text: "Automated cluster **provisioning, configuration and SSH** setup.",
        tracks: ["swe"],
      },
    ],
  },
  {
    company: "HighRadius",
    logo: logoHighRadius,
    role: "Forward Deployed Engineer",
    team: "Order-to-Cash FinTech · Customer Engagement",
    start: "2022-12",
    end: "2024-06",
    location: "Hyderabad, India",
    summary: "Customer-facing engineer deploying and tuning order-to-cash fintech systems for global enterprise clients.",
    highlights: [
      { value: "12×", label: "faster · 3 min → 15 s" },
      { value: "10+", label: "global client engagements" },
      { value: "50+", label: "modules shipped" },
    ],
    bullets: [
      {
        text: "Reduced payment processing time **3 min → 15 s** through **SQL** and payment workflow optimization (**Spot Award**).",
        tracks: ["swe", "data"],
      },
      {
        text: "Raised application **throughput 42%** with **multi-threaded** order-to-cash processing.",
        tracks: ["swe"],
      },
      {
        text: "Reduced query **latency 30%** with an **AWS** (EC2, RDS, S3) pipeline and collaborated with **10+ global clients**.",
        tracks: ["data", "swe"],
      },
      {
        text: "Shipped **50+ modules** via **CI/CD**; **Python/MySQL** rules automated invoicing, reducing manual work **95%**.",
        tracks: ["swe"],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Training lab (hero-adjacent interactive): problems → trained → shipped */
/* ------------------------------------------------------------------ */

export type Run = {
  id: string;
  label: string; // plain-English input label
  source: string; // where this work happened
  question: string; // the problem, in words anyone understands
  verb: "Training" | "Optimizing" | "Building";
  curve: [string, string]; // [falling line, rising line]
  pipeline: string[]; // 4 real stages, lit up as the run progresses
  shipped: {
    title: string;
    outcome: string;
    metrics: { value: string; label: string }[];
    link: { label: string; href: string };
  };
};

export const runs: Run[] = [
  {
    id: "engagement",
    label: "Viral-post prediction",
    source: "Presaige · work",
    question: "Can we predict which social posts will take off?",
    verb: "Training",
    curve: ["error", "R²"],
    pipeline: ["315K-record dataset", "Correlation analysis", "Regression modeling", "Evaluate with R²"],
    shipped: {
      title: "Engagement prediction model",
      outcome: "Improved engagement prediction for social media: the model explains 4× more of what drives a post's engagement.",
      metrics: [
        { value: "0.13 → 0.53", label: "R²" },
        { value: "315K", label: "records" },
      ],
      link: { label: "See the role", href: "#experience" },
    },
  },
  {
    id: "nre",
    label: "Screenplay search",
    source: "iMogul AI · work",
    question: "Can you search 1,000+ screenplays by how a scene feels?",
    verb: "Training",
    curve: ["error", "precision"],
    pipeline: ["Chunk 1,000+ screenplays", "Semantic + emotional embeddings", "FAISS Top-K retrieval", "Hybrid re-ranking"],
    shipped: {
      title: "Narrative Resonance Engine",
      outcome: "Finds scenes by theme and emotion, not just keywords. The right scene lands in the top 3 far more often.",
      metrics: [
        { value: "42 → 68%", label: "Precision@3" },
        { value: "1,000+", label: "screenplays" },
      ],
      link: { label: "See the role", href: "#experience" },
    },
  },
  {
    id: "x-gastroai",
    label: "Cancer detection",
    source: "X-GastroAI · project",
    question: "Can AI spot stomach cancer in tissue slides and show doctors why?",
    verb: "Training",
    curve: ["loss", "F1"],
    pipeline: ["Histopathology preprocessing", "ResNet-50, progressive unfreezing", "Precision–recall error analysis", "Grad-CAM explanations"],
    shipped: {
      title: "Explainable cancer detector",
      outcome: "Flags cancer in slides and highlights the exact tissue it looked at, so clinicians can check its reasoning.",
      metrics: [
        { value: "97.6%", label: "F1-score" },
        { value: "−34%", label: "missed cases" },
      ],
      link: { label: "View on GitHub", href: "https://github.com/anika0102/X-GastroAI" },
    },
  },
  {
    id: "echoes",
    label: "Speech therapy",
    source: "Echoes · hackathon win",
    question: "Can a webcam help patients practice speech therapy at home?",
    verb: "Training",
    curve: ["loss", "accuracy"],
    pipeline: ["MediaPipe lip detection", "HuBERT fine-tuned, 20 words", "DeepFace emotion tracking", "Flask API + clinician reports"],
    shipped: {
      title: "AI lip-reading therapy assistant",
      outcome: "Reads lips from a webcam to score therapy words for autistic and post-stroke patients, then emails clinicians a report.",
      metrics: [
        { value: "<300ms", label: "per prediction" },
        { value: "90%", label: "emotion acc." },
      ],
      link: { label: "See it on Devpost", href: "https://devpost.com/software/echoes-6vy41q" },
    },
  },
  {
    id: "zariya",
    label: "Voice AI coach",
    source: "Zariya · hackathon win",
    question: "Can you talk to an AI coach as naturally as a person?",
    verb: "Building",
    curve: ["latency", "quality"],
    pipeline: ["Speech-to-text (ASR)", "Google Gemini reasoning", "ElevenLabs voice (TTS)", "Async orchestration"],
    shipped: {
      title: "Real-time voice AI coach",
      outcome: "Practise interviews or calm down hands-free. You speak, and it answers in a natural voice in under 1.5 seconds.",
      metrics: [
        { value: "<1.5s", label: "voice-to-voice" },
        { value: "2", label: "awards" },
      ],
      link: { label: "See it on Devpost", href: "https://devpost.com/software/zariya" },
    },
  },
  {
    id: "graphdb",
    label: "Graph database",
    source: "eBay × USC · research",
    question: "Can a 2M-edge social graph answer queries faster?",
    verb: "Optimizing",
    curve: ["latency", "throughput"],
    pipeline: ["JanusGraph on CloudLab", "FoundationDB / BerkeleyDB", "Gremlin traversal tuning", "BG benchmark"],
    shipped: {
      title: "Distributed graph database",
      outcome: "Social-graph queries run 35% faster on a multi-tier JanusGraph + FoundationDB cluster.",
      metrics: [
        { value: "+35%", label: "throughput" },
        { value: "−15 ms", label: "latency" },
      ],
      link: { label: "See the role", href: "#experience" },
    },
  },
  {
    id: "o2c",
    label: "Finance automation",
    source: "HighRadius · enterprise work",
    question: "Can a 3-minute finance workflow finish in seconds?",
    verb: "Optimizing",
    curve: ["runtime", "throughput"],
    pipeline: ["Profile the O2C workflow", "Optimize SQL & indexes", "Parallelize with threads", "Ship via CI/CD"],
    shipped: {
      title: "Order-to-cash automation",
      outcome: "A workflow that took 3 minutes now finishes in 15 seconds, and it earned a Spot Award.",
      metrics: [
        { value: "3m → 15s", label: "runtime" },
        { value: "+42%", label: "throughput" },
      ],
      link: { label: "See the role", href: "#experience" },
    },
  },
];

export const workflow = [
  { n: "01", title: "Frame the problem", text: "Turn a fuzzy question into a measurable target." },
  { n: "02", title: "Engineer the data", text: "Collect, clean and shape the signal." },
  { n: "03", title: "Train & evaluate", text: "Iterate against honest, held-out metrics." },
  { n: "04", title: "Ship it", text: "Deploy, measure and own it end to end." },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectCategory = "ml" | "systems" | "web";

export type ProjectItem = {
  title: string;
  kind: string;
  image: string;
  imageAlt: string;
  hook: string; // one plain-English line: what it does and for whom
  bullets: string[]; // how it was engineered
  metrics: { value: string; label: string }[];
  tags: string[];
  categories: ProjectCategory[];
  featured?: boolean;
  winner?: boolean; // shows a "Winner" tag on the image
  links: { label: string; href: string }[];
};

export const projects: ProjectItem[] = [
  {
    title: "X-GastroAI",
    kind: "Explainable AI · Medical imaging",
    image: mock10,
    imageAlt: "X-GastroAI gastric cancer histopathology classifier with Grad-CAM heatmaps",
    hook: "Detects gastric cancer in histopathology slides and shows clinicians the tissue regions behind every prediction.",
    bullets: [
      "Fine-tuned a ResNet-50 encoder with progressive unfreezing on top of a custom image-preprocessing pipeline.",
      "Cut false negatives by 34% through precision–recall benchmarking and error analysis; added Grad-CAM attribution and real-time Streamlit inference.",
    ],
    metrics: [
      { value: "97.6%", label: "F1-score" },
      { value: "−34%", label: "false negatives" },
    ],
    tags: ["PyTorch", "TensorFlow", "ResNet-50", "Transfer learning", "Grad-CAM", "Streamlit"],
    categories: ["ml"],
    featured: true,
    links: [{ label: "GitHub", href: "https://github.com/anika0102/X-GastroAI" }],
  },
  {
    title: "Echoes",
    kind: "HackSC 2025 · Best Overall",
    image: mock08,
    imageAlt: "Echoes AI lip-reading speech therapy assistant",
    hook: "A lip-reading speech-therapy assistant for autistic and post-stroke patients that scores every word and reports to clinicians.",
    bullets: [
      "Real-time visual speech recognition: MediaPipe lip detection → HuBERT fine-tuned on a custom 20-word set → cosine-similarity matching.",
      "Flask inference API with DeepFace emotion tracking, PDF session reports and an SMTP microservice; React + Tailwind UI with live feedback.",
    ],
    metrics: [
      { value: "<300ms", label: "inference" },
      { value: "90%", label: "emotion acc." },
    ],
    tags: ["Python", "Flask", "React", "MediaPipe", "HuBERT", "DeepFace", "Multimodal AI"],
    categories: ["ml", "web"],
    winner: true,
    links: [
      { label: "GitHub", href: "https://github.com/anika0102/HackSC-2025-Echoes" },
      { label: "Devpost", href: "https://devpost.com/software/echoes-6vy41q" },
    ],
  },
  {
    title: "Zariya",
    kind: "AthenaHacks 2026 · 2 awards",
    image: zariyaShot,
    imageAlt: "Zariya voice AI coach: Interview, Practise and Unpanic modes",
    hook: "A voice-first AI coach: rehearse with an AI interviewer, practise on camera with reports, or say “Unpanic me” for a calm, hands-free voice agent.",
    bullets: [
      "Engineered a real-time speech-to-speech pipeline (ASR → Google Gemini → ElevenLabs TTS) with asynchronous API orchestration.",
      "Kept end-to-end voice response latency under 1.5 s. Won Best Use of ElevenLabs (MLH) and Best UI/UX.",
    ],
    metrics: [
      { value: "<1.5s", label: "voice latency" },
      { value: "3", label: "coaching modes" },
      { value: "2", label: "awards" },
    ],
    tags: ["Voice AI", "ASR", "Google Gemini", "ElevenLabs", "TTS", "Async APIs"],
    categories: ["ml", "web"],
    featured: true,
    winner: true,
    links: [{ label: "Devpost", href: "https://devpost.com/software/zariya" }],
  },
  {
    title: "PostgreSQL B-Tree internals",
    kind: "Database internals · C",
    image: mock09,
    imageAlt: "Modified PostgreSQL 17.4 B-Tree index internals",
    hook: "Reworked PostgreSQL 17.4's B-Tree index in the core C source to speed up large analytical scans.",
    bullets: [
      "Optimized B-Tree traversal for analytical workloads, improving index-scan throughput and scalability.",
    ],
    metrics: [{ value: "−15%", label: "query latency" }],
    tags: ["C", "PostgreSQL 17.4", "B-Tree", "Query optimization", "Storage engines"],
    categories: ["systems"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/anika0102/Modified-PostgreSQL-17.4-B-Tree-index-internals-",
      },
    ],
  },
  {
    title: "SeeBeyond",
    kind: "Vision-language models",
    image: mock07,
    imageAlt: "SeeBeyond image captioning evaluator for visually impaired users",
    hook: "Measures how well AI describes photos for blind and low-vision users.",
    bullets: [
      "Fine-tuned BLIP-2 and LLaVA on VizWiz and scored captions with BLEU, ROUGE, METEOR and cosine similarity; React front end with OCR.",
    ],
    metrics: [
      { value: "39K+", label: "images" },
      { value: "4", label: "eval metrics" },
    ],
    tags: ["BLIP-2", "LLaVA", "VizWiz", "React", "OCR"],
    categories: ["ml", "web"],
    links: [
      { label: "Demo", href: "https://drive.google.com/file/d/14Ht4iWE_lF5SMBcDPjjLCBTUUi-v7-SR/view" },
    ],
  },
  {
    title: "Moodify Market",
    kind: "Full-stack · Web3",
    image: mock06,
    imageAlt: "Moodify Market mood-based music app",
    hook: "Curates music to match your mood in real time.",
    bullets: [
      "Next.js + Node.js app on the Spotify API with a MongoDB backend and on-chain features built with Metaplex.",
    ],
    metrics: [],
    tags: ["Next.js", "Node.js", "MongoDB", "Spotify API", "Metaplex"],
    categories: ["web"],
    links: [{ label: "Devpost", href: "https://devpost.com/software/moodify-market" }],
  },
  {
    title: "Anti-Infiltration System",
    kind: "Real-time computer vision",
    image: mock05,
    imageAlt: "Real-time YOLO border surveillance system",
    hook: "Real-time border surveillance that flags suspicious movement.",
    bullets: [
      "YOLO + OpenCV detection of people, animals and objects, with obstacle classification and live alerts.",
    ],
    metrics: [],
    tags: ["YOLO", "OpenCV", "Python", "Object detection"],
    categories: ["ml"],
    links: [{ label: "Devpost", href: "https://devpost.com/software/he-4" }],
  },
];

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */

export const marquee = [
  "PyTorch", "TensorFlow", "Hugging Face", "LLMs", "RAG", "FAISS", "LangGraph", "Amazon Bedrock",
  "OpenCV", "PostgreSQL", "FoundationDB", "Spark", "AWS", "Docker", "GitHub Actions", "React",
  "Next.js", "TypeScript", "Java", "Python", "SQL",
];

/* ------------------------------------------------------------------ */
/* Beyond the code                                                     */
/* ------------------------------------------------------------------ */

export type Extra = {
  title: string;
  subtitle: string;
  badge: string;
  highlight?: boolean;
  image: string;
  imageAlt: string;
  description: string;
  link?: { label: string; href: string };
};

export const extras: Extra[] = [
  {
    title: "AthenaHacks 2026 Winner: Zariya",
    subtitle: "Best Use of ElevenLabs · Best UI/UX",
    badge: "Winner · 2 awards",
    highlight: true,
    image: athenaHacks,
    imageAlt: "Anika Verma and teammate winning Best Use of ElevenLabs and Best UI/UX at AthenaHacks 2026",
    description:
      "Built a real-time voice AI coach for interviews and anxious moments. Won MLH's Best Use of ElevenLabs and Best UI/UX.",
    link: { label: "Devpost", href: "https://devpost.com/software/zariya" },
  },
  {
    title: "HackSC 2025 Winner: Echoes",
    subtitle: "AI speech therapy assistant",
    badge: "Best Overall",
    highlight: true,
    image: mock12,
    imageAlt: "Team Echoes winning Best Overall at HackSC 2025",
    description: "Built an AI lip-reading assistant for autistic and post-stroke patients with my team.",
    link: { label: "Devpost", href: "https://devpost.com/software/echoes-6vy41q" },
  },
  {
    title: "LA Tech Week 2026",
    subtitle: "Tech Talent After Hours",
    badge: "Conference",
    image: laTechWeek,
    imageAlt: "Tech Talent After Hours at LA Tech Week 2026, hosted by reku with CodeSignal",
    description:
      "Joined Tech Talent After Hours, hosted by reku in partnership with CodeSignal, connecting with engineers, founders and talent leaders across LA tech.",
  },
  {
    title: "POST/CON 25",
    subtitle: "API & AI conference",
    badge: "Conference",
    image: mock14,
    imageAlt: "Anika Verma at Postman POST/CON 25 in Los Angeles",
    description: "Postman's annual conference in LA: API management, AI integration and developer tooling.",
  },
  {
    title: "RealityShift: MindEscape",
    subtitle: "AR escape room · prototype",
    badge: "Prototype",
    image: mock15,
    imageAlt: "MindEscape AR exposure therapy prototype",
    description:
      "AR/VR exposure-therapy prototype for OCD using Unity + BiLSTM models, with HR/HRV wearables adjusting difficulty and LLM-based personalized feedback.",
    link: {
      label: "Pitch deck",
      href: "https://docs.google.com/presentation/d/1HF3JgyI7TmFsgyI6sJh7hr-Fl0H8yViw/edit?usp=sharing&ouid=110506058747555513153&rtpof=true&sd=true",
    },
  },
  {
    title: "Viterbi Best Mentor",
    subtitle: "Student success & guidance",
    badge: "Award",
    image: mock11,
    imageAlt: "USC Viterbi Best Mentor award",
    description: "Mentored peers in ML and guided their internship and job searches.",
  },
  {
    title: "Jashn Bollyfusion",
    subtitle: "E-Board · Finance & choreo",
    badge: "Lead",
    image: mock13,
    imageAlt: "Jashn Bollyfusion dance team at USC",
    description: "Ran finances and event logistics for a 30+ member team; choreographed for USC showcases.",
  },
];

// Photos orbiting in the "Beyond" ring
export type LensPhoto = { src: string; alt: string; title: string; caption: string; href?: string };

export const lensPhotos: LensPhoto[] = [
  ...extras.map((x) => ({ src: x.image, alt: x.imageAlt, title: x.title, caption: x.description, href: x.link?.href })),
  { src: portraitAlt, alt: "Anika Verma", title: "Hi, I'm Anika", caption: "Engineer, builder, and always up for the next hackathon." },
];
