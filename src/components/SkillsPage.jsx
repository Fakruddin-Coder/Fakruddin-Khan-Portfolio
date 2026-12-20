import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Activity,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpDown,
  Atom,
  BarChart3,
  Bot,
  Box,
  BrainCircuit,
  Camera,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FolderGit2,
  GitBranch,
  GitFork,
  Globe,
  Hash,
  Laptop,
  Layers,
  LayoutGrid,
  LineChart,
  List,
  Network,
  Radio,
  Search,
  Server,
  Sliders,
  Sparkles,
  Table2,
  Terminal,
  TreePine,
  TrendingUp,
  Type,
  Wifi,
  Workflow,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { GithubIcon } from './SocialIcons'
import {
  ALL_SELECTED_WORK,
  LEARNING_TRACKS,
  PROFILE,
  PROTOTYPE_CONCEPTS,
  SKILL_CONNECTIONS,
  SKILLS_ECOSYSTEM,
} from '../data/portfolioData'
import MagneticButton from './MagneticButton'

const ICONS = {
  Code2,
  Globe,
  Server,
  Database,
  Terminal,
  BrainCircuit,
  BarChart3,
  Cloud,
  Cpu,
  Wrench,
}

/* Crisp custom React atom icon */
function ReactAtomIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  )
}

