"use client";

import React from "react";
import { motion } from "framer-motion";

/* ===================== DATA ===================== */

const skillsData = [
  {
    category: "Languages & Core Tech",
    icon: "💻",
    skills: [
      { name: "C++", level: "proficient" },
      { name: "Python", level: "proficient" },
      { name: "Java", level: "intermediate" },
      { name: "JavaScript (ES6+)", level: "proficient" },
      { name: "HTML5", level: "intermediate" },
      { name: "CSS3", level: "intermediate" },
      { name: "SQL", level: "intermediate" },
    ],
  },
  {
    category: "Frontend Development",
    icon: "🧩",
    skills: [
      { name: "React.js", level: "proficient" },
      { name: "Next.js", level: "proficient" },
      { name: "Tailwind CSS", level: "proficient" },
      { name: "Responsive Design", level: "proficient" },
      { name: "UI / UX Principles", level: "intermediate" },
    ],
  },
  {
    category: "Backend Development",
    icon: "🧠",
    skills: [
      { name: "Node.js", level: "intermediate" },
      { name: "Express.js", level: "intermediate" },
      { name: "REST APIs", level: "proficient" },
      { name: "JWT Auth", level: "intermediate" },
      { name: "Authentication & Authorization", level: "intermediate" },
      { name: "API Integration", level: "intermediate" },
    ],
  },
  {
    category: "Databases",
    icon: "🗄️",
    skills: [
      { name: "MongoDB", level: "intermediate" },
      { name: "Mongoose", level: "intermediate" },
      { name: "MySQL", level: "intermediate" },
      { name: "PostgreSQL", level: "familiar" },
      { name: "Database Design", level: "familiar" },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠️",
    skills: [
      { name: "Git", level: "proficient" },
      { name: "GitHub", level: "proficient" },
      { name: "Postman", level: "intermediate" },
      { name: "VS Code", level: "proficient" },
      { name: "Figma", level: "familiar" },
      { name: "AWS (Basics)", level: "exploring" },
      { name: "Chrome DevTools", level: "exploring" },
    ],
  },
  {
    category: "Other Skills",
    icon: "⚙️",
    skills: [
      { name: "Problem Solving", level: "proficient" },
      { name: "Debugging", level: "proficient" },
      { name: "Agile Development", level: "intermediate" },
      { name: "Clean Code Practices", level: "proficient" },
      { name: "Performance Optimization", level: "intermediate" },
    ],
  },
];

/* ===================== LEVEL STYLES ===================== */

const levelClasses = {
  proficient: `
    border-emerald-400 text-emerald-600
    hover:bg-emerald-500 hover:text-white
    hover:shadow-[0_8px_20px_rgba(16,185,129,0.35)]
    dark:border-emerald-300 dark:text-emerald-300
    dark:hover:bg-emerald-400 dark:hover:text-black
  `,
  intermediate: `
    border-blue-400 text-blue-600
    hover:bg-blue-500 hover:text-white
    hover:shadow-[0_8px_20px_rgba(59,130,246,0.35)]
    dark:border-blue-300 dark:text-blue-300
    dark:hover:bg-blue-400 dark:hover:text-black
  `,
  exploring: `
    border-purple-400 text-purple-600
    hover:bg-purple-500 hover:text-white
    hover:shadow-[0_8px_20px_rgba(139,92,246,0.35)]
    dark:border-purple-300 dark:text-purple-300
    dark:hover:bg-purple-400 dark:hover:text-black
  `,
  familiar: `
    border-amber-400 text-amber-600
    hover:bg-amber-500 hover:text-white
    hover:shadow-[0_8px_20px_rgba(245,158,11,0.35)]
    dark:border-amber-300 dark:text-amber-300
    dark:hover:bg-amber-400 dark:hover:text-black
  `,
};

/* ===================== ANIMATIONS ===================== */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const skillVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1 },
};

/* ===================== COMPONENT ===================== */

const Skills = ({ isDarkMode }) => {
  return (
    <motion.section
      id="skills"
      className="w-full px-[12%] py-10 scroll-mt-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      {/* Heading */}
      <motion.h4
        className="text-center mb-2 text-lg font-ovo-serif"
        variants={cardVariants}
      >
        My Skills
      </motion.h4>

      <motion.h2
        className="text-center text-5xl font-ovo-serif"
        variants={cardVariants}
      >
        Technical Expertise
      </motion.h2>

      {/* Legend */}
      <motion.div
        className="flex flex-wrap justify-center gap-6 mt-8 text-sm"
        variants={cardVariants}
      >
        <Legend color="bg-emerald-400" label="Proficient" />
        <Legend color="bg-blue-400" label="Intermediate" />
        <Legend color="bg-purple-400" label="Exploring" />
        <Legend color="bg-amber-400" label="Familiar" />
      </motion.div>

      {/* Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-6xl mx-auto"
        variants={containerVariants}
      >
        {skillsData.map((group, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className={`border-[0.5px] rounded-3xl p-8 transition duration-500 hover:-translate-y-2 ${
              isDarkMode
                ? "border-white/30 hover:bg-[#2a004a] hover:shadow-[4px_4px_0_#fff]"
                : "border-gray-400 bg-white hover:bg-[#fcf4ff] hover:shadow-[4px_4px_0_#000]"
            }`}
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl ${
                  isDarkMode
                    ? "bg-white/10 text-white"
                    : "bg-black/5 text-black"
                }`}
              >
                {group.icon}
              </div>
              <h3
                className={`text-2xl font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-800"
                }`}
              >
                {group.category}
              </h3>
            </div>

            {/* Skills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {group.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  variants={skillVariants}
                  whileHover={{ y: -6, scale: 1.08 }}
                  className={`text-sm px-4 py-2 rounded-xl border cursor-pointer transition-all duration-300
                    ${levelClasses[skill.level]}
                    ${isDarkMode ? "bg-white/5 backdrop-blur-sm" : "bg-transparent"}`}
                >
                  {skill.name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

/* ===================== LEGEND ===================== */

const Legend = ({ color, label }) => (
  <div className="flex items-center gap-2">
    <span className={`w-3 h-3 rounded-full ${color}`} />
    <span className="text-gray-600 dark:text-white/70">{label}</span>
  </div>
);

export default Skills;
