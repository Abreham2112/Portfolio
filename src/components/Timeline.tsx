"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Briefcase, Award } from "lucide-react";

const milestones = [
  {
    year: "2025",
    title: "Computer Science Graduate",
    subtitle: "University Graduation",
    description: "Completed my Bachelor of Science in Computer Science. Focused on Software Engineering, System Architecture, Database Design, and Advanced Web Applications.",
    icon: <GraduationCap className="w-5 h-5 text-white" />,
    iconBg: "bg-indigo-600 dark:bg-indigo-500",
  },
  {
    year: "2024",
    title: "Full-Stack Project Developer",
    subtitle: "Academic Projects & Freelance",
    description: "Built several web portals using Laravel, React, and Inertia.js. Standardized MVC design and implemented responsive layouts. Engineered secure JWT authentication mechanisms and RESTful web interfaces.",
    icon: <Briefcase className="w-5 h-5 text-white" />,
    iconBg: "bg-pink-600 dark:bg-pink-500",
  },
  {
    year: "2023",
    title: "Backend API Specialist",
    subtitle: "Custom Node.js/Express Integrations",
    description: "Designed secure JSON Web Token (JWT) authorized API gateways. Connected Express.js backends to MongoDB and MySQL databases. Designed efficient querying models and transaction schemas.",
    icon: <Award className="w-5 h-5 text-white" />,
    iconBg: "bg-amber-600 dark:bg-amber-500",
  },
  {
    year: "2022",
    title: "Entering Web Engineering",
    subtitle: "Self-Study & Foundation Development",
    description: "Mastered core algorithms, PHP OOP principles, standard JavaScript (ES6+), and code versioning using Git/GitHub. Began creating dynamic databases using relational schemas.",
    icon: <Calendar className="w-5 h-5 text-white" />,
    iconBg: "bg-emerald-600 dark:bg-emerald-500",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 px-6 relative overflow-hidden bg-zinc-50/50 dark:bg-zinc-950/20">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
            My Journey
          </h2>
          <div className="w-12 h-1.5 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
        </div>

        {/* Timeline Path Line Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l-2 border-zinc-200 dark:border-zinc-800 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12"
        >
          {milestones.map((item, index) => (
            <motion.div
              variants={itemVariants}
              key={index}
              className="relative group"
            >
              {/* Floating Glowing Node Icon */}
              <div className={`absolute -left-[49px] md:-left-[57px] top-1.5 w-10 h-10 rounded-full ${item.iconBg} flex items-center justify-center border-4 border-background shadow-lg shadow-indigo-500/10 transition-transform duration-300 group-hover:scale-110`}>
                {item.icon}
              </div>

              {/* Card Container */}
              <div className="p-6 md:p-8 rounded-3xl border border-zinc-200/60 dark:border-zinc-800/40 bg-white dark:bg-zinc-900/30 glass glow-card transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5">
                
                {/* Year Badge */}
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100/35 dark:border-indigo-900/40 mb-3">
                  {item.year}
                </span>

                {/* Milestone Details */}
                <h3 className="text-xl font-bold tracking-tight mb-1 text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 mb-4">
                  {item.subtitle}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
