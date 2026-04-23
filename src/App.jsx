import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import './index.css'

const projects = [
  {
    name: 'fast-azure-agent-app',
    title: 'Fast Azure Agent App',
    description: 'Production-ready multi-agent chat application built on Azure. Features ChatGPT-style UI with Triage & Dynamic workflow modes, SSE streaming, rolling-window memory with LLM summarization, and a cookiecutter approach for rapid agent scaffolding.',
    tech: ['Python', 'FastAPI', 'Azure OpenAI', 'PostgreSQL', 'Redis', 'Microsoft Agent Framework'],
    color: 'from-blue-500 to-cyan-400',
    icon: '🤖',
    highlights: ['Multi-Agent Orchestration', 'SSE Streaming', 'Write-Through Cache', 'Easy Auth'],
    url: 'https://github.com/JumpBearCode/fast-azure-agent-app',
  },
  {
    name: 'langchain-adf-cli',
    title: 'LangChain ADF CLI',
    description: 'Highly scalable Azure Data Factory CLI agent built on LangChain + Claude. Cross-references hundreds of ADF pipelines while minimizing token usage through an innovative exec_python pattern that processes data in subprocesses.',
    tech: ['Python', 'LangChain', 'Claude', 'Azure Data Factory', 'MLflow'],
    color: 'from-purple-500 to-pink-400',
    icon: '⚡',
    highlights: ['exec_python Pattern', '~40% Token Savings', 'Progressive Caching', 'ReAct Loop'],
    url: 'https://github.com/JumpBearCode/langchain-adf-cli',
  },
  {
    name: 'secure-azure-databricks',
    title: 'Secure Azure Databricks',
    description: 'Infrastructure-as-Code project automating deployment of a fully network-isolated Databricks workspace with private endpoints, P2S VPN connectivity, and ADLS Gen2 storage — all defined in Azure Bicep.',
    tech: ['Bicep', 'Azure Databricks', 'VPN Gateway', 'Private Endpoints', 'ADLS Gen2'],
    color: 'from-emerald-500 to-teal-400',
    icon: '🔒',
    highlights: ['Full Network Isolation', 'Private DNS Zones', 'P2S VPN', 'Zero Public Access'],
    url: 'https://github.com/JumpBearCode/secure-azure-databricks',
  },
  {
    name: 'bicep-to-png-agent-skill',
    title: 'Bicep-to-PNG Agent Skill',
    description: 'A Claude Code skill that generates Azure architecture diagrams from Bicep IaC templates. Outputs PNG, SVG, DOT, and editable Draw.io files through an iterative generation loop with self-healing error correction.',
    tech: ['Bicep', 'Python', 'Claude Code', 'GraphViz', 'Draw.io'],
    color: 'from-orange-500 to-amber-400',
    icon: '🎨',
    highlights: ['Auto-Diagram Generation', 'Self-Healing Loop', 'Draw.io Export', 'Multi-Format'],
    url: 'https://github.com/JumpBearCode/bicep-to-png-agent-skill',
  },
  {
    name: 'SublimeText4-SQLOdbc',
    title: 'Sublime Text 4 SQL ODBC',
    description: 'Comprehensive Sublime Text 4 plugin for ODBC database interaction. Context-aware SQL auto-completion, metadata management system with connection groups, query caching, and full keyboard shortcut integration.',
    tech: ['Python', 'ODBC', 'SQL Server', 'Snowflake', 'Sublime Text API'],
    color: 'from-rose-500 to-red-400',
    icon: '🔧',
    highlights: ['Context-Aware Autocomplete', 'Connection Groups', 'Multi-DBMS', 'CSV Export'],
    url: 'https://github.com/JumpBearCode/SublimeText4-SQLOdbc',
  },
  {
    name: 'YoutubeStock',
    title: 'YouTube Stock Analyzer',
    description: 'AI-powered investment analysis pipeline that monitors YouTube channels, transcribes with Whisper, extracts insights via multi-agent processing, and auto-searches for missing price targets — delivered as daily email digests.',
    tech: ['Python', 'OpenAI Agents SDK', 'LangChain', 'Whisper', 'yt-dlp'],
    color: 'from-violet-500 to-indigo-400',
    icon: '📊',
    highlights: ['5-Stage Pipeline', 'Multi-Agent Analysis', 'Auto Price Search', 'Daily Digest'],
    url: 'https://github.com/JumpBearCode/YoutubeStock',
  },
]

