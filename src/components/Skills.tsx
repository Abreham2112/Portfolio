"use client";

import { Server, Database, ShieldCheck, GitBranch, Layout, Cpu } from "lucide-react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Backend & Core",
    icon: <Server className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
    skills: ["PHP", "Laravel", "Node.js", "Express.js"],
    color: "from-indigo-500/10 to-purple-500/10",
  },
  {
    title: "Frontend Frameworks",
    icon: <Layout className="w-6 h-6 text-pink-600 dark:text-pink-400" />,
    skills: ["React", "Inertia.js", "JavaScript (ES6+)", "Tailwind CSS"],
    color: "from-pink-500/10 to-rose-500/10",
  },
  {
    title: "Databases & Storage",
    icon: <Database className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis"],
    color: "from-emerald-500/10 to-teal-500/10",
  },
  {
    title: "Security & Architecture",
    icon: <ShieldCheck className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
    skills: ["JWT Authentication", "RESTful APIs", "MVC Design", "OAuth"],
    color: "from-amber-500/10 to-orange-500/10",
  },
  {
    title: "DevOps & Workflows",
    icon: <GitBranch className="w-6 h-6 text-sky-600 dark:text-sky-400" />,
    skills: ["Git & GitHub", "Docker", "Vercel Hosting", "Linux Shell"],
    color: "from-sky-500/10 to-blue-500/10",
  },
  {
    title: "Advanced Engineering",
    icon: <Cpu className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
    skills: ["Computer Science Theory", "Data Structures", "Algorithms", "System Design"],
    color: "from-violet-500/10 to-fuchsia-500/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
            Skills & Expertise
          </h2>
          <div className="w-12 h-1.5 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              variants={cardVariants}
              key={category.title}
              className={`p-8 rounded-3xl border border-zinc-200/60 dark:border-zinc-800/40 bg-white dark:bg-zinc-900/30 glass glow-card flex flex-col justify-between`}
            >
              <div>
                {/* Card Icon & Title Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shrink-0`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Bullet Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100/80 hover:bg-zinc-200/80 dark:bg-zinc-950/55 dark:hover:bg-zinc-900/80 text-zinc-600 dark:text-zinc-300 border border-zinc-200/20 dark:border-zinc-800/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
