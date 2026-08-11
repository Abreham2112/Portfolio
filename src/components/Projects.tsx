"use client";

import { useState } from "react";
import { ExternalLink, X, Eye, Code, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GithubIcon } from "./BrandIcons";

interface Project {
  id: number;
  title: string;
  category: "Full-Stack" | "Backend APIs" | "Security & System";
  shortDesc: string;
  longDesc: string;
  tags: string[];
  features: string[];
  techDetails: string;
  github: string;
  demo?: string;
  gradient: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: "EduLink Portal",
    category: "Full-Stack",
    shortDesc: "A complete school portal system integrating role-based access controls and student dashboards.",
    longDesc: "EduLink is a secure academic management dashboard designed for schools. It connects a robust database structure containing student grades, courses, and timetables to a reactive frontend interface. It is fully validated and role-segregated.",
    tags: ["Laravel", "React", "Inertia.js", "MySQL", "Tailwind CSS"],
    features: [
      "Role-Based Dashboards (Admin, Faculty, Student)",
      "Dynamic Course Registration & Grade book tracking",
      "Inertia.js Single-Page Application fluid responsiveness",
      "Clean Relational MySQL database design"
    ],
    techDetails: "Uses Laravel multi-auth guard systems coupled with Inertia.js props rendering to bridge the gap between server MVC structures and dynamic React state updates.",
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-indigo-600 to-purple-600",
  },
  {
    id: 2,
    title: "NovaAuth Gateway",
    category: "Security & System",
    shortDesc: "A highly secure JWT authentication microservice designed to guard distributed backend architectures.",
    longDesc: "NovaAuth is a dedicated authorization microservice that implements secure token creation, cookie management, OAuth integrations, and automated token refresh cycles. It handles rate limiting and strict CORS access controls.",
    tags: ["Node.js", "Express.js", "MongoDB", "JWT", "Bcrypt"],
    features: [
      "Secure Token / Refresh-Token rotation flow",
      "HTTP-only cookie security headers to mitigate XSS",
      "Integrated Google/GitHub OAuth mechanisms",
      "IP-based API Rate Limiting protection layers"
    ],
    techDetails: "Written in Express.js, compiling JSON Web Tokens signed with RS256 algorithms, backed by MongoDB for tracking blacklist tokens during logouts.",
    github: "https://github.com",
    gradient: "from-pink-600 to-rose-600",
  },
  {
    id: 3,
    title: "Apex Store REST API",
    category: "Backend APIs",
    shortDesc: "High-performance e-commerce RESTful API engine supporting secure cart checkouts and inventories.",
    longDesc: "Apex Store is a scalable REST API powering e-commerce applications. It models a complex cart logic, database transactions for checkout validation, inventory locks, and reports structured JSON responses for client consumption.",
    tags: ["Node.js", "Express.js", "MySQL", "Sequelize ORM", "Redis"],
    features: [
      "Fully documented REST endpoints (Swagger/Postman)",
      "ACID database transactions to handle checkout inventory safety",
      "Redis memory-caching layers for catalog loading optimization",
      "Dynamic query filters and pagination support"
    ],
    techDetails: "Uses Sequelize ORM transactions to ensure order placements rollback if inventory counts fail. Redis caches queries to lower database load by 65%.",
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    id: 4,
    title: "Inertia Kanban Board",
    category: "Full-Stack",
    shortDesc: "Real-time task tracking platform featuring collaborative kanban boards and activity logs.",
    longDesc: "A real-time workspace system that helps dev teams organize sprints. Drag-and-drop boards sync instantly with database structures to ensure seamless collaboration.",
    tags: ["Laravel", "React", "Inertia.js", "Pusher WebSockets", "Redis"],
    features: [
      "Interactive Drag and Drop Kanban interfaces",
      "Real-time team updates via Pusher WebSockets integration",
      "Comprehensive system activity logs and audit trails",
      "Automated email summary reports scheduling"
    ],
    techDetails: "React Beautiful Dnd on the frontend handles drag animations, while Inertia controllers update database rows in Laravel, firing background broadcast events to channels.",
    github: "https://github.com",
    demo: "https://demo.com",
    gradient: "from-sky-600 to-blue-600",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<"All" | "Full-Stack" | "Backend APIs" | "Security & System">("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projectsData.filter((project) => {
    if (filter === "All") return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
            Featured Projects
          </h2>
          <div className="w-12 h-1.5 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {["All", "Full-Stack", "Backend APIs", "Security & System"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === cat
                  ? "bg-indigo-600 dark:bg-indigo-500 text-white dark:text-zinc-950 shadow-lg shadow-indigo-500/15"
                  : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer p-6 rounded-3xl border border-zinc-200/60 dark:border-zinc-800/40 bg-white dark:bg-zinc-900/30 glass glow-card flex flex-col justify-between"
              >
                <div>
                  {/* Decorative Project Header Banner */}
                  <div className={`w-full h-48 rounded-2xl bg-gradient-to-tr ${project.gradient} mb-6 flex items-center justify-center p-6 text-white overflow-hidden relative`}>
                    <div className="absolute inset-0 opacity-10 background-image-noise" />
                    <Code className="w-16 h-16 opacity-30 transform group-hover:scale-110 transition-transform duration-500" />
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/20 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight mb-2 text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                    {project.tags.slice(0, 3).map((t) => (
                      <span key={t} className="text-[10px] font-bold text-zinc-500 bg-zinc-100 dark:bg-zinc-950/65 px-2 py-1 rounded-md">
                        {t}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[10px] font-bold text-zinc-500 bg-zinc-100 dark:bg-zinc-950/65 px-2 py-1 rounded-md">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <span className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                    View Details <Eye className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal Popup overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl z-10 no-scrollbar"
            >
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-800 dark:hover:text-white transition-all"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title & Category */}
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-indigo-500 mb-2">
                {selectedProject.category}
              </span>
              <h3 className="text-3xl font-black tracking-tight mb-4 text-zinc-900 dark:text-zinc-100">
                {selectedProject.title}
              </h3>

              {/* Stack Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200/30 dark:border-zinc-800/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-6 text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm md:text-base">
                <p>{selectedProject.longDesc}</p>

                {/* Key Features */}
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-100 mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-3 bg-indigo-500 rounded-full" />
                    Key Features
                  </h4>
                  <ul className="list-disc list-inside pl-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                {/* Architecture Details */}
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-100 mb-3 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-indigo-500" />
                    System Architecture
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-4 rounded-2xl border border-zinc-200/40 dark:border-zinc-800/40">
                    {selectedProject.techDetails}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800/80">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 font-semibold text-sm flex items-center justify-center gap-2 text-zinc-800 dark:text-zinc-200 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub Code
                </a>
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-indigo-600 dark:bg-indigo-500 text-white dark:text-zinc-950 font-semibold rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-400 text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-500/10 dark:shadow-indigo-400/5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