const skills = [
  { name: 'Azure Cloud', level: 95, color: '#60a5fa' },
  { name: 'Python', level: 92, color: '#a78bfa' },
  { name: 'AI/LLM Agents', level: 90, color: '#f472b6' },
  { name: 'Infrastructure as Code', level: 88, color: '#34d399' },
  { name: 'Data Engineering', level: 85, color: '#fbbf24' },
  { name: 'DevOps / CI/CD', level: 82, color: '#fb923c' },
]

const techStack = [
  'Azure', 'Databricks', 'Python', 'FastAPI', 'LangChain', 'Claude',
  'OpenAI', 'Bicep', 'Terraform', 'Docker', 'PostgreSQL', 'Redis',
  'Snowflake', 'SQL Server', 'React', 'GraphViz', 'MLflow', 'Git',
]

// Floating particles component
function Particles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 8 + 4,
    delay: Math.random() * 5,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full bg-blue-400/20 particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--duration': `${p.duration}s`,
            '--delay': `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

// Animated counter
function Counter({ end, duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          let start = 0
          const step = end / (duration * 60)
          const timer = setInterval(() => {
            start += step
            if (start >= end) {
              setCount(end)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 1000 / 60)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return <span ref={ref}>{count}</span>
}

// Navigation
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['hero', 'about', 'projects', 'skills', 'contact']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 200) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-blur border-b border-white/5' : ''
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#hero"
          className="text-xl font-bold tracking-tight text-white no-underline"
          whileHover={{ scale: 1.05 }}
        >
          <span className="gradient-text">JumpBear</span>
          <span className="text-white/40">Code</span>
        </motion.a>
        <div className="hidden md:flex gap-1">
          {links.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 no-underline ${
                active === link.id
                  ? 'bg-white/10 text-white'
                  : 'text-white/50 hover:text-white/80'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <motion.a
          href="https://github.com/JumpBearCode"
          target="_blank"
          rel="noopener"
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-sm text-white/70 hover:text-white hover:border-white/30 transition-all no-underline"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub
        </motion.a>
      </div>
    </motion.nav>
  )
}

// Hero section
function Hero() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="aurora" />
      <Particles />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        style={{ y, opacity }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="text-7xl mb-8"
        >
          🐻
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-4"
        >
          {'> '}Hello World
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6"
        >
          <span className="text-white">I'm </span>
          <span className="gradient-text">JumpBearCode</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Cloud Infrastructure Architect & AI Agent Engineer.{' '}
          <span className="text-white/70">Building the bridge between Azure cloud and intelligent agents.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {['Azure', 'AI Agents', 'IaC', 'Python', 'Data Engineering'].map((tag, i) => (
            <motion.span
              key={tag}
              className="tech-tag px-4 py-1.5 rounded-full text-sm text-blue-300 font-mono"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0 + i * 0.1 }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex gap-4 justify-center"
        >
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/25 transition-all no-underline"
          >
            View Projects
          </a>
          <a
            href="https://github.com/JumpBearCode"
            target="_blank"
            rel="noopener"
            className="px-8 py-3 rounded-full border border-white/20 text-white/70 font-semibold text-sm hover:bg-white/5 hover:text-white transition-all no-underline"
          >
            GitHub Profile
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-white/20 text-2xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

// About section with stats
function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-4">About Me</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Crafting Cloud & <span className="gradient-text">AI Solutions</span>
          </h2>
          <p className="text-white/50 text-lg max-w-3xl leading-relaxed mb-16">
            I specialize in building production-grade Azure cloud infrastructure and intelligent AI agent systems.
            From deploying secure, network-isolated Databricks environments to orchestrating multi-agent LLM pipelines,
            I bridge the gap between cloud operations and the cutting edge of AI.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: 83, label: 'Public Repos', suffix: '+' },
            { value: 6, label: 'Pinned Projects', suffix: '' },
            { value: 3, label: 'Core Domains', suffix: '' },
            { value: 7, label: 'Years on GitHub', suffix: '+' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] text-center"
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                <Counter end={stat.value} />{stat.suffix}
              </div>
              <div className="text-white/40 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Project card
function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener"
      className="project-card block rounded-2xl p-6 md:p-8 no-underline"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start justify-between mb-4">
        <motion.span
          className="text-4xl"
          animate={isHovered ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {project.icon}
        </motion.span>
        <svg className="w-5 h-5 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </div>

      <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
      <p className="text-white/40 text-sm leading-relaxed mb-4">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.highlights.map(h => (
          <span key={h} className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 text-white/50">
            {h}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tech.map(t => (
          <span
            key={t}
            className={`text-xs font-medium px-2.5 py-1 rounded-full bg-gradient-to-r ${project.color} text-white/90`}
            style={{ opacity: 0.7 }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.a>
  )
}

// Projects section
function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-4">Featured Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pinned <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl">
            A curated selection of my open-source work spanning cloud infrastructure, AI agents, and developer tooling.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Skills section
function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-4">Expertise</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & <span className="gradient-text">Tech Stack</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Skill bars */}
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-white/80 text-sm font-medium">{skill.name}</span>
                  <span className="text-white/40 text-sm font-mono">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: skill.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tech cloud */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap gap-3 content-start"
          >
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                className="tech-tag px-4 py-2 rounded-xl text-sm text-blue-300/80 font-mono cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.1, y: -2 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Terminal-style contact
function Contact() {
  const [typed, setTyped] = useState('')
  const fullText = 'cat contact.json'
  const [showOutput, setShowOutput] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let i = 0
          const timer = setInterval(() => {
            setTyped(fullText.slice(0, i + 1))
            i++
            if (i >= fullText.length) {
              clearInterval(timer)
              setTimeout(() => setShowOutput(true), 500)
            }
          }, 80)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    const el = document.getElementById('terminal')
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-4">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
        </motion.div>

        <motion.div
          id="terminal"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl border border-white/10 bg-[#0d0d12] overflow-hidden glow-blue"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="text-white/30 text-xs font-mono ml-2">jumpbear@cloud ~ </span>
          </div>

          {/* Terminal body */}
          <div className="p-6 font-mono text-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-green-400">$</span>
              <span className="text-white/80">{typed}</span>
              {!showOutput && <span className="inline-block w-2 h-4 bg-blue-400 animate-pulse" />}
            </div>

            <AnimatePresence>
              {showOutput && (
                <motion.pre
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.5 }}
                  className="text-white/60 whitespace-pre-wrap"
                >
{`{
  "name": "JumpBearCode",
  "role": "Cloud & AI Engineer",
  "github": "`}<a href="https://github.com/JumpBearCode" target="_blank" rel="noopener" className="text-blue-400 hover:underline">github.com/JumpBearCode</a>{`",
  "focus": [
    "Azure Cloud Infrastructure",
    "AI/LLM Agent Systems",
    "Data Engineering",
    "Developer Tooling"
  ],
  "status": "Open to collaboration 🤝"
}`}
                </motion.pre>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-8"
        >
          <a
            href="https://github.com/JumpBearCode"
            target="_blank"
            rel="noopener"
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all no-underline"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            Visit GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/30 text-sm">
          Built with React + Framer Motion. Deployed on Azure.
        </p>
        <p className="text-white/20 text-sm font-mono">
          &copy; {new Date().getFullYear()} JumpBearCode
        </p>
      </div>
    </footer>
  )
}

function App() {
  return (
    <div className="relative grid-bg min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
