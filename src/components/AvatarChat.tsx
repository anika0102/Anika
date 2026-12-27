import React, { useCallback, useEffect, useRef, useState } from "react";
import { experience, extras, links, marquee, projects } from "../data/portfolio";
import { track } from "../analytics";
import "../assets/styles/AvatarChat.scss";

/*
 * Nova: Anika's AI agent, bottom right.
 * Runs entirely in the browser: keyword matching over the portfolio data (no external API),
 * plus the browser's built-in speech synthesis for Nova's voice.
 */

type Link = { label: string; href: string };
type Reply = { text: string; links?: Link[] };
type Msg = Reply & { from: "bot" | "me" };
type Intent = { keys: string[]; reply: () => Reply };

export const NOVA_OPEN = "nova:open";
const GREETING =
  "Hi there, I am Nova, Anika's AI agent! Ask me anything about Anika. If there's something I don't know, I will let Anika know to connect with you directly.";

/* ---------------- animated avatar ---------------- */

export function NovaFace({ speaking = false }: { speaking?: boolean }) {
  return (
    <span className={`nova-face${speaking ? " speaking" : ""}`} aria-hidden="true">
      <span className="nf-orb" />
      <span className="nf-eyes">
        <i />
        <i />
      </span>
      <span className="nf-mouth" />
    </span>
  );
}

/* ---------------- voice ---------------- */

// calm, professional male voices, best first (Edge, Chrome, macOS/iOS, Windows)
const VOICES = [
  "Andrew Online",
  "Guy Online",
  "Brian Online",
  "Christopher Online",
  "Eric Online",
  "Ryan Online",
  "Google UK English Male",
  "Daniel",
  "Aaron",
  "Arthur",
  "Alex",
  "Microsoft Mark",
  "Microsoft David",
  "Rishi",
];

const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;

function pickVoice(): SpeechSynthesisVoice | undefined {
  const all = synth?.getVoices() ?? [];
  const en = all.filter((v) => v.lang.toLowerCase().startsWith("en"));
  for (const name of VOICES) {
    const v = en.find((x) => x.name.includes(name));
    if (v) return v;
  }
  return en.find((v) => /\bmale\b/i.test(v.name)) ?? en[0];
}

// make symbols read naturally
const speakable = (s: string) =>
  s
    .replace(/R²/g, "R squared")
    .replace(/(\d)×/g, "$1 times")
    .replace(/×/g, " and ")
    .replace(/→/g, " to ")
    .replace(/(\d{4}) – /g, "$1 to ")
    .replace(/−(\d)/g, "minus $1")
    .replace(/[·•]/g, ",")
    .replace(/[\u{1F300}-\u{1FAFF}✨✦]/gu, "");

/* ---------------- answers ---------------- */

const plain = (s: string) => s.replace(/\*\*/g, "");
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1).toLocaleString("en-US", { month: "short", year: "numeric" });
};
const dates = (start: string, end?: string) => `${month(start)} – ${end ? month(end) : "Present"}`;

const contactLinks: Link[] = [
  { label: "Email Anika", href: `mailto:${links.email}` },
  { label: "Book a 1:1", href: links.calendly },
  { label: "LinkedIn", href: links.linkedin },
];

const companyKeys: Record<string, string[]> = {
  Presaige: ["presaige", "current", "currently", "now", "sagemaker", "pyspark"],
  "iMogul AI": ["imogul", "rag", "screenplay", "screenplays", "faiss", "retrieval"],
  "eBay × USC": ["ebay", "graph", "janusgraph", "foundationdb", "research"],
  HighRadius: ["highradius", "fintech", "finance", "forward deployed", "fde", "client", "clients", "customer"],
};

const projectKeys: Record<string, string[]> = {
  "X-GastroAI": ["gastro", "x-gastro", "cancer", "medical", "grad-cam"],
  Echoes: ["hacksc", "lip", "speech"],
  Zariya: ["athenahacks", "voice", "elevenlabs"],
  "PostgreSQL B-Tree internals": ["postgres", "b-tree", "btree", "database"],
  SeeBeyond: ["caption", "captioning", "blind", "blip"],
  "Moodify Market": ["music", "spotify", "web3"],
  "Anti-Infiltration System": ["yolo", "surveillance", "border"],
};

