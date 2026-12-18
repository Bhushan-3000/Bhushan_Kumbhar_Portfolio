import React, { useEffect, useRef, useState } from "react";
import profileImg from "./assets/profile.JPG";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaGithub,
  FaGlobe,
  FaDownload,
  FaEnvelope,
  FaLinkedin,
  FaDocker,
  FaPython,
  FaGitAlt,
  FaDatabase,
  FaNetworkWired,
  FaShieldAlt,
  FaTerminal,
  FaServer,
  FaCloud,
  FaCheckCircle,
  FaLayerGroup,
  FaCodeBranch,
} from "react-icons/fa";
import {
  SiAmazon,
  SiGooglecloud,
  SiKubernetes,
  SiGithubactions,
  SiUbuntu,
  SiSupabase,
  SiReact,
  SiDjango,
  SiFlutter,
  SiJavascript,
} from "react-icons/si";

/* ---------- Helper Data ---------- */
const NAV = [
  { id: "home", label: "01.sys_init" },
  { id: "about", label: "02.cluster_info" },
  { id: "skills", label: "03.tech_stack" },
  { id: "projects", label: "04.deployments" },
  { id: "certifications", label: "05.certs" },
  { id: "experience", label: "06.logs" },
  { id: "contact", label: "07.ssh_connect" },
];

const INFRA_SKILLS = [
  {
    category: "CLOUD_PLATFORMS",
    icon: <FaCloud className="text-cyan-400" />,
    status: "PRIMARY",
    items: [
      { name: "AWS (EC2, S3, Lambda, IAM)", icon: <SiAmazon /> },
      { name: "Google Cloud Platform", icon: <SiGooglecloud /> },
      { name: "Azure Fundamentals (AZ-900)", icon: <FaCloud /> },
      { name: "Supabase & Firebase BaaS", icon: <SiSupabase /> },
    ],
  },
  {
    category: "DEVOPS_&_ORCHESTRATION",
    icon: <FaServer className="text-emerald-400" />,
    status: "ACTIVE",
    items: [
      { name: "Docker & Containerization", icon: <FaDocker /> },
      { name: "Kubernetes (K8s)", icon: <SiKubernetes /> },
      { name: "GitHub Actions CI/CD", icon: <SiGithubactions /> },
      { name: "Ubuntu / Linux Admin", icon: <SiUbuntu /> },
    ],
  },
  {
    category: "NETWORKING_&_SECURITY",
    icon: <FaShieldAlt className="text-purple-400" />,
    status: "VERIFIED",
    items: [
      { name: "Load Balancing & Auto Scaling", icon: <FaNetworkWired /> },
      { name: "IAM, Security Groups & SSH", icon: <FaShieldAlt /> },
      { name: "Log Analysis & Monitoring", icon: <FaTerminal /> },
      { name: "Backup & Disaster Recovery", icon: <FaCheckCircle /> },
    ],
  },
  {
    category: "AUTOMATION_&_SCRIPTING",
    icon: <FaCodeBranch className="text-amber-400" />,
    status: "ENABLED",
    items: [
      { name: "Python Automation", icon: <FaPython /> },
      { name: "Git & Version Control", icon: <FaGitAlt /> },
      { name: "SQL / NoSQL (MySQL, SQLite)", icon: <FaDatabase /> },
      { name: "REST API Integration", icon: <FaLayerGroup /> },
    ],
  },
  {
    category: "APP_DELIVERY_RUNTIME",
    icon: <SiReact className="text-blue-400" />,
    status: "SUPPORT",
    items: [
      { name: "Django Backend Services", icon: <SiDjango /> },
      { name: "React & Tailwind UI", icon: <SiReact /> },
      { name: "Flutter Mobile Deploy", icon: <SiFlutter /> },
      { name: "JavaScript (ES6+)", icon: <SiJavascript /> },
    ],
  },
];

