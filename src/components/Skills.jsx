
import {
  Code2,
  Server,
  Database,
  Cpu,
  Wrench,
  Globe,
  BrainCircuit,
  TestTube2,
  Bot,
  Network,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Globe,
    status: "Practical Experience",
    skills: [
      "React",
      "JavaScript",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Recharts",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    status: "Practical Experience",
    skills: [
      "Python",
      "FastAPI",
      "Node.js",
      "REST APIs",
      "MQTT Communication",
    ],
  },
  {
    title: "Programming Languages",
    icon: Code2,
    status: "Practical Experience",
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "MicroPython",
    ],
  },
  {
    title: "AI & Computer Vision",
    icon: BrainCircuit,
    status: "Project Experience",
    skills: [
      "OpenCV",
      "MediaPipe",
      "Hand Tracking",
      "Gesture Recognition",
      "NumPy",
      "Computer Vision",
    ],
  },
  {
    title: "IoT & Embedded Systems",
    icon: Cpu,
    status: "Project Experience",
    skills: [
      "Raspberry Pi Pico W",
      "MicroPython",
      "MQTT",
      "Mosquitto",
      "Sensors",
      "IoT Data Collection",
    ],
  },
  {
    title: "Databases & Data Processing",
    icon: Database,
    status: "Practical Experience",
    skills: [
      "InfluxDB",
      "Pandas",
      "Time-Series Data",
      "Data Cleaning",
      "Data Analysis",
      "Data Visualization",
    ],
  },
  {
    title: "Testing & Development Tools",
    icon: TestTube2,
    status: "Practical Experience",
    skills: [
      "Pytest",
      "Unit Testing",
      "Git",
      "GitHub",
      "Linux",
      "Nginx",
      "Telegraf",
    ],
  },

  // AI Masterclass learning roadmap
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    status: "Currently Learning",
    skills: [
      "Mathematics for AI",
      "Programming for AI",
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Neural Networks",
    ],
  },
  {
    title: "Natural Language Processing",
    icon: Network,
    status: "Course Learning",
    skills: [
      "Natural Language Processing",
      "TF-IDF",
      "Cosine Similarity",
      "Recommendation Engines",
    ],
  },
  {
    title: "Generative AI & LLMs",
    icon: Bot,
    status: "Course Learning",
    skills: [
      "Generative AI",
      "Transformers",
      "Large Language Models",
      "Prompt Engineering",
      "Context Engineering",
      "Loop Engineering",
    ],
  },
  {
    title: "Agentic AI Engineering",
    icon: Cpu,
    status: "Course Learning",
    skills: [
      "AI Workflows",
      "Retrieval-Augmented Generation (RAG)",
      "Model Context Protocol (MCP)",
      "Agent-to-Agent (A2A)",
      "AI Reasoning",
      "AI Memory",
    ],
  },
];

function SkillCard({ category, index }) {
  const Icon = category.icon;

  const isLearning =
    category.status === "Currently Learning" ||
    category.status === "Course Learning";

  return (
    <div
      className="group relative rounded-xl border border-white/10 bg-[#07110d] p-6 transition-all duration-300 hover:border-neon/40 hover:bg-[#0a1711]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-xl bg-neon/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        {/* Icon */}
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-neon/20 bg-neon/5 text-neon transition-all duration-300 group-hover:border-neon/50 group-hover:bg-neon/10">
          <Icon size={22} />
        </div>

        {/* Category title */}
        <h3 className="mb-3 text-lg font-semibold text-white">
          {category.title}
        </h3>

        {/* Learning status */}
        <div className="mb-4">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] ${
              isLearning
                ? "border-amber-400/20 bg-amber-400/5 text-amber-400"
                : "border-neon/20 bg-neon/5 text-neon"
            }`}
          >
            {isLearning && (
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
            )}
            {category.status}
          </span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-xs text-gray-400 transition-colors duration-300 group-hover:border-neon/20 group-hover:text-neon"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-background px-6 py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-neon/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-16">
          <div className="mb-4 flex items-center gap-3 font-mono text-sm text-neon">
            <span className="h-px w-8 bg-neon" />
            03 / TECHNICAL SKILLS
          </div>

          <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
            My technical <span className="text-neon">toolkit.</span>
          </h2>

          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            My technical experience, project-based skills, and
            continuously expanding knowledge in software engineering,
            artificial intelligence, computer vision, and IoT.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.title}
              category={category}
              index={index}
            />
          ))}
        </div>

        {/* Learning statement */}
        <div className="mt-12 rounded-xl border border-neon/20 bg-neon/5 p-6 md:p-8">
          <div className="flex items-start gap-4">
            <BrainCircuit
              size={28}
              className="mt-1 shrink-0 text-neon"
            />

            <div>
              <h3 className="text-xl font-semibold text-white">
                Always Learning. Always Building.
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-400">
                Currently expanding my knowledge in Artificial
                Intelligence, Machine Learning, Deep Learning,
                Generative AI, and Agentic AI Engineering through
                structured learning and practical experimentation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
