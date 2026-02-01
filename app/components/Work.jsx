"use client";

import React from "react";
import { assets, workData } from "../../assets/assets";
import Image from "next/image";
import { motion } from "framer-motion";

/* ================= ANIMATIONS ================= */

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const buttonVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.08,
    boxShadow: "0 0 25px rgba(168, 85, 247, 0.6)",
  },
  tap: { scale: 0.95 },
};

/* ================= COMPONENT ================= */

const Work = ({ isDarkMode }) => {
  return (
    <section id="work" className="w-full px-[12%] py-16 scroll-mt-20">
      {/* Heading */}
      <motion.h4
        className="text-center mb-2 text-lg font-ovo-serif "
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        My Portfolio
      </motion.h4>

      <motion.h2
        initial={{ opacity: 0, y: -25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-5xl font-ovo-serif "
      >
        My Latest Work
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center max-w-2xl mx-auto mt-6 mb-16 font-ovo-serif "
      >
        Explore real-world projects showcasing my full-stack development skills.
      </motion.p>

      {/* PROJECT GRID */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-8">
        {workData.map((project, index) => (
          <motion.a
            key={index}
            href={project.link || "#"}
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.4 }}
            className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer"
            style={{
              backgroundImage: `url(${project.bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* DARK GRADIENT OVERLAY (FIX IMAGE VISIBILITY) */}
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />

            {/* CONTENT */}
            <div
              className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[88%]
              bg-[#14001f]/90 backdrop-blur-md rounded-xl px-5 py-4
              flex items-start justify-between gap-4
              transition-all duration-500 group-hover:bottom-7"
            >
              <div className="pr-2">
                <h3 className="text-base font-semibold text-white leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-white/70 mt-1 leading-snug">
                  {project.description}
                </p>
              </div>

              {/* SEND ICON — FIXED VISIBILITY */}
              <motion.div
                whileHover={{ rotate: 45, scale: 1.15 }}
                transition={{ duration: 0.25 }}
                className="min-w-9 h-9 rounded-full
                flex items-center justify-center
                border border-white/60
                bg-white/10
                text-white
                shadow-[0_0_15px_rgba(255,255,255,0.25)]
                group-hover:bg-lime-400 group-hover:text-black"
              >
                <Image
                  src={assets.send_icon}
                  alt="open project"
                  className="w-4 invert group-hover:invert-0"
                />
              </motion.div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* SHOW MORE BUTTON */}
      <motion.a
        href="#"
        variants={buttonVariants}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        transition={{ duration: 0.3 }}
        className={`mt-20 mx-auto w-max
        flex items-center gap-3
        px-10 py-4 rounded-full
        ${
          isDarkMode
            ? "bg-transparent border border-white text-white hover:bg-[#2a004a]"
            : "bg-black/80 text-white hover:bg-black"
        }`}
      >
        Show more
        <Image
          src={assets.right_arrow_bold}
          alt="arrow"
          className="w-4 invert"
        />
      </motion.a>
    </section>
  );
};

export default Work;