const PROJECTS = [
  {
    id: "NODE-01",
    title: "CloudPulse AI",
    subtitle: "Real-Time AWS Cloud Monitoring + AI Insights Engine",
    status: "ACTIVE",
    stack: ["AWS EC2", "Python", "AI Telemetry", "Monitoring"],
    desc: "Real-time AWS infrastructure monitoring platform featuring AI-driven insights for EC2 performance, anomaly detection, and resource optimization.",
    img: "/Bhushan_Kumbhar_Portfolio/projects/cloudpulse.png",
    github: "https://github.com/Bhushan-3000/CloudPulse-Ai",
    live: "#",
  },
  {
    id: "NODE-02",
    title: "Nova Voice Assistant",
    subtitle: "AI-Powered System Automation Agent",
    status: "DEPLOYED",
    stack: ["Python", "Ollama / Mistral", "OS Automation"],
    desc: "Voice-controlled desktop automation agent powered by local LLM inference (Mistral via Ollama) for hands-free system operations.",
    img: "/Bhushan_Kumbhar_Portfolio/projects/nova.png",
    github: "https://github.com/Bhushan-3000/Nova-Voice-Assistant",
    live: "#",
  },
  {
    id: "NODE-03",
    title: "ChatNova",
    subtitle: "Real-Time Distributed Messaging Engine",
    status: "STABLE",
    stack: ["Flutter", "Supabase", "Realtime DB"],
    desc: "Cross-platform real-time messaging application utilizing Supabase backend infrastructure for live sync, media storage, and group channels.",
    img: "/Bhushan_Kumbhar_Portfolio/projects/chatnova.png",
    github: "https://github.com/Bhushan-3000/ChatNova",
    live: "#",
  },
  {
    id: "NODE-04",
    title: "FlavorVault",
    subtitle: "Full-Stack E-Commerce & Admin Platform",
    status: "ARCHIVED",
    stack: ["Django", "SQL", "Admin Console"],
    desc: "Django-based platform featuring automated inventory management, ingredient e-commerce workflows, and a centralized admin dashboard.",
    img: "/Bhushan_Kumbhar_Portfolio/projects/flavorvault.png",
    github: "https://github.com/Bhushan-3000/FLAVORVAULT",
    live: "#",
  },
];

