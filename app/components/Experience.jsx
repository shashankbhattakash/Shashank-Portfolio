"use client";

import React from "react";
import { motion } from "framer-motion";

/* ================= EXPERIENCE DATA ================= */

const experienceData = [
  {
    role: "Full Stack Web Developer",
    company: "Kaleidonex LLP",
    companyUrl: "https://kaleidonex.com",
    duration: "2023 – Present",
    location: "Jaipur, India",
    icon: "💻",
    points: [
      "Worked as a Full Stack Web Developer, responsible for designing, developing, and maintaining scalable web applications.",
      "Built dynamic and responsive user interfaces using React and Next.js following modern UI/UX principles.",
      "Developed backend services and RESTful APIs using Node.js and Express for seamless frontend-backend integration.",
      "Implemented secure authentication and authorization mechanisms, including protected routes and role-based access.",
      "Optimized application performance by improving API response times and reducing unnecessary re-renders.",
      "Integrated third-party APIs and managed asynchronous data flows efficiently.",
      "Collaborated with designers, backend engineers, and project managers in an Agile development environment.",
      "Handled version control, code reviews, and deployments using Git and GitHub.",
    ],
    techStack: [
      "React",
      "Next.js",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
      "Git",
      "GitHub",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Startup Project",
    companyUrl: "#",
    duration: "2022 – 2023",
    location: "Remote, India",
    icon: "🎨",
    points: [
      "Worked as a Frontend Developer Intern focusing on building clean and responsive user interfaces.",
      "Converted Figma and design mockups into pixel-perfect, mobile-friendly web pages.",
      "Developed reusable React components to improve development speed and maintainability.",
      "Improved website accessibility, responsiveness, and cross-browser compatibility.",
      "Integrated frontend components with backend APIs and handled API data rendering.",
      "Debugged UI issues and optimized frontend performance.",
      "Collaborated with mentors and senior developers to follow best coding practices.",
    ],
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Git",
      "Figma",
    ],
  },
];

/* ================= ANIMATION VARIANTS ================= */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const iconVariants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: { type: "spring", stiffness: 200 },
  },
};

const techVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

/* ================= COMPONENT ================= */

const Experience = ({ isDarkMode }) => {
  return (
    <motion.section
      id="experience"
      className="w-full px-[12%] py-10 scroll-mt-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      {/* Heading */}
      <motion.h4
        variants={itemVariants}
        className="text-center mb-2 text-lg font-ovo-serif"
      >
        Experience
      </motion.h4>

      <motion.h2
        variants={itemVariants}
        className="text-center text-5xl font-ovo-serif"
      >
        Professional Journey
      </motion.h2>

      <div className="relative max-w-4xl mx-auto mt-16">
        {/* Timeline Line */}
        <div
          className={`absolute left-5 top-0 h-full w-0.75 ${
            isDarkMode ? "bg-white/30" : "bg-black/20"
          }`}
        />

        <motion.div className="space-y-12" variants={containerVariants}>
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative pl-14"
            >
              {/* Timeline Icon */}
              <motion.div
                variants={iconVariants}
                className={`absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                  isDarkMode ? "bg-white text-black" : "bg-black text-white"
                }`}
              >
                {exp.icon}
              </motion.div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`border-[0.5px] rounded-xl p-6 transition duration-500 ${
                  isDarkMode
                    ? "border-white/30 hover:bg-[#2a004a] hover:shadow-[4px_4px_0_#fff]"
                    : "border-gray-400 bg-white hover:bg-[#fcf4ff] hover:shadow-[4px_4px_0_#000]"
                }`}
              >
                <h3
                  className={`text-xl font-semibold ${
                    isDarkMode ? "text-white" : "text-gray-800"
                  }`}
                >
                  {exp.role}
                </h3>

                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium block mt-1 hover:underline"
                >
                  {exp.company}
                </a>

                <p
                  className={`text-sm mt-1 ${
                    isDarkMode ? "text-white/70" : "text-gray-500"
                  }`}
                >
                  {exp.duration} • {exp.location}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.points.map((point, i) => (
                    <li
                      key={i}
                      className={`text-sm leading-6 ${
                        isDarkMode ? "text-white/80" : "text-gray-600"
                      }`}
                    >
                      ▹ {point}
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mt-5">
                  <p
                    className={`text-sm font-semibold mb-2 ${
                      isDarkMode ? "text-white" : "text-gray-700"
                    }`}
                  >
                    Tech Stack:
                  </p>

                  <motion.div
                    className="flex flex-wrap gap-2"
                    variants={containerVariants}
                  >
                    {exp.techStack.map((tech, i) => (
                      <motion.span
                        key={i}
                        variants={techVariants}
                        whileHover={{ y: -5, scale: 1.08 }}
                        className={`text-xs px-3 py-1 rounded-full border cursor-pointer transition-all duration-300 ${
                          isDarkMode
                            ? "border-white/40 text-white/80 hover:bg-white hover:text-black hover:shadow-[0_6px_20px_rgba(255,255,255,0.35)]"
                            : "border-gray-400 text-gray-700 hover:bg-black hover:text-white hover:shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
                        }`}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Experience;
