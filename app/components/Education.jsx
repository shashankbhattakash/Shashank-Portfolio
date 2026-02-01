"use client";

import React from "react";
import { motion } from "framer-motion";

/* ================= EDUCATION DATA ================= */

const educationData = [
  {
    degree: "B.Tech in Computer Science",
    institute: "NIMS University",
    instituteUrl: "https://www.nimsuniversity.org",
    duration: "2022 – 2026",
    location: "Jaipur, Rajasthan",
    icon: "🎓",
    details: [
      "Pursuing Bachelor of Technology in Computer Science Engineering.",
      "Strong foundation in Data Structures, Algorithms, DBMS, and Web Technologies.",
      "Hands-on experience with full-stack development and real-world projects.",
    ],
    score: "CGPA: 8.85",
    subjects: [
      "Data Structures",
      "Algorithms",
      "DBMS",
      "Operating Systems",
      "Web Development",
    ],
  },
  {
    degree: "Senior Secondary (12th)",
    institute: "Subhash Smarak Inter College",
    instituteUrl: "#",
    duration: "2016 – 2017",
    location: "Kanpur, Uttar Pradesh",
    icon: "📘",
    details: [
      "Completed Higher Secondary education with Science stream.",
      "Focused on Mathematics and Computer fundamentals.",
    ],
    score: "Percentage: 82%",
    subjects: ["Mathematics", "Physics", "Computer Science"],
  },
  {
    degree: "Secondary (10th)",
    institute: "Shivaji Inter College",
    instituteUrl: "#",
    duration: "2014 – 2015",
    location: "Kanpur, Uttar Pradesh",
    icon: "📗",
    details: [
      "Completed Secondary School education with excellent academic performance.",
      "Developed early interest in computers and technology.",
    ],
    score: "Percentage: 85.86%",
    subjects: ["Mathematics", "Science", "Computer Basics"],
  },
];

/* ================= ANIMATION VARIANTS ================= */

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0 },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const iconVariants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: { type: "spring", stiffness: 260 },
  },
};

const chipVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

/* ================= COMPONENT ================= */

const Education = ({ isDarkMode }) => {
  return (
    <motion.section
      id="education"
      className="w-full px-[12%] py-10 scroll-mt-20"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {/* Heading */}
      <motion.h4
        variants={headingVariants}
        transition={{ duration: 0.5 }}
        className="text-center mb-2 text-lg font-ovo-serif"
      >
        Education
      </motion.h4>

      <motion.h2
        variants={headingVariants}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center text-5xl font-ovo-serif"
      >
        Academic Background
      </motion.h2>

      <div className="relative max-w-4xl mx-auto mt-16">
        {/* Timeline Line */}
        <div
          className={`absolute left-5 top-0 h-full w-0.5 ${
            isDarkMode ? "bg-white/30" : "bg-black/20"
          }`}
        />

        <motion.div className="space-y-14" variants={sectionVariants}>
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative pl-14"
            >
              {/* Timeline Icon */}
              <motion.div
                variants={iconVariants}
                whileHover={{ scale: 1.15, rotate: 6 }}
                className={`absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-md ${
                  isDarkMode ? "bg-white text-black" : "bg-black text-white"
                }`}
              >
                {edu.icon}
              </motion.div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35 }}
                className={`border-[0.5px] rounded-xl p-6 transition-all duration-500 ${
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
                  {edu.degree}
                </h3>

                <a
                  href={edu.instituteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium block mt-1 hover:underline"
                >
                  {edu.institute}
                </a>

                <p
                  className={`text-sm mt-1 ${
                    isDarkMode ? "text-white/70" : "text-gray-500"
                  }`}
                >
                  {edu.duration} • {edu.location}
                </p>

                <ul className="mt-4 space-y-2">
                  {edu.details.map((item, i) => (
                    <li
                      key={i}
                      className={`text-sm leading-6 ${
                        isDarkMode ? "text-white/80" : "text-gray-600"
                      }`}
                    >
                      ▹ {item}
                    </li>
                  ))}
                </ul>

                {/* Score */}
                <p
                  className={`mt-4 font-semibold ${
                    isDarkMode ? "text-purple-400" : "text-purple-700"
                  }`}
                >
                  {edu.score}
                </p>

                {/* Subjects */}
                <div className="mt-4">
                  <p
                    className={`text-sm font-semibold mb-2 ${
                      isDarkMode ? "text-white" : "text-gray-700"
                    }`}
                  >
                    Key Subjects:
                  </p>

                  <motion.div
                    className="flex flex-wrap gap-2"
                    variants={sectionVariants}
                  >
                    {edu.subjects.map((subject, i) => (
                      <motion.span
                        key={i}
                        variants={chipVariants}
                        whileHover={{ y: -4, scale: 1.07 }}
                        className={`text-xs px-3 py-1 rounded-full border cursor-pointer transition-all duration-300 ${
                          isDarkMode
                            ? "border-white/40 text-white/80 hover:bg-white hover:text-black"
                            : "border-gray-400 text-gray-700 hover:bg-black hover:text-white"
                        }`}
                      >
                        {subject}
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

export default Education;