const intents: Intent[] = [
  // one intent per role
  ...experience.map((x) => ({
    keys: companyKeys[x.company] ?? [x.company.toLowerCase()],
    reply: () => {
      const [b1, b2] = x.bullets.map((b) => plain(b.text));
      const when = x.end ? `was a ${x.role}` : `is currently a ${x.role}`;
      return {
        text: `Anika ${when} at ${x.company}, working on ${x.team.replace(/ · /g, " and ")} (${dates(x.start, x.end)}). There she ${lowerFirst(b1)}${
          b2 ? ` She also ${lowerFirst(b2)}` : ""
        }`,
        links: [{ label: "See experience", href: "#experience" }],
      };
    },
  })),
  // one intent per project
  ...projects.map((p) => ({
    keys: [p.title.toLowerCase().split(/[\s:]+/)[0], ...(projectKeys[p.title] ?? [])],
    reply: () => ({
      text: `${p.title} is one of Anika's projects (${p.kind}). ${p.hook}${
        p.metrics.length ? ` Results: ${p.metrics.map((m) => `${m.value} ${m.label}`).join(", ")}.` : ""
      }`,
      links: [...p.links.slice(0, 1), { label: "All projects", href: "#projects" }],
    }),
  })),
  {
    keys: ["experience", "worked", "work", "companies", "company", "career", "jobs", "internship", "roles"],
    reply: () => ({
      text: `Here's where Anika has worked: ${experience
        .map((x) => `${x.role} at ${x.company} (${dates(x.start, x.end)})`)
        .join("; ")}.`,
      links: [{ label: "See experience", href: "#experience" }],
    }),
  },
  {
    keys: ["project", "projects", "built", "build", "made", "portfolio", "github"],
    reply: () => ({
      text: `A few things Anika has built: ${projects
        .slice(0, 5)
        .map((p) => `${p.title} (${p.kind.split(" · ")[0]})`)
        .join(", ")}. Ask me about any of them by name!`,
      links: [
        { label: "See projects", href: "#projects" },
        { label: "GitHub", href: links.github },
      ],
    }),
  },
  {
    keys: ["ml", "ai", "machine learning", "deep learning", "llm", "llms", "model", "models", "vision", "nlp"],
    reply: () => ({
      text: "ML is Anika's core. She improved social-media engagement prediction 4× (R² 0.13 → 0.53) at Presaige, built RAG search over 1,000+ screenplays at iMogul AI, and reached a 97.6% F1-score on gastric cancer detection with X-GastroAI. She likes owning the whole loop, from data to a deployed model.",
      links: [{ label: "Watch a model train", href: "#how-i-work" }],
    }),
  },
  {
    keys: ["skill", "skills", "stack", "tech", "tools", "language", "languages", "framework", "python", "know"],
    reply: () => ({ text: `Anika's toolbox includes ${marquee.join(", ")}.` }),
  },
  {
    keys: ["education", "degree", "study", "studied", "school", "university", "usc", "college", "masters", "srm", "gpa", "grad", "graduate"],
    reply: () => ({
      text: "Anika is a recent graduate: she earned her MS in Computer Science from the University of Southern California (Class of 2026), after a B.Tech from SRM (2018–2022).",
    }),
  },
  {
    keys: ["hackathon", "hackathons", "award", "awards", "win", "won", "winner", "prize", "achievement", "achievements"],
    reply: () => ({
      text: `Anika is a 2× hackathon winner: ${extras
        .filter((x) => x.highlight)
        .map((x) => `${x.title} (${x.badge})`)
        .join(" and ")}. She also earned a Spot Award at HighRadius and USC Viterbi's Best Mentor award.`,
      links: [{ label: "See achievements", href: "#beyond" }],
    }),
  },
  {
    keys: ["contact", "email", "mail", "reach", "connect", "call", "meet", "talk", "linkedin", "chat"],
    reply: () => ({
      text: `You can reach Anika at ${links.email}, or grab a slot on her calendar. She'd love to hear from you.`,
      links: contactLinks,
    }),
  },
  {
    keys: ["hire", "hiring", "available", "availability", "open to", "looking", "opportunity", "opportunities", "full-time", "full time", "position"],
    reply: () => ({
      text: "Yes! As a recent grad, Anika is open to full-time Software Engineer, Machine Learning Engineer, AI Engineer and Data Engineer roles in the United States.",
      links: contactLinks,
    }),
  },
  {
    keys: ["where", "location", "based", "live", "city", "relocate", "relocation", "remote"],
    reply: () => ({ text: "Anika is based in the United States and open to roles across the US." }),
  },
  {
    keys: ["hobby", "hobbies", "fun", "free time", "outside", "dance", "photo", "photos", "travel", "interests", "beyond"],
    reply: () => ({
      text: "Outside of code, Anika dances with Jashn Bollyfusion (E-Board, finance & choreo), mentors fellow students, goes to tech conferences like LA Tech Week and POST/CON, and explores the world through different lenses.",
      links: [{ label: "See photos", href: "#lenses" }],
    }),
  },
  // broad intents last, so specific topics win ties
  {
    keys: ["hi", "hello", "hey", "yo", "hiya", "namaste"],
    reply: () => ({ text: "Hi there! 👋 I'm Nova, Anika's AI agent. You can ask me about her work, projects, achievements, or how to reach her." }),
  },
  {
    keys: ["who", "about", "introduce", "background", "summary", "anika"],
    reply: () => ({
      text: "Anika Verma is a recent Computer Science graduate from the University of Southern California (Class of 2026). She works at the intersection of software engineering, data, and AI, turning complex problems into intelligent systems that deliver measurable impact.",
    }),
  },
  {
    keys: ["nova", "bot", "real", "human", "you", "yourself"],
    reply: () => ({
      text: "I'm Nova, Anika's AI agent. I answer from what's on this site, and anything I can't answer goes straight to Anika.",
    }),
  },
  {
    keys: ["thanks", "thank", "bye", "cool", "great", "awesome", "nice"],
    reply: () => ({ text: "Anytime! Enjoy the rest of the site. ✨" }),
  },
];