const EXPERIENCE = [
  {
    pid: "PROC_2026",
    title: "Cloud Engineer Intern",
    org: "CoreXtech IT Services Pvt. Ltd. (Remote)",
    date: "Mar 2026 — Jun 2026",
    badge: "CLOUD OPS",
    bullets: [
      "Provisioned and managed AWS cloud infrastructure spanning compute, storage, VPC networking, load balancing, and Auto Scaling.",
      "Hardened access control by implementing least-privilege IAM policies, Security Groups, and key-based SSH configurations.",
      "Supported backup automation, disaster recovery workflows, cloud cost/resource optimization, and core DevOps tasks.",
      "Collaborated remotely with DevOps engineers to deliver assigned cloud infrastructure projects on schedule.",
    ],
  },
  {
    pid: "PROC_2024",
    title: "Web Development Intern",
    org: "Oasis Infobyte, OctaNet Services, Bharat Intern",
    date: "2024",
    badge: "STAR PERFORMER (AICTE)",
    bullets: [
      "Engineered responsive web deployments using HTML, CSS, JS, and Bootstrap.",
      "Collaborated in real-world Git workflows, CI/CD-ready structures, and UI optimization.",
      "Integrated frontend interfaces with foundational backend services.",
    ],
  },
  {
    pid: "PROC_2023",
    title: "Social Media Intern",
    org: "MES Garware College of Commerce",
    date: "2023 — 2024",
    badge: "COMPLETED",
    bullets: [
      "Managed digital content pipelines and event media operations.",
      "Analyzed engagement telemetry to optimize reach and audience metrics.",
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: "AWS re/Start Graduate – Amazon Web Services",
    tag: "AWS CLOUD",
    img: "/Bhushan_Kumbhar_Portfolio/certs/aws-restart.png",
    verifyUrl:
      "https://www.credly.com/badges/cb5eb60a-22ee-4ab0-be34-66bf99ab7c97/public_url",
    isBadge: true, // Prevents cropping by using object-contain + padding
  },
  {
    title: "Azure Fundamentals (AZ-900) - Microsoft Learning & FICE",
    tag: "CLOUD",
    img: "/Bhushan_Kumbhar_Portfolio/certs/Azure.png",
  },
  {
    title: "Tata - Cybersecurity Analyst Job Simulation",
    tag: "SECURITY",
    img: "/Bhushan_Kumbhar_Portfolio/certs/tata.png",
  },
  {
    title: "Deloitte Australia Cyber Job Simulation – Forage",
    tag: "SECURITY",
    img: "/Bhushan_Kumbhar_Portfolio/certs/deloitte.png",
  },
  {
    title: "Data Analytics & Visualization – 30-hour Course",
    tag: "ANALYTICS",
    img: "/Bhushan_Kumbhar_Portfolio/certs/data.png",
  },
  {
    title: "UI/UX Design & 3D Modelling Workshop",
    tag: "DESIGN",
    img: "/Bhushan_Kumbhar_Portfolio/certs/uiux.jpg",
  },
  {
    title: "Digital Marketing – 30-hour Course",
    tag: "DIGITAL",
    img: "/Bhushan_Kumbhar_Portfolio/certs/dm.jpg",
  },
];

/* ---------- Interactive Terminal Component ---------- */
function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      out: "Bhushan Kumbhar | Cloud & DevOps Engineer (Pune, IN)",
      color: "text-slate-300",
    },
    {
      cmd: "kubectl get nodes",
      out: "aws-ec2-prod: READY | corextech-ops: COMPLETED | docker-engine: ACTIVE",
      color: "text-emerald-300",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleCommand = (e) => {
    e.preventDefault();
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    let out = "";
    let color = "text-slate-300";

    switch (trimmed) {
      case "help":
        out =
          "Commands: whoami, skills, projects, certs, experience, contact, resume, clear";
        color = "text-cyan-300";
        break;
      case "whoami":
        out =
          "Bhushan Kumbhar | MCA (Cloud Computing) | Ex-Cloud Engineer Intern @ CoreXtech IT Services";
        break;
      case "skills":
        out = "Routing to 03.tech_stack... [AWS, Docker, K8s, CI/CD, Linux, IAM]";
        color = "text-emerald-300";
        scrollToSection("skills");
        break;
      case "projects":
        out = "Routing to 04.deployments... [4 nodes found]";
        color = "text-emerald-300";
        scrollToSection("projects");
        break;
      case "certs":
        out =
          "Routing to 05.certs... [AWS re/Start Graduate + Microsoft AZ-900 Verified + 5 more]";
        color = "text-emerald-300";
        scrollToSection("certifications");
        break;
      case "experience":
        out = "Routing to 06.logs... [Latest: CoreXtech IT Services Pvt. Ltd.]";
        color = "text-emerald-300";
        scrollToSection("experience");
        break;
      case "contact":
        out = "Routing to 07.ssh_connect... [bhushan.kumbhar20@gmail.com]";
        color = "text-cyan-300";
        scrollToSection("contact");
        break;
      case "resume":
        out = "Opening /Bhushan_Kumbhar_Portfolio/resume.pdf ...";
        color = "text-amber-300";
        window.open("/Bhushan_Kumbhar_Portfolio/resume.pdf", "_blank");
        break;
      default:
        out = `Command not found: '${trimmed}'. Type 'help' for available commands.`;
        color = "text-rose-400";
    }

    setHistory((prev) => [...prev, { cmd: trimmed, out, color }]);
    setInput("");
  };

  return (
    <div className="rounded-xl bg-[#0a0f1c] border border-cyan-500/30 shadow-[0_0_40px_rgba(0,0,0,0.6)] overflow-hidden">
      {/* Terminal Top Bar */}
      <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <div className="font-mono text-[11px] text-slate-400">
          bhushan@devops-node:~ (interactive)
        </div>
        <FaTerminal className="text-slate-500 text-xs" />
      </div>

      {/* Output Stream */}
      <div className="p-5 font-mono text-xs h-56 overflow-y-auto space-y-3 terminal-scroll">
        <div className="text-slate-500">
          Welcome to CloudOps Shell v2.6. Type{" "}
          <span className="text-cyan-400">help</span> to navigate.
        </div>

        {history.map((item, idx) => (
          <div key={idx}>
            <div>
              <span className="text-emerald-400">➜</span>{" "}
              <span className="text-cyan-400">~</span>{" "}
              <span className="text-white">{item.cmd}</span>
            </div>
            <div className={`mt-1 pl-4 leading-relaxed ${item.color}`}>
              {item.out}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Command Input */}
      <form
        onSubmit={handleCommand}
        className="px-5 py-3 bg-slate-950/60 border-t border-slate-800/80 flex items-center gap-2 font-mono text-xs"
      >
        <span className="text-emerald-400">➜</span>
        <span className="text-cyan-400">~</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help', 'skills', 'experience'..."
          className="flex-1 bg-transparent text-white placeholder-slate-600 focus:outline-none"
          aria-label="Terminal command input"
        />
      </form>
    </div>
  );
}

/* ---------- Navbar Component ---------- */
function Nav({ active, setOpen, open, onProfileClick }) {
  return (
    <header className="fixed w-full z-50 top-0 left-0 bg-[#030712]/80 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onProfileClick}
            className="relative group focus:outline-none cursor-pointer"
            title="View full profile photo"
            aria-label="View full profile photo"
          >
            <img
              src={profileImg}
              alt="Bhushan Kumbhar"
              className="w-10 h-10 rounded-lg border border-cyan-500/50 object-cover group-hover:border-cyan-400 group-hover:scale-105 transition"
            />
            <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-400 border-2 border-[#030712] rounded-full animate-pulse" />
          </button>
          <a href="#home">
            <div className="text-slate-100 font-mono font-bold text-sm tracking-wide">
              BHUSHAN_KUMBHAR
            </div>
            <div className="text-[11px] font-mono text-cyan-400/80">
              cloud-ops@ap-south-1
            </div>
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 font-mono text-xs">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`px-3 py-1.5 rounded border transition ${
                active === n.id
                  ? "text-cyan-300 bg-cyan-500/10 border-cyan-500/40"
                  : "text-slate-400 border-transparent hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              {n.label}
            </a>
          ))}
          <a
            href="/Bhushan_Kumbhar_Portfolio/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="ml-3 px-4 py-1.5 rounded bg-cyan-500/10 border border-cyan-400/50 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 font-semibold transition flex items-center gap-2"
          >
            <FaDownload /> pull_resume.pdf
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen((s) => !s)}
          className="lg:hidden p-2 rounded border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
          aria-label="menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}

/* ---------- Main App ---------- */
export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { root: null, rootMargin: "-30% 0px -50% 0px", threshold: 0 }
    );

    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onRoute = () => setOpen(false);
    window.addEventListener("hashchange", onRoute);
    return () => window.removeEventListener("hashchange", onRoute);
  }, [open]);

  // Close lightbox modal with Escape key
  useEffect(() => {
    if (!showProfileModal) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowProfileModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showProfileModal]);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      {/* Blueprint Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-25 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <Nav
        active={active}
        setOpen={setOpen}
        open={open}
        onProfileClick={() => setShowProfileModal(true)}
      />

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden fixed top-[65px] left-0 right-0 z-40 bg-[#030712]/95 backdrop-blur-lg border-b border-cyan-500/20"
          >
            <div className="flex flex-col p-4 gap-2 font-mono text-sm">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="py-2 px-3 rounded text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-300"
                >
                  {n.label}
                </a>
              ))}
              <a
                href="/Bhushan_Kumbhar_Portfolio/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-2 py-2 px-3 rounded border border-cyan-500/40 text-cyan-300 text-center"
              >
                $ pull_resume.pdf
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO: CLOUD COMMAND CENTER */}
      <section id="home" className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Command Prompt Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              SYS.STATUS: OPERATIONAL // CLOUD &amp; DEVOPS
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
              Architecting{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                Scalable Cloud
              </span>{" "}
              &amp; Resilient Pipelines.
            </h1>

            <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-8">
              I'm <strong className="text-white">Bhushan Kumbhar</strong> — a Cloud
              Computing &amp; DevOps engineer focused on containerization, CI/CD
              automation, Linux systems, and cloud-native infrastructure on AWS,
              GCP, and Azure.
            </p>

            <div className="flex flex-wrap gap-4 font-mono text-sm">
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition flex items-center gap-2 shadow-[0_0_25px_rgba(34,211,238,0.3)]"
              >
                <FaServer /> inspect_deployments()
              </a>
              <a
                href="/Bhushan_Kumbhar_Portfolio/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-cyan-300 transition flex items-center gap-2"
              >
                <FaDownload /> resume.pdf
              </a>
            </div>
          </motion.div>

          {/* Right Live Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <InteractiveTerminal />
          </motion.div>
        </div>
      </section>

      {/* ABOUT & CLUSTER INFO */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-cyan-400 text-sm">02 //</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Cluster Info &amp; Education
          </h2>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Operator Identity Portrait Card */}
          <div className="rounded-xl bg-[#0a0f1c]/90 border border-slate-800 p-6 hover:border-cyan-500/40 transition flex flex-col items-center text-center">
            <div className="font-mono text-[11px] text-cyan-400 mb-4 self-start">
              // OPERATOR_ID: BK-01
            </div>
            <button
              onClick={() => setShowProfileModal(true)}
              className="relative group mb-4 focus:outline-none cursor-pointer"
              aria-label="Expand profile image"
            >
              <img
                src={profileImg}
                alt="Bhushan Kumbhar"
                className="w-36 h-36 rounded-2xl object-cover border-2 border-cyan-500/40 group-hover:border-cyan-400 transition shadow-[0_0_30px_rgba(34,211,238,0.15)]"
              />
              <span className="absolute inset-0 rounded-2xl bg-slate-950/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center font-mono text-xs text-cyan-200">
                [expand_img]
              </span>
            </button>
            <h3 className="text-lg font-bold text-white">Bhushan Kumbhar</h3>
            <p className="font-mono text-xs text-emerald-400 mt-1">
              Cloud &amp; DevOps Engineer
            </p>
            <p className="font-mono text-[11px] text-slate-500 mt-1">
              REGION: ap-south-1 (Pune, IN)
            </p>
          </div>

          <div className="rounded-xl bg-[#0a0f1c]/90 border border-slate-800 p-7 hover:border-cyan-500/40 transition">
            <div className="font-mono text-xs text-cyan-400 mb-3">
              // OVERVIEW.MD
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              I am a Cloud Computing &amp; DevOps engineer based in Pune,
              India. I bridge infrastructure reliability with software
              automation—designing AWS cloud environments, hardening IAM and
              networking, containerizing workloads, and setting up automated
              deployment pipelines.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              My background in full-stack development helps me understand what
              applications need in production—from monitoring and log analysis
              to secure networking, disaster recovery, and scalable hosting.
            </p>
          </div>

          <div className="rounded-xl bg-[#0a0f1c]/90 border border-slate-800 p-7 hover:border-cyan-500/40 transition space-y-5">
            <div className="font-mono text-xs text-emerald-400">
              // EDUCATION_REGISTRY
            </div>
            <div className="border-l-2 border-cyan-500 pl-4">
              <div className="flex justify-between items-start gap-2">
                <h3 className="font-bold text-white">MCA — Cloud Computing</h3>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  PURSUING
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-1">
                Seamedu — Ajeenkya DY Patil University, Pune
              </p>
            </div>
            <div className="border-l-2 border-slate-600 pl-4">
              <div className="flex justify-between items-start gap-2">
                <h3 className="font-bold text-white">BBA - CA</h3>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                  GRADUATED
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-1">
                MES Garware College of Commerce (SPPU)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK / INFRASTRUCTURE */}
      <section id="skills" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-cyan-400 text-sm">03 //</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Infrastructure &amp; DevOps Stack
          </h2>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INFRA_SKILLS.map((group) => (
            <motion.div
              key={group.category}
              whileHover={{ y: -4 }}
              className="rounded-xl bg-[#0a0f1c] border border-slate-800 p-6 hover:border-cyan-500/40 transition"
            >
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-slate-200">
                  <span className="text-base">{group.icon}</span>
                  {group.category}
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10">
                  {group.status}
                </span>
              </div>

              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <span className="text-cyan-400/80 text-base">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DEPLOYMENTS / PROJECTS */}
      <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-cyan-400 text-sm">04 //</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Active Deployments &amp; Projects
          </h2>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl bg-[#0a0f1c] border border-slate-800 overflow-hidden hover:border-cyan-500/50 transition flex flex-col"
            >
              {/* Card Header */}
              <div className="px-5 py-3 bg-slate-900/70 border-b border-slate-800 flex items-center justify-between font-mono text-xs">
                <span className="text-cyan-400">{p.id}</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {p.status}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex gap-4 items-start mb-4">
                  <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-slate-900 border border-slate-700">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{p.title}</h3>
                    <div className="text-xs font-mono text-cyan-400/90 mt-0.5">
                      {p.subtitle}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-slate-900 border border-slate-700/80 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-800/80 font-mono text-xs">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 rounded bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 flex items-center justify-center gap-2 transition"
                  >
                    <FaGithub /> source_repo
                  </a>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 rounded bg-cyan-500/10 border border-cyan-500/40 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <FaGlobe /> endpoint
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-cyan-400 text-sm">05 //</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Verified Credentials
          </h2>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, i) => (
            <div
              key={i}
              className="group rounded-xl bg-[#0a0f1c] border border-slate-800 overflow-hidden hover:border-cyan-500/40 transition"
            >
              <div className="relative h-44 overflow-hidden bg-slate-900 flex items-center justify-center">
                <img
                  src={cert.img}
                  alt={cert.title}
                  className={`w-full h-full transition duration-300 group-hover:scale-105 ${
                    cert.isBadge ? "object-contain p-4" : "object-cover"
                  }`}
                />
                <span className="absolute top-3 right-3 font-mono text-[10px] px-2 py-0.5 rounded bg-[#030712]/80 border border-cyan-500/40 text-cyan-300">
                  {cert.tag}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-slate-200 leading-snug mb-3">
                  {cert.title}
                </h3>
                <a
                  href={cert.verifyUrl || cert.img}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-cyan-400 hover:underline inline-flex items-center gap-1"
                >
                  verify_cert →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE / SYSTEM LOGS */}
      <section id="experience" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-cyan-400 text-sm">06 //</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Execution Logs &amp; Experience
          </h2>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((e) => (
            <div
              key={e.pid}
              className="rounded-xl bg-[#0a0f1c] border border-slate-800 p-6 hover:border-emerald-500/40 transition"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800/80">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-emerald-400">
                      [{e.pid}]
                    </span>
                    <h3 className="text-lg font-bold text-white">{e.title}</h3>
                  </div>
                  <div className="text-sm text-slate-400 mt-1">{e.org}</div>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {e.badge}
                  </span>
                  <span className="text-slate-400">{e.date}</span>
                </div>
              </div>

              <ul className="space-y-2 text-sm text-slate-300 font-mono">
                {e.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-cyan-400 mt-0.5">$</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT / SSH CONNECT */}
      <section id="contact" className="py-20 px-6 max-w-4xl mx-auto">
        <div className="rounded-2xl bg-[#0a0f1c] border border-cyan-500/30 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="font-mono text-xs text-cyan-400 mb-3">
            07 // ESTABLISH_CONNECTION
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Deploy Together?
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8">
            Reach out for Cloud Computing roles, DevOps internships,
            infrastructure collaborations, or technical discussions.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 font-mono text-sm">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=bhushan.kumbhar20@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition flex items-center gap-2"
            >
              <FaEnvelope /> ssh mail@bhushan
            </a>
            <div className="flex gap-3">
              <a
                href="https://github.com/Bhushan-3000"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 transition"
                aria-label="GitHub"
              >
                <FaGithub className="text-xl" />
              </a>
              <a
                href="https://www.linkedin.com/in/bhushan-kumbhar-a639ab269/"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 transition"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-slate-800/80 text-center font-mono text-xs text-slate-500">
        <div>
          BHUSHAN_KUMBHAR © 2026 // INFRASTRUCTURE STATUS: ALL SYSTEMS NOMINAL
        </div>
      </footer>

      {/* PROFILE PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {showProfileModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowProfileModal(false)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full rounded-2xl bg-[#0a0f1c] border border-cyan-500/40 p-4 shadow-[0_0_50px_rgba(34,211,238,0.2)]"
            >
              <div className="flex items-center justify-between mb-3 font-mono text-xs text-cyan-400">
                <span>// operator_profile.jpg</span>
                <button
                  onClick={() => setShowProfileModal(false)}
                  className="text-slate-400 hover:text-white p-1 cursor-pointer"
                  aria-label="Close"
                >
                  <FaTimes />
                </button>
              </div>
              <img
                src={profileImg}
                alt="Bhushan Kumbhar"
                className="w-full aspect-square object-cover rounded-xl border border-slate-700"
              />
              <div className="mt-3 text-center">
                <div className="font-bold text-white">Bhushan Kumbhar</div>
                <div className="font-mono text-xs text-emerald-400">
                  MCA Cloud Computing • AWS / DevOps
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}