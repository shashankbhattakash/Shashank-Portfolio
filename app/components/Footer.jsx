"use client";

import React from "react";
import Image from "next/image";
import { assets } from "../../assets/assets";
import { motion } from "framer-motion";

/* ================= ICON ANIMATION ================= */

const iconVariants = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.25,
    y: -6,
    transition: { type: "spring", stiffness: 300 },
  },
  tap: { scale: 0.9 },
};

const Footer = ({ isDarkMode }) => {
  return (
    <footer className="mt-24">
      {/* TOP */}
      <div className="text-center mb-6">
        {/* TEXT LOGO */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="
            inline-block
            text-3xl sm:text-4xl
            font-ovo-serif font-semibold
            tracking-wide
            transition-all duration-300
            hover:-translate-y-0.5
          "
        >
          <span
            className={`
      text-2xl sm:text-3xl font-ovo-serif font-semibold tracking-wide
      transition-colors duration-300
      ${isDarkMode ? "text-white" : "text-black"}`}>
            Shashank
          </span>
          <span className="text-purple-500">.</span>
        </a>

        <div
          className={`w-max mx-auto flex items-center gap-2 text-sm ${
            isDarkMode ? "text-white/80" : "text-black/85"
          }`}
        >
          <Image
            src={isDarkMode ? assets.mail_icon_dark : assets.mail_icon}
            alt="email"
            className="w-5"
          />
          shashankbhattakash@gmail.com
        </div>
      </div>

      {/* DIVIDER */}
      <div
        className={`mx-[10%] mt-14 py-6 border-t ${
          isDarkMode ? "border-white/30" : "border-gray-300"
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* COPYRIGHT */}
          <p
            className={`text-sm ${
              isDarkMode ? "text-white/60" : "text-black/85"
            }`}
          >
            © 2025 Shashank Sharma. All rights reserved.
          </p>

          {/* SOCIAL ICONS */}
          <ul className="flex items-center gap-10">
            {/* INSTAGRAM */}
            <motion.li
              variants={iconVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
            >
              <a
                href="https://www.instagram.com/shashankbhatt_9311"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={assets.instagram_icon}
                  alt="Instagram"
                  className="w-10"
                />
              </a>
            </motion.li>

            {/* GITHUB */}
            <motion.li
              variants={iconVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
            >
              <a
                href="https://github.com/shashankbhattakash"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={assets.github_icon}
                  alt="GitHub"
                  className={`w-8 transition ${isDarkMode ? "invert" : ""}`}
                />
              </a>
            </motion.li>

            {/* LINKEDIN */}
            <motion.li
              variants={iconVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
            >
              <a
                href="https://linkedin.com/in/shashank-sharma-84b5ba31b"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={assets.linkedin_icon}
                  alt="LinkedIn"
                  className="w-8"
                />
              </a>
            </motion.li>

            {/* TWITTER */}
            <motion.li
              variants={iconVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
            >
              <a
                href="https://twitter.com/@SHASHANK_9311"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={assets.twitter_icon}
                  alt="Twitter"
                  className={`w-8 transition ${isDarkMode ? "invert" : ""}`}
                />
              </a>
            </motion.li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