/* Exact per-technology icon + color badge matching the reference screenshots */
const SKILL_ICON_META = {
  // Programming Languages
  C: { type: 'text', label: 'C', bg: 'bg-sky-500/12 dark:bg-sky-500/20', text: 'text-sky-600 dark:text-sky-300' },
  'C++': { type: 'text', label: 'C++', bg: 'bg-indigo-500/12 dark:bg-indigo-500/20', text: 'text-indigo-600 dark:text-indigo-300' },
  Java: { type: 'text', label: 'Jv', bg: 'bg-orange-500/14 dark:bg-orange-500/22', text: 'text-orange-600 dark:text-orange-300' },
  Python: { type: 'text', label: 'Py', bg: 'bg-amber-500/14 dark:bg-amber-500/22', text: 'text-amber-600 dark:text-amber-300' },
  JavaScript: { type: 'text', label: 'JS', bg: 'bg-yellow-500/16 dark:bg-yellow-500/24', text: 'text-yellow-700 dark:text-yellow-300' },
  TypeScript: { type: 'text', label: 'TS', bg: 'bg-blue-500/14 dark:bg-blue-500/22', text: 'text-blue-600 dark:text-blue-300' },
  SQL: { type: 'icon', Icon: Database, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-600 dark:text-emerald-300' },

  // Frontend Development
  HTML5: { type: 'text', label: 'H5', bg: 'bg-orange-500/14 dark:bg-orange-500/22', text: 'text-orange-600 dark:text-orange-300' },
  CSS3: { type: 'text', label: 'C3', bg: 'bg-blue-500/14 dark:bg-blue-500/22', text: 'text-blue-600 dark:text-blue-300' },
  'React.js': { type: 'icon', Icon: ReactAtomIcon, bg: 'bg-cyan-500/14 dark:bg-cyan-500/22', text: 'text-cyan-600 dark:text-cyan-300' },
  'Next.js': { type: 'text', label: 'Next', bg: 'bg-slate-600/12 dark:bg-slate-500/24', text: 'text-slate-800 dark:text-slate-100' },
  'Tailwind CSS': { type: 'icon', Icon: Globe, bg: 'bg-teal-500/14 dark:bg-teal-500/22', text: 'text-teal-600 dark:text-teal-300' },
  'Leaflet.js': { type: 'icon', Icon: Globe, bg: 'bg-lime-500/16 dark:bg-lime-500/24', text: 'text-lime-700 dark:text-lime-300' },

  // Backend Development
  'Node.js': { type: 'icon', Icon: Server, bg: 'bg-green-500/14 dark:bg-green-500/22', text: 'text-green-600 dark:text-green-300' },
  'Express.js': { type: 'icon', Icon: Server, bg: 'bg-slate-500/14 dark:bg-slate-500/24', text: 'text-slate-700 dark:text-slate-200' },
  'Python Flask': { type: 'icon', Icon: Server, bg: 'bg-teal-500/14 dark:bg-teal-500/22', text: 'text-teal-600 dark:text-teal-300' },
  FastAPI: { type: 'icon', Icon: Server, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-600 dark:text-emerald-300' },
  'REST APIs': { type: 'icon', Icon: Server, bg: 'bg-cyan-500/14 dark:bg-cyan-500/22', text: 'text-cyan-600 dark:text-cyan-300' },

  // Databases & Data Management
  MySQL: { type: 'icon', Icon: Database, bg: 'bg-sky-500/14 dark:bg-sky-500/22', text: 'text-sky-600 dark:text-sky-300' },
  MongoDB: { type: 'icon', Icon: Database, bg: 'bg-green-500/14 dark:bg-green-500/22', text: 'text-green-600 dark:text-green-300' },
  PostgreSQL: { type: 'icon', Icon: Database, bg: 'bg-indigo-500/14 dark:bg-indigo-500/22', text: 'text-indigo-600 dark:text-indigo-300' },
  Supabase: { type: 'icon', Icon: Database, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-600 dark:text-emerald-300' },
  Prisma: { type: 'icon', Icon: Database, bg: 'bg-teal-500/14 dark:bg-teal-500/22', text: 'text-teal-600 dark:text-teal-300' },
  'MySQL Workbench': { type: 'icon', Icon: LayoutGrid, bg: 'bg-sky-500/14 dark:bg-sky-500/22', text: 'text-sky-600 dark:text-sky-300' },

  // AI, Machine Learning & GenAI
  'Scikit-learn': { type: 'text', label: 'SK', bg: 'bg-orange-500/14 dark:bg-orange-500/22', text: 'text-orange-600 dark:text-orange-300' },
  'Random Forest': { type: 'icon', Icon: TreePine, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-700 dark:text-emerald-300' },
  'Gradient Boosting': { type: 'icon', Icon: TrendingUp, bg: 'bg-blue-500/14 dark:bg-blue-500/22', text: 'text-blue-600 dark:text-blue-300' },
  XGBoost: { type: 'icon', Icon: Zap, bg: 'bg-amber-500/16 dark:bg-amber-500/24', text: 'text-amber-600 dark:text-amber-300' },
  LightGBM: { type: 'icon', Icon: Sparkles, bg: 'bg-cyan-500/14 dark:bg-cyan-500/22', text: 'text-cyan-600 dark:text-cyan-300' },
  LangChain: { type: 'icon', Icon: Network, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-600 dark:text-emerald-300' },
  LangGraph: { type: 'icon', Icon: Workflow, bg: 'bg-teal-500/14 dark:bg-teal-500/22', text: 'text-teal-600 dark:text-teal-300' },
  LLMs: { type: 'icon', Icon: BrainCircuit, bg: 'bg-purple-500/14 dark:bg-purple-500/22', text: 'text-purple-600 dark:text-purple-300' },
  RAG: { type: 'icon', Icon: Network, bg: 'bg-indigo-500/14 dark:bg-indigo-500/22', text: 'text-indigo-600 dark:text-indigo-300' },
  Qdrant: { type: 'icon', Icon: Database, bg: 'bg-rose-500/14 dark:bg-rose-500/22', text: 'text-rose-600 dark:text-rose-300' },
  Ollama: { type: 'icon', Icon: Bot, bg: 'bg-slate-600/14 dark:bg-slate-500/24', text: 'text-slate-700 dark:text-slate-200' },
  QAOA: { type: 'icon', Icon: Atom, bg: 'bg-violet-500/14 dark:bg-violet-500/22', text: 'text-violet-600 dark:text-violet-300' },

  // Data Analytics & Visualization
  NumPy: { type: 'icon', Icon: Layers, bg: 'bg-sky-500/14 dark:bg-sky-500/22', text: 'text-sky-600 dark:text-sky-300' },
  Pandas: { type: 'icon', Icon: Table2, bg: 'bg-violet-500/14 dark:bg-violet-500/22', text: 'text-violet-600 dark:text-violet-300' },
  'Power BI': { type: 'icon', Icon: BarChart3, bg: 'bg-amber-500/16 dark:bg-amber-500/24', text: 'text-amber-600 dark:text-amber-300' },
  Plotly: { type: 'icon', Icon: LineChart, bg: 'bg-indigo-500/14 dark:bg-indigo-500/22', text: 'text-indigo-600 dark:text-indigo-300' },
  EDA: { type: 'icon', Icon: BarChart3, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-600 dark:text-emerald-300' },
  'Data Preprocessing': { type: 'icon', Icon: Sliders, bg: 'bg-teal-500/14 dark:bg-teal-500/22', text: 'text-teal-600 dark:text-teal-300' },
  'Data Visualization': { type: 'icon', Icon: LineChart, bg: 'bg-cyan-500/14 dark:bg-cyan-500/22', text: 'text-cyan-600 dark:text-cyan-300' },

  // DSA & Problem Solving
  Arrays: { type: 'icon', Icon: List, bg: 'bg-blue-500/14 dark:bg-blue-500/22', text: 'text-blue-600 dark:text-blue-300' },
  Strings: { type: 'icon', Icon: Type, bg: 'bg-violet-500/14 dark:bg-violet-500/22', text: 'text-violet-600 dark:text-violet-300' },
  Hashing: { type: 'icon', Icon: Hash, bg: 'bg-fuchsia-500/14 dark:bg-fuchsia-500/22', text: 'text-fuchsia-600 dark:text-fuchsia-300' },
  'Two Pointers': { type: 'icon', Icon: ArrowLeftRight, bg: 'bg-cyan-500/14 dark:bg-cyan-500/22', text: 'text-cyan-600 dark:text-cyan-300' },
  'Sorting Algorithms': { type: 'icon', Icon: ArrowUpDown, bg: 'bg-amber-500/14 dark:bg-amber-500/22', text: 'text-amber-600 dark:text-amber-300' },
  'Basic DP': { type: 'icon', Icon: GitFork, bg: 'bg-rose-500/14 dark:bg-rose-500/22', text: 'text-rose-600 dark:text-rose-300' },
  DSA: { type: 'icon', Icon: Terminal, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-600 dark:text-emerald-300' },

  // IoT & Embedded Systems
  ESP32: { type: 'icon', Icon: Wifi, bg: 'bg-rose-500/14 dark:bg-rose-500/22', text: 'text-rose-600 dark:text-rose-300' },
  ESP8266: { type: 'icon', Icon: Radio, bg: 'bg-amber-500/14 dark:bg-amber-500/22', text: 'text-amber-600 dark:text-amber-300' },
  'Arduino Uno R3': { type: 'icon', Icon: Cpu, bg: 'bg-teal-500/14 dark:bg-teal-500/22', text: 'text-teal-600 dark:text-teal-300' },
  'Sensors & Actuators': { type: 'icon', Icon: Activity, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-600 dark:text-emerald-300' },
  'IoT Automation': { type: 'icon', Icon: Zap, bg: 'bg-lime-500/16 dark:bg-lime-500/24', text: 'text-lime-700 dark:text-lime-300' },
  'Embedded Systems': { type: 'icon', Icon: Cpu, bg: 'bg-indigo-500/14 dark:bg-indigo-500/22', text: 'text-indigo-600 dark:text-indigo-300' },
  MQTT: { type: 'icon', Icon: Radio, bg: 'bg-purple-500/14 dark:bg-purple-500/22', text: 'text-purple-600 dark:text-purple-300' },
  'ESP32-CAM': { type: 'icon', Icon: Camera, bg: 'bg-sky-500/14 dark:bg-sky-500/22', text: 'text-sky-600 dark:text-sky-300' },

  // Cloud & DevOps
  AWS: { type: 'text', label: 'aws', bg: 'bg-amber-500/14 dark:bg-amber-500/22', text: 'text-amber-700 dark:text-amber-300' },
  Docker: { type: 'icon', Icon: Box, bg: 'bg-blue-500/14 dark:bg-blue-500/22', text: 'text-blue-600 dark:text-blue-300' },
  Git: { type: 'icon', Icon: GitBranch, bg: 'bg-orange-500/14 dark:bg-orange-500/22', text: 'text-orange-600 dark:text-orange-300' },
  GitHub: { type: 'icon', Icon: GithubIcon, bg: 'bg-slate-600/14 dark:bg-slate-500/25', text: 'text-slate-800 dark:text-slate-100' },

  // Development Tools & Platforms
  'Visual Studio Code': { type: 'icon', Icon: Code2, bg: 'bg-blue-500/14 dark:bg-blue-500/22', text: 'text-blue-600 dark:text-blue-300' },
  'Jupyter Notebook': { type: 'icon', Icon: Laptop, bg: 'bg-orange-500/14 dark:bg-orange-500/22', text: 'text-orange-600 dark:text-orange-300' },
  Anaconda: { type: 'icon', Icon: Laptop, bg: 'bg-emerald-500/14 dark:bg-emerald-500/22', text: 'text-emerald-600 dark:text-emerald-300' },
  Streamlit: { type: 'icon', Icon: Terminal, bg: 'bg-rose-500/14 dark:bg-rose-500/22', text: 'text-rose-600 dark:text-rose-300' },
  Vite: { type: 'icon', Icon: Zap, bg: 'bg-violet-500/14 dark:bg-violet-500/22', text: 'text-violet-600 dark:text-violet-300' },
  'Google Colab': { type: 'icon', Icon: Cloud, bg: 'bg-amber-500/16 dark:bg-amber-500/24', text: 'text-amber-600 dark:text-amber-300' },
}

const DEFAULT_META = {
  type: 'icon',
  Icon: Code2,
  bg: 'bg-emerald-500/14 dark:bg-emerald-500/22',
  text: 'text-emerald-600 dark:text-emerald-300',
}

function SkillBadge({ name, code, size = 'md' }) {
  const meta = SKILL_ICON_META[name] || DEFAULT_META
  const boxSize = size === 'lg' ? 'h-14 w-14 rounded-2xl' : 'h-12 w-12 rounded-full'
  const iconSize = size === 'lg' ? 'h-7 w-7' : 'h-[22px] w-[22px]'
  const textSize = size === 'lg' ? 'text-[16px]' : 'text-[13.5px]'

  return (
    <span
      className={`flex shrink-0 items-center justify-center ${boxSize} ${meta.bg} ${meta.text} transition-transform duration-200 group-hover/tile:scale-110`}
    >
      {meta.type === 'icon' ? (
        <meta.Icon className={iconSize} />
      ) : (
        <span className={`font-extrabold tracking-tight leading-none ${textSize}`}>
          {meta.label || code}
        </span>
      )}
    </span>
  )
}

const SKILL_OVERVIEWS = {
  C: 'Fast, low-level procedural programming language forming the bedrock of operating systems, memory concepts, and computer engineering.',
  'C++': 'High-performance object-oriented language widely used for competitive programming, STL data structures, and embedded firmware.',
  Java: 'Platform-independent object-oriented language built for structured software design, coursework, and scalable backend logic.',
  Python: 'Readable, versatile language powering web APIs, machine learning pipelines, data analytics, and quick automation scripts.',
  JavaScript: 'Core browser scripting language powering interactive UI logic, dynamic state, async API calls, and motion.',
  TypeScript: 'Statically typed superset of JavaScript that improves code reliability, editor autocomplete, and maintainability.',
  SQL: 'Standard query language for modeling, filtering, aggregating, and automating relational databases with triggers and procedures.',
  HTML5: 'Semantic markup foundation defining clean, accessible document structure across modern web applications.',
  CSS3: 'Styling language enabling responsive layouts, grid systems, glassmorphism, dark themes, and smooth keyframe animations.',
  'React.js': 'Component-driven UI library for building fast, stateful single-page applications with clean reusable architecture.',
  'Next.js': 'Full-stack React framework adding file-based routing, SSR/SSG performance, and clean production architecture.',
  'Tailwind CSS': 'Utility-first CSS framework enabling rapid, consistent, responsive design systems across light and dark modes.',
  'Leaflet.js': 'Lightweight mapping library for interactive geospatial layers, markers, routes, and real-time location dashboards.',
  'Node.js': 'Asynchronous JavaScript runtime enabling full-stack backend services and APIs using one unified language.',
  'Express.js': 'Lightweight, flexible Node.js framework for structuring RESTful APIs, middleware, and server routing.',
  'Python Flask': 'Clean Python micro-framework ideal for building REST routes, dynamic Jinja templates, and database-backed web apps.',
  FastAPI: 'Modern high-speed Python API framework with automatic validation, async support, and clean ML model serving.',
  'REST APIs': 'Standard architectural style for structured HTTP CRUD communication between frontend interfaces and backend servers.',
  MySQL: 'Reliable open-source relational database supporting transactions, triggers, deterministic functions, and cursor stored procedures.',
  MongoDB: 'Flexible NoSQL document database storing JSON-like collections for rapidly evolving application schemas.',
  PostgreSQL: 'Feature-rich relational database known for strict data integrity, analytical queries, and modern cloud ecosystems.',
  Supabase: 'Open-source backend platform offering managed PostgreSQL, auth, and instant APIs for modern web builds.',
  Prisma: 'Type-safe ORM simplifying database modeling, queries, and schema migrations in modern TypeScript backends.',
  'MySQL Workbench': 'Visual database workbench for designing ER schemas, executing queries, and debugging stored procedures.',
  'Scikit-learn': 'Go-to machine learning toolkit for preprocessing, supervised regression, classification, and model evaluation.',
  'Random Forest': 'Robust ensemble learning algorithm combining multiple decision trees to improve accuracy and curb overfitting.',
  'Gradient Boosting': 'Sequential ensemble method fitting trees to residual errors for high-accuracy predictive modeling.',
  XGBoost: 'Optimized, scalable gradient boosting library widely used in tabular ML competitions and forecasting pipelines.',
  LightGBM: 'Fast histogram-based gradient boosting framework designed for efficient large-scale tabular training.',
  LangChain: 'Framework for chaining prompts, retrievers, tools, and memory into practical LLM-powered applications.',
  LangGraph: 'Stateful orchestration library for building reliable, cyclic, multi-step AI agent workflows.',
  LLMs: 'Large language models capable of reasoning, summarizing, extracting, and assisting across text and code tasks.',
  RAG: 'Retrieval-Augmented Generation grounding LLM responses in accurate external vector knowledge bases.',
  Qdrant: 'High-performance open-source vector database built for fast semantic similarity search and RAG pipelines.',
  Ollama: 'Lightweight runtime for downloading, running, and serving open-weight LLMs locally and offline.',
  QAOA: 'Quantum Approximate Optimization Algorithm exploring combinatorial optimization for smart grid scheduling.',
  NumPy: 'Core scientific computing library providing fast vectorized N-dimensional arrays and mathematical operations.',
  Pandas: 'Python library for loading, cleaning, grouping, and transforming structured tabular datasets effortlessly.',
  'Power BI': 'Business intelligence platform for interactive KPI dashboards, slicers, and visual data storytelling.',
  Plotly: 'Interactive graphing library producing rich, zoomable web visualizations for analytics and forecasting.',
  EDA: 'Exploratory Data Analysis workflow uncovering distributions, anomalies, correlations, and actionable patterns.',
  'Data Preprocessing': 'Cleaning missing values, encoding categories, and scaling features so ML models generalize cleanly.',
  'Data Visualization': 'Communicating complex trends and metrics clearly through expressive, readable charts and layouts.',
  Arrays: 'Contiguous indexed collections essential for prefix sums, matrix manipulation, and sliding-window patterns.',
  Strings: 'Character sequence algorithms used in parsing, pattern search, frequency counting, and text replacement tools.',
  Hashing: 'Key-value mapping technique unlocking constant-time O(1) lookups, deduplication, and fast grouping logic.',
  'Two Pointers': 'Linear-time traversal pattern solving pair-sum, partitioning, and subarray problems efficiently.',
  'Sorting Algorithms': 'Foundational ordering techniques enabling binary search, interval merging, and optimal greedy algorithms.',
  'Basic DP': 'Dynamic programming strategy breaking overlapping subproblems into memoized states for faster execution.',
  DSA: 'Core Data Structures & Algorithms foundation practiced across C++, Java, and Python problem-solving.',
  ESP32: 'Dual-core Wi-Fi & Bluetooth microcontroller suited for connected IoT telemetry nodes and real-time monitoring.',
  ESP8266: 'Compact Wi-Fi microcontroller widely used for lightweight IoT sensor transmission and automation prototypes.',
  'Arduino Uno R3': 'Versatile microcontroller board ideal for prototyping sensor reads, actuators, and foundational embedded C++.',
  'Sensors & Actuators': 'Hardware modules translating physical telemetry into signals and driving automated real-world responses.',
  'IoT Automation': 'Automated threshold logic connecting live sensor streams with timely alerts and smart control actions.',
  'Embedded Systems': 'Hardware-software co-design combining microcontrollers, interfacing protocols, and real-time firmware.',
  MQTT: 'Lightweight publish-subscribe messaging protocol built for reliable low-bandwidth IoT telemetry.',
  'ESP32-CAM': 'Compact ESP32 module with integrated camera sensor for embedded vision and streaming prototypes.',
  AWS: 'Leading cloud platform offering scalable compute, storage, and deployment foundations for modern software.',
  Docker: 'Containerization tool packaging apps and dependencies consistently across development and deployment environments.',
  Git: 'Distributed version control system tracking commits, branches, and clean iterative development history.',
  GitHub: 'Cloud repository platform hosting projects, lab implementations, documentation, and collaboration workflows.',
  'Visual Studio Code': 'Fast, extensible code editor configured for Python, JavaScript, React, C++, SQL, and embedded development.',
  'Jupyter Notebook': 'Interactive notebook environment ideal for step-by-step data analysis, charts, and ML experiments.',
  Anaconda: 'Python distribution and environment manager simplifying data science and ML dependency workflows.',
  Streamlit: 'Python framework for turning data scripts and ML models into shareable interactive web apps rapidly.',
  Vite: 'Next-generation frontend build tool providing instant dev server startup and lightning-fast production bundles.',
  'Google Colab': 'Cloud-hosted Jupyter notebook environment offering zero-setup Python and GPU compute for ML training.',
}

const ALL_PROJECTS_POOL = [...ALL_SELECTED_WORK, ...PROTOTYPE_CONCEPTS]
const TOTAL_SKILLS = SKILLS_ECOSYSTEM.reduce((sum, cat) => sum + cat.items.length, 0)

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

function AnimatedNumber({ target, duration = 900 }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    let raf
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return <span>{val}</span>
}

export default function SkillsPage({
  onBackHome,
  onOpenWork,
  onOpenAbout,
  onNavigateSection,
  onSelectProject,
}) {
  const [selectedDomain, setSelectedDomain] = useState('all')
  const [stageFilter, setStageFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [modalSkill, setModalSkill] = useState(null)
  const [activeTrackIdx, setActiveTrackIdx] = useState(0)

  useEffect(() => {
    if (!modalSkill) return
    const onKey = (e) => {
      if (e.key === 'Escape') setModalSkill(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [modalSkill])

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return SKILLS_ECOSYSTEM.filter(
      (cat) => selectedDomain === 'all' || cat.id === selectedDomain
    )
      .map((cat) => {
        const items = cat.items.filter((item) => {
          const matchesStage = stageFilter === 'all' || item.stage === stageFilter
          const matchesSearch =
            !q ||
            item.name.toLowerCase().includes(q) ||
            item.note.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
          return matchesStage && matchesSearch
        })
        return { ...cat, items }
      })
      .filter((cat) => cat.items.length > 0)
  }, [selectedDomain, stageFilter, searchQuery])

  const relatedProjects = useMemo(() => {
    if (!modalSkill) return []
    const needle = modalSkill.name.toLowerCase()
    const short = modalSkill.name.split(' ')[0].toLowerCase()
    const matches = ALL_PROJECTS_POOL.filter((p) => {
      const haystack = [
        p.title,
        p.category,
        p.shortDesc,
        ...(p.techStack || []),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle) || (short.length >= 3 && haystack.includes(short))
    })
    return matches.slice(0, 3)
  }, [modalSkill])

  const currentTrack = LEARNING_TRACKS[activeTrackIdx]

  const handleOpenProjectConnection = (projectId) => {
    const found = ALL_PROJECTS_POOL.find((p) => p.id === projectId)
    setModalSkill(null)
    if (found && onSelectProject) {
      onSelectProject(found)
    } else {
      onOpenWork?.()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="relative min-h-screen pt-28 sm:pt-32 pb-20 editorial-grain"
    >
      {/* Gently breathing ambient emerald glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-emerald-400/16 dark:bg-emerald-500/15 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.7, 0.95, 0.7] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-[45%] left-[-8%] h-[360px] w-[360px] rounded-full bg-teal-300/14 dark:bg-emerald-700/12 blur-[110px]"
        />
      </div>

      {/* 1. Hero Header */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-14 sm:pb-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={onBackHome}
              data-cursor="button"
              data-cursor-label="Home"
              className="group inline-flex items-center gap-2 rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white/85 dark:bg-[#141C19]/85 px-4 py-2 text-[13px] font-semibold text-[#064E3B] dark:text-emerald-200 shadow-sm backdrop-blur-md hover:border-[#059669] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Home</span>
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#064E3B] dark:text-emerald-300"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{PROFILE.firstName} {PROFILE.lastName} • Technical Stack</span>
            </motion.div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <h1 className="font-editorial text-[clamp(3rem,6.4vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#0B1914] dark:text-[#F1F8F5]">
                Technical{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981] underline decoration-[#10B981]/60 decoration-[3px] underline-offset-[10px]">
                  Skills
                </span>
              </h1>
              <p className="mt-5 text-[16.5px] sm:text-[18px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                Technologies, tools, and concepts I&apos;m exploring and using to build practical software, IoT, and AI/ML solutions.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={onOpenWork}
                  cursorLabel="Projects"
                  cursorVariant="button"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-6 py-3 text-[14px] font-bold text-white dark:text-[#071510] shadow-[0_14px_30px_-10px_rgba(5,150,105,0.65)] transition-colors"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => onNavigateSection('contact')}
                  cursorLabel="Hire me"
                  cursorVariant="button"
                  className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/18 dark:border-emerald-400/26 bg-white/90 dark:bg-[#141C19]/90 px-6 py-3 text-[14px] font-bold text-[#064E3B] dark:text-emerald-200 hover:border-[#059669] transition-colors"
                >
                  <span>Contact Me</span>
                </MagneticButton>
              </div>
            </motion.div>

            {/* Interactive, Animated "8 Core Domains" Floating Card */}
            <motion.button
              type="button"
              onClick={() =>
                document.getElementById('skills-ecosystem')?.scrollIntoView({ behavior: 'smooth' })
              }
              initial={{ opacity: 0, x: 26, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.65, delay: 0.12 },
                x: { duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.65, delay: 0.12 },
                y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
              }}
              whileHover={{ scale: 1.04, y: -8 }}
              whileTap={{ scale: 0.97 }}
              data-cursor="button"
              data-cursor-label="Explore"
              className="group relative self-start lg:self-center inline-flex items-center gap-4 rounded-[26px] border border-[#064E3B]/14 dark:border-emerald-400/24 bg-white/94 dark:bg-[#141C19]/94 px-6 py-5 text-left shadow-[0_20px_44px_-20px_rgba(5,150,105,0.28)] backdrop-blur-xl transition-colors hover:border-[#059669]/60 cursor-pointer"
            >
              <motion.span
                animate={{ rotate: [0, 6, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/18 to-teal-500/12 dark:from-emerald-500/24 dark:to-teal-500/18 text-[#059669] dark:text-[#34D399] font-mono text-[18px] font-extrabold border border-[#059669]/20"
              >
                {'{ }'}
              </motion.span>
              <div className="relative">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#6A8078] dark:text-[#8DA59B]">
                  Organized Stack
                </p>
                <p className="text-[21px] font-bold text-[#0B1914] dark:text-[#F1F8F5] leading-tight">
                  <AnimatedNumber target={SKILLS_ECOSYSTEM.length} /> Core Domains
                </p>
                <p className="text-[12px] text-[#059669] dark:text-[#34D399] font-semibold">
                  <AnimatedNumber target={TOTAL_SKILLS} duration={1100} /> skills • Click any tile for details
                </p>
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* 2. Skills & Ecosystem Filter Grid — Exact Reference Dimensions & Icons */}
      <section id="skills-ecosystem" className="relative px-4 sm:px-6 lg:px-10 pb-20 scroll-mt-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...reveal}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6"
          >
            <div>
              <h2 className="font-editorial text-[clamp(2rem,4vw,2.9rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                Skills &amp;{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                  Ecosystem
                </span>
              </h2>
              <p className="mt-1 text-[14px] text-[#435A52] dark:text-[#A9BCB4]">
                Filter by domain, search a specific tool, or select any card for details.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6A8078]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search technologies..."
                aria-label="Search technologies"
                className="w-full rounded-full border border-[#064E3B]/14 dark:border-emerald-400/20 bg-white/92 dark:bg-[#141C19]/92 py-2.5 pl-10 pr-9 text-[13px] font-medium text-[#0B1914] dark:text-[#F1F8F5] placeholder:text-[#7C938B] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A8078] hover:text-[#059669]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.div>

          {/* Animated Domain Filter Pills (fixed isolate + z-index so active emerald pill is always visible!) */}
          <div className="relative isolate flex flex-wrap items-center gap-2 mb-5">
            <button
              type="button"
              onClick={() => setSelectedDomain('all')}
              data-cursor="button"
              data-cursor-label=""
              className={`relative isolate inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold border transition-colors ${
                selectedDomain === 'all'
                  ? 'border-[#059669] bg-[#059669] dark:border-[#10B981] dark:bg-[#10B981] text-white dark:text-[#071510] shadow-[0_8px_20px_-6px_rgba(5,150,105,0.55)]'
                  : 'border-[#064E3B]/12 dark:border-emerald-400/18 bg-white/90 dark:bg-[#141C19]/90 text-[#344F45] dark:text-[#B9CEC5] hover:border-[#059669]/45 hover:text-[#059669] dark:hover:text-[#34D399]'
              }`}
            >
              <span className="relative z-10">All Skills</span>
              <span
                className={`relative z-10 text-[11px] font-mono ${
                  selectedDomain === 'all' ? 'text-emerald-100 dark:text-[#064E3B]/80' : 'text-[#6A8078]'
                }`}
              >
                {TOTAL_SKILLS}
              </span>
            </button>

            {SKILLS_ECOSYSTEM.map((dom) => {
              const isActive = selectedDomain === dom.id
              const Icon = ICONS[dom.iconName] || Code2
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setSelectedDomain(dom.id)}
                  data-cursor="button"
                  data-cursor-label=""
                  className={`relative isolate inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold border transition-all duration-200 ${
                    isActive
                      ? 'border-[#059669] bg-[#059669] dark:border-[#10B981] dark:bg-[#10B981] text-white dark:text-[#071510] shadow-[0_8px_20px_-6px_rgba(5,150,105,0.55)]'
                      : 'border-[#064E3B]/12 dark:border-emerald-400/18 bg-white/90 dark:bg-[#141C19]/90 text-[#344F45] dark:text-[#B9CEC5] hover:border-[#059669]/45 hover:text-[#059669] dark:hover:text-[#34D399]'
                  }`}
                >
                  <Icon className="relative z-10 h-3.5 w-3.5 opacity-90" />
                  <span className="relative z-10">{dom.filterLabel}</span>
                  <span
                    className={`relative z-10 text-[11px] font-mono ${
                      isActive ? 'text-emerald-100 dark:text-[#064E3B]/80' : 'text-[#6A8078]'
                    }`}
                  >
                    {dom.items.length}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Stage Distinction Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-7 mb-8 border-b border-[#064E3B]/10 dark:border-emerald-400/14">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11.5px] font-bold text-[#6A8078] dark:text-[#8DA59B] mr-1">
                Focus Distinction:
              </span>
              {[
                { id: 'all', label: 'All Stages' },
                { id: 'core', label: 'Project & Coursework' },
                { id: 'exploring', label: 'Active Exploration' },
              ].map((st) => {
                const active = stageFilter === st.id
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStageFilter(st.id)}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-semibold border transition-colors ${
                      active
                        ? 'border-[#059669]/40 bg-emerald-500/12 dark:bg-emerald-500/18 text-[#064E3B] dark:text-emerald-200'
                        : 'border-[#064E3B]/10 dark:border-emerald-400/14 bg-white/75 dark:bg-[#141C19]/75 text-[#435A52] dark:text-[#9CB3AA] hover:border-[#059669]/35'
                    }`}
                  >
                    {st.label}
                  </button>
                )
              })}
            </div>
            <p className="text-[12px] text-[#6A8078] dark:text-[#8DA59B]">
              Practical coursework &amp; active learning shown honestly without arbitrary scores.
            </p>
          </div>

          {/* Grouped Domain Cards — Matching Exact Reference Dimensions & Icons */}
          {filteredCategories.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-[#059669]/30 bg-white/70 dark:bg-[#141C19]/70 p-12 text-center">
              <p className="font-editorial text-2xl text-[#0B1914] dark:text-[#F1F8F5]">
                No matching skills
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedDomain('all')
                  setStageFilter('all')
                }}
                className="mt-4 rounded-full bg-[#059669] dark:bg-[#10B981] px-5 py-2 text-xs font-bold text-white dark:text-[#071510]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredCategories.map((cat, catIdx) => {
                  const Icon = ICONS[cat.iconName] || Code2
                  return (
                    <motion.article
                      key={cat.id}
                      layout
                      initial={{ opacity: 0, y: 26, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.93 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.45,
                        delay: (catIdx % 3) * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -4 }}
                      className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[#064E3B]/8 dark:border-emerald-400/14 bg-white dark:bg-[#141C19] p-7 sm:p-8 shadow-[0_14px_38px_-24px_rgba(6,78,59,0.2)] transition-all duration-300 hover:border-[#059669]/40 hover:shadow-[0_24px_50px_-24px_rgba(5,150,105,0.26)]"
                    >
                      {/* Domain Header */}
                      <div className="relative flex items-start gap-4 mb-7">
                        <motion.span
                          whileHover={{ rotate: 8, scale: 1.08 }}
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 dark:bg-emerald-500/18 text-[#059669] dark:text-[#34D399] transition-colors group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-[#10B981] dark:group-hover:text-[#071510]"
                        >
                          <Icon className="h-[22px] w-[22px]" />
                        </motion.span>
                        <div className="min-w-0">
                          <h3 className="text-[20px] font-bold tracking-[-0.015em] text-[#0B1914] dark:text-[#F1F8F5] leading-snug">
                            {cat.title}
                          </h3>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-[#5D756D] dark:text-[#96AEA5]">
                            {cat.description}
                          </p>
                        </div>
                      </div>

                      {/* Roomy 3-Column Skill Tiles (Exact Reference Sizing & Clean Soft Fill) */}
                      <div className="relative grid grid-cols-3 gap-3.5">
                        {cat.items.map((item, idx) => (
                          <motion.button
                            key={`${cat.id}-${item.name}`}
                            type="button"
                            initial={{ opacity: 0, scale: 0.88 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.08 }}
                            transition={{ duration: 0.28, delay: idx * 0.03 }}
                            whileHover={{ y: -4, scale: 1.04 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              setModalSkill({
                                ...item,
                                domain: cat.title,
                              })
                            }
                            data-cursor="button"
                            data-cursor-label="Details"
                            className="group/tile flex flex-col items-center justify-center min-h-[108px] sm:min-h-[116px] rounded-[20px] border border-transparent hover:border-[#059669]/35 bg-[#F4FAF7] dark:bg-[#0E1613] hover:bg-white dark:hover:bg-[#16221D] px-2.5 py-4 text-center transition-all duration-200 hover:shadow-[0_12px_28px_-14px_rgba(5,150,105,0.28)]"
                          >
                            <SkillBadge name={item.name} code={item.code} />
                            <span className="mt-3 text-[12.5px] font-bold text-[#0B1914] dark:text-[#ECFDF5] leading-tight">
                              {item.name}
                            </span>
                            {item.stage === 'exploring' && (
                              <span className="mt-1 text-[9.5px] font-bold text-[#059669] dark:text-[#10B981]">
                                Exploring
                              </span>
                            )}
                          </motion.button>
                        ))}
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* 3. How Skills Connect to Work */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-22 bg-white/65 dark:bg-[#101815]/70 border-y border-[#064E3B]/8 dark:border-emerald-400/10">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...reveal}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399] mb-2.5">
                Applied in Projects
              </span>
              <h2 className="font-editorial text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
                How Skills Connect to{' '}
                <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                  Work
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenWork}
              data-cursor="button"
              data-cursor-label="All Work"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#059669] dark:text-[#10B981] hover:gap-2.5 transition-all"
            >
              <span>Open full project gallery</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SKILL_CONNECTIONS.map((conn, idx) => (
              <motion.button
                key={conn.projectId}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                onClick={() => handleOpenProjectConnection(conn.projectId)}
                data-cursor="card"
                data-cursor-label="View"
                className="group flex items-center justify-between gap-4 rounded-[22px] border border-[#064E3B]/10 dark:border-emerald-400/15 bg-white dark:bg-[#141C19] p-5 sm:p-6 text-left shadow-[0_10px_26px_-18px_rgba(6,78,59,0.2)] transition-colors hover:border-[#059669]/45"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold">
                    <span className="rounded-full bg-emerald-500/10 dark:bg-emerald-500/16 px-2.5 py-0.5 text-[#059669] dark:text-[#34D399]">
                      {conn.stack}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#064E3B]/35 dark:text-emerald-300/40" />
                    <span className="text-[#0B1914] dark:text-[#F1F8F5]">
                      {conn.projectTitle}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] text-[#526B62] dark:text-[#96AEA5] truncate">
                    {conn.summary}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/20 bg-[#F4F9F6] dark:bg-[#0D1311] text-[#059669] dark:text-[#34D399] transition-all group-hover:bg-[#059669] group-hover:text-white dark:group-hover:bg-[#10B981] dark:group-hover:text-[#071510]">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Currently Exploring (Animated Track Switcher) */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-18 sm:py-22">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div {...reveal}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/22 bg-emerald-500/10 dark:bg-emerald-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#059669] dark:text-[#34D399] mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Active Learning Tracks
            </span>
            <h2 className="font-editorial text-[clamp(2rem,4.2vw,3.2rem)] font-semibold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
              Currently{' '}
              <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
                Exploring
              </span>
            </h2>
            <p className="mt-2 text-[14.5px] text-[#435A52] dark:text-[#A9BCB4]">
              Ongoing study areas I&apos;m deepening through hands-on experimentation.
            </p>
          </motion.div>

          <div className="relative isolate mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {LEARNING_TRACKS.map((track, idx) => {
              const active = idx === activeTrackIdx
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrackIdx(idx)}
                  data-cursor="button"
                  data-cursor-label=""
                  className={`relative rounded-full px-5 py-2.5 text-[13px] font-semibold border transition-all ${
                    active
                      ? 'border-[#059669] bg-gradient-to-r from-[#059669] to-[#064E3B] dark:from-[#10B981] dark:to-[#34D399] text-white dark:text-[#071510] shadow-[0_10px_24px_-8px_rgba(5,150,105,0.6)]'
                      : 'border-[#064E3B]/14 dark:border-emerald-400/20 bg-white dark:bg-[#141C19] text-[#284037] dark:text-[#B9CEC5] hover:border-[#059669]/45'
                  }`}
                >
                  <span>{track.title}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.26 }}
                className="w-full max-w-xl rounded-2xl border border-[#059669]/22 bg-white dark:bg-[#141C19] px-6 py-5 shadow-[0_14px_34px_-20px_rgba(6,78,59,0.22)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981]">
                  {currentTrack.badge}
                </p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#3B524A] dark:text-[#C5DAD1]">
                  {currentTrack.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Card */}
      <section className="relative px-4 sm:px-6 lg:px-10 pt-2">
        <motion.div
          {...reveal}
          className="mx-auto max-w-5xl rounded-[34px] border border-[#064E3B]/12 dark:border-emerald-400/20 bg-white dark:bg-[#141C19] p-8 sm:p-14 text-center shadow-[0_24px_60px_-26px_rgba(6,78,59,0.22)]"
        >
          <h2 className="font-editorial text-[clamp(2rem,4.5vw,3.3rem)] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5]">
            Skills Grow Through{' '}
            <span className="italic font-medium text-[#059669] dark:text-[#10B981]">
              Building.
            </span>
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-[15px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
            I&apos;m continuously learning, experimenting, and applying new technologies through practical projects.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton
              onClick={onOpenWork}
              cursorLabel="Projects"
              cursorVariant="button"
              className="group inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-7 py-3.5 text-[14.5px] font-bold text-white dark:text-[#071510] shadow-[0_14px_30px_-10px_rgba(5,150,105,0.65)] transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigateSection('contact')}
              cursorLabel="Hire me"
              cursorVariant="button"
              className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/20 dark:border-emerald-400/28 bg-[#F4F9F6] dark:bg-[#0D1311] hover:border-[#059669] px-6 py-3.5 text-[14.5px] font-bold text-[#064E3B] dark:text-emerald-200 transition-colors"
            >
              <span>Contact Me</span>
            </MagneticButton>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] font-semibold text-[#566E65] dark:text-[#8DA59B]">
            <button
              type="button"
              onClick={onOpenAbout}
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              About {PROFILE.firstName} {PROFILE.lastName}
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              GitHub ({PROFILE.githubHandle})
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#059669] dark:hover:text-[#10B981] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </section>

      {/* Interactive Skill Detail Popup Modal */}
      <AnimatePresence>
        {modalSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalSkill(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#06130E]/65 p-4 sm:p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[28px] border border-emerald-400/22 bg-white dark:bg-[#121A17] p-6 sm:p-7 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.55)]"
            >
              <button
                type="button"
                onClick={() => setModalSkill(null)}
                aria-label="Close skill details"
                data-cursor="button"
                data-cursor-label="Close"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#064E3B]/12 dark:border-emerald-400/20 bg-[#F4F9F6] dark:bg-[#18231F] text-[#355247] dark:text-emerald-200 hover:bg-[#059669] hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-4 pr-10">
                <SkillBadge name={modalSkill.name} code={modalSkill.code} size="lg" />
                <div>
                  <h3
                    id="skill-modal-title"
                    className="text-[24px] font-bold tracking-tight text-[#0B1914] dark:text-[#F1F8F5] leading-tight"
                  >
                    {modalSkill.name}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-emerald-500/12 dark:bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-[#059669] dark:text-[#34D399]">
                      {modalSkill.domain}
                    </span>
                    <span className="rounded-full border border-[#064E3B]/12 dark:border-emerald-400/20 bg-[#F4F9F6] dark:bg-[#0D1311] px-2.5 py-0.5 text-[11px] font-semibold text-[#435A52] dark:text-[#A9BCB4]">
                      {modalSkill.stage === 'exploring'
                        ? 'Active Exploration'
                        : 'Project & Coursework'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#059669]/14 bg-[#F4F9F6] dark:bg-[#17221E] p-4 sm:p-5">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#059669] dark:text-[#10B981] mb-2">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Overview</span>
                </p>
                <p className="text-[14px] leading-relaxed text-[#344F45] dark:text-[#C5DAD1]">
                  {SKILL_OVERVIEWS[modalSkill.name] || modalSkill.note}
                </p>
              </div>

              <div className="mt-5">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#064E3B] dark:text-emerald-300 mb-1.5">
                  <Compass className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" />
                  <span>How I Use &amp; Explore It</span>
                </p>
                <p className="text-[14px] leading-relaxed text-[#435A52] dark:text-[#A9BCB4]">
                  {modalSkill.note}.
                </p>
              </div>

              <div className="mt-5">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#064E3B] dark:text-emerald-300 mb-2.5">
                  <FolderGit2 className="h-3.5 w-3.5 text-[#059669] dark:text-[#10B981]" />
                  <span>Related Projects</span>
                </p>
                {relatedProjects.length > 0 ? (
                  <div className="space-y-2">
                    {relatedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => handleOpenProjectConnection(proj.id)}
                        data-cursor="button"
                        data-cursor-label="Open"
                        className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-[#064E3B]/10 dark:border-emerald-400/15 bg-[#F7FBF8] dark:bg-[#0D1311] px-4 py-3 text-left transition-colors hover:border-[#059669]/45"
                      >
                        <div>
                          <p className="text-[14px] font-bold text-[#0B1914] dark:text-[#F1F8F5]">
                            {proj.title}
                          </p>
                          <p className="text-[12px] text-[#526B62] dark:text-[#96AEA5]">
                            {proj.category} • {proj.subtitle}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#059669] dark:text-[#34D399] transition-transform group-hover:translate-x-1" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setModalSkill(null)
                      onOpenWork?.()
                    }}
                    className="group flex w-full items-center justify-between rounded-2xl border border-[#064E3B]/10 dark:border-emerald-400/15 bg-[#F7FBF8] dark:bg-[#0D1311] px-4 py-3 text-left transition-colors hover:border-[#059669]/45"
                  >
                    <span className="text-[13.5px] font-semibold text-[#0B1914] dark:text-[#F1F8F5]">
                      Browse full project gallery
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#059669] dark:text-[#34D399] transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setModalSkill(null)}
                  data-cursor="button"
                  data-cursor-label=""
                  className="rounded-full bg-[#064E3B] hover:bg-[#059669] dark:bg-[#10B981] dark:hover:bg-[#34D399] px-6 py-2.5 text-[13.5px] font-bold text-white dark:text-[#071510] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
