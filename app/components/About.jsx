"use client";

import React from "react";
import Image from "next/image";
import { assets, infoList, toolsData } from "../../assets/assets";
import { motion } from "framer-motion";

const About = ({ isDarkMode }) => {
  return (
    <motion.section
      id="about"
      className="w-full px-[12%] py-16 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Heading */}
      <motion.h4
        className="text-center mb-2 text-lg font-ovo-serif `"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Introduction
      </motion.h4>
      <motion.h2
        className="text-center text-5xl font-ovo-serif mb-16"
        initial={{ opacity: 0, y: -25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>

      {/* Content */}
      <div className="flex w-full flex-col lg:flex-row items-center gap-20">
        {/* Image */}
        <motion.div
          className="w-full lg:w-[38%] flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative max-w-sm lg:max-w-md w-full">
            <Image
              src={assets.user_image}
              alt="Profile"
              priority
              className="w-full rounded-3xl object-cover shadow-xl transition duration-500 hover:-translate-y-2"
            />

            {/* Decorative border */}
            <span
              className={`absolute inset-0 rounded-3xl border-2 translate-x-4 translate-y-4 -z-10 ${
                isDarkMode ? "border-white/20" : "border-black/10"
              }`}
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.h3
            className={`text-2xl font-semibold mb-6 font-ovo-serif ${
              isDarkMode ? "text-purple-400" : "text-purple-700"
            }`}
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            My Journey
          </motion.h3>

          <motion.p
            className={`mb-5 leading-relaxed max-w-2xl ${
              isDarkMode ? "text-white/80" : "text-gray-700"
            }`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            I am a passionate <strong>Software Developer</strong> focused on
            building scalable, high-performance, and user-centric web
            applications. My journey began with curiosity about how modern
            applications work and evolved into a strong interest in full-stack
            development.
          </motion.p>

          <p
            className={`mb-5 leading-relaxed max-w-2xl ${
              isDarkMode ? "text-white/80" : "text-gray-700"
            }`}
          >
            I have hands-on experience with{" "}
            <strong>
              JavaScript, React, Next.js, Node.js, REST APIs, and databases
            </strong>
            , with a strong emphasis on clean architecture, reusable components,
            and performance optimization.
          </p>

          <p
            className={`mb-10 leading-relaxed max-w-2xl ${
              isDarkMode ? "text-white/80" : "text-gray-700"
            }`}
          >
            Beyond coding, I value clean code practices, version control, and
            collaborative development. I continuously explore new tools and
            frameworks to stay aligned with modern software standards and
            deliver meaningful digital experiences.
          </p>

          {/* Highlights */}
          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {infoList.map(({ icon, iconDark, title, description }, index) => (
              <motion.li
                key={index}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200 }}
                className={`border-[0.5px] rounded-xl p-6 cursor-pointer ${
                  isDarkMode
                    ? "border-white/30 hover:bg-[#2a004a80] hover:shadow-[4px_4px_0_#fff]"
                    : "border-gray-400 hover:bg-[#fcf4ff] hover:shadow-[4px_4px_0_#000]"
                }`}
              >
                <Image src={isDarkMode ? iconDark : icon} alt={title} />
                <h3
                  className={`my-4 font-semibold ${
                    isDarkMode ? "text-white" : "text-gray-700"
                  }`}
                >
                  {title}
                </h3>
                <p
                  className={`text-sm ${
                    isDarkMode ? "text-white/80" : "text-gray-600"
                  }`}
                >
                  {description}
                </p>
              </motion.li>
            ))}
          </motion.ul>

          {/* Tools */}
          <h4
            className={`mb-4 font-ovo-serif ${
              isDarkMode ? "text-white/80" : "text-gray-700"
            }`}
          >
            Tools & Technologies I Use
          </h4>

          <ul className="flex items-center gap-3 sm:gap-5 flex-wrap">
            {toolsData.map((tool, index) => (
              <motion.li
                key={index}
                whileHover={{ y: -4, scale: 1.1 }}
                className={`flex items-center justify-center w-12 sm:w-14 aspect-square border rounded-lg cursor-pointer ${
                  isDarkMode
                    ? "border-white/30 hover:bg-white/10"
                    : "border-gray-400 hover:bg-[#fcf4ff]"
                }`}
              >
                <Image src={tool} alt="Tool" className="w-5 sm:w-7" />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