function answer(q: string): Reply {
  const text = ` ${q.toLowerCase().replace(/[^a-z0-9×\s-]/g, " ")} `;
  const words = text.split(/\s+/).filter(Boolean);
  let best: Intent | null = null;
  let bestScore = 0;
  intents.forEach((intent, i) => {
    const score = intent.keys.reduce((s, k) => {
      const hit = k.includes(" ") ? text.includes(` ${k} `) : k.length <= 3 ? words.includes(k) : words.some((w) => w.startsWith(k));
      return s + (hit ? 1 : 0);
    }, 0);
    // roles and projects come first, so they win ties against broad topics
    const weighted = score ? score + (i < experience.length + projects.length ? 0.5 : 0) : 0;
    if (weighted > bestScore) {
      best = intent;
      bestScore = weighted;
    }
  });
  if (best) return (best as Intent).reply();
  // unknown: hand the question to Anika as a ready-to-send email
  return {
    text: "Good question! I don't know that one yet, so let's ask Anika. Tap below to send it to her, and she'll connect with you directly.",
    links: [
      {
        label: "Send to Anika",
        href: `mailto:${links.email}?subject=${encodeURIComponent("Question via Nova")}&body=${encodeURIComponent(`Hi Anika,\n\nI asked Nova: "${q}"\n\n`)}`,
      },
      { label: "Book a 1:1", href: links.calendly },
    ],
  };
}

const suggestions = ["Top projects", "Achievements", "Tech stack", "How can I reach her?"];

/* ---------------- widget ---------------- */

function AvatarChat() {
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const [typing, setTyping] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const say = useCallback((text: string) => {
    if (!synth || mutedRef.current) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(speakable(text));
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = v?.lang ?? "en-US";
    u.rate = 0.94; // unhurried
    u.pitch = 0.92; // warm, slightly low
    u.onstart = () => setSpeaking(true);
    u.onend = u.onerror = () => setSpeaking(false);
    synth.speak(u);
  }, []);

  const openNova = useCallback(() => {
    setOpen(true);
    say(GREETING);
    track("nova-open");
  }, [say]);

  const close = useCallback(() => {
    setOpen(false);
    synth?.cancel();
    setSpeaking(false);
  }, []);

  // voices load asynchronously in some browsers; warm the list up
  useEffect(() => {
    synth?.getVoices();
    return () => synth?.cancel();
  }, []);

  // the navigation's "Talk to my agent Nova" button
  useEffect(() => {
    window.addEventListener(NOVA_OPEN, openNova);
    return () => window.removeEventListener(NOVA_OPEN, openNova);
  }, [openNova]);

  // a one-time "hi" bubble a few seconds after load
  useEffect(() => {
    const show = setTimeout(() => setPeek(true), 3500);
    const hide = setTimeout(() => setPeek(false), 11000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setPeek(false);
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question || typing) return;
    synth?.cancel();
    setMsgs((m) => [...m, { from: "me", text: question }]);
    track("nova-question");
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = answer(question);
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", ...reply }]);
      say(reply.text);
    }, 550 + Math.random() * 400);
  };

  const toggleMute = () => {
    if (!muted) {
      synth?.cancel();
      setSpeaking(false);
    }
    setMuted((m) => !m);
  };

  return (
    <div className={`avatar-chat${open ? " is-open" : ""}`}>
      {open && (
        <div className="ac-panel" role="dialog" aria-label="Chat with Nova, Anika's AI agent">
          <div className="ac-head">
            <NovaFace speaking={speaking} />
            <strong>
              Nova <i className="status-dot" />
            </strong>
            {synth && (
              <button
                type="button"
                className="ac-icon"
                onClick={toggleMute}
                aria-pressed={muted}
                aria-label={muted ? "Turn Nova's voice on" : "Mute Nova's voice"}
                title={muted ? "Voice off" : "Voice on"}
              >
                {muted ? "🔇" : "🔊"}
              </button>
            )}
            <button type="button" className="ac-icon ac-close" onClick={close} aria-label="Close chat">
              ×
            </button>
          </div>

          <div className="ac-log" ref={logRef} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`ac-msg ${m.from}`}>
                <p>{m.text}</p>
                {m.links && (
                  <div className="ac-links">
                    {m.links.map((l) => {
                      const internal = l.href.startsWith("#");
                      return (
                        <a
                          key={l.label}
                          href={l.href}
                          target={internal || l.href.startsWith("mailto") ? undefined : "_blank"}
                          rel="noreferrer"
                          onClick={() => internal && window.innerWidth < 640 && close()}
                        >
                          {l.label} {internal ? "↓" : "↗"}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="ac-msg bot ac-typing" aria-label="Nova is typing">
                <span />
                <span />
                <span />
              </div>
            )}
            {msgs.length === 1 && (
              <div className="ac-suggest">
                {suggestions.map((s) => (
                  <button type="button" key={s} onClick={() => ask(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="ac-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Nova about Anika…"
              aria-label="Your question"
              maxLength={200}
            />
            <button type="submit" aria-label="Send" disabled={!input.trim()}>
              ↑
            </button>
          </form>
        </div>
      )}

      {peek && !open && (
        <button type="button" className="ac-peek" onClick={openNova}>
          Hi, I'm Nova 👋 Ask me about Anika
        </button>
      )}

      <button
        type="button"
        className="ac-avatar"
        onClick={() => (open ? close() : openNova())}
        aria-expanded={open}
        aria-label={open ? "Close chat with Nova" : "Talk to Nova, Anika's AI agent"}
      >
        <span className="ac-ring iri" aria-hidden="true" />
        <NovaFace speaking={speaking} />
        <span className="ac-wave" aria-hidden="true">
          👋
        </span>
        <span className="ac-dot" aria-hidden="true" />
      </button>
    </div>
  );
}

export default AvatarChat;
