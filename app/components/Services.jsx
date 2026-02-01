"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { assets, serviceData } from "../../assets/assets";

const Services = ({ isDarkMode }) => {
  return (
    <motion.section
      id="services"
      className="w-full px-[12%] py-10 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Heading */}
      <motion.h4
        className="text-center mb-2 text-lg font-ovo-serif"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        What I offer
      </motion.h4>

      <motion.h2
        className="text-center text-5xl font-ovo-serif"
        initial={{ opacity: 0, y: -25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My Services
      </motion.h2>

      <motion.p
        className="text-center max-w-2xl mx-auto mt-5 mb-12 font-ovo-serif"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        I am a full-stack web developer from Jaipur, India with hands-on
        experience delivering modern, scalable, and user-friendly applications
        for real-world projects and organizations.
      </motion.p>

      {/* Services Grid */}
      <motion.div
        className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 my-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {serviceData.map(({ icon, title, description, link }, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{ y: -8, scale: 1.03 }}
            className={`border-[0.5px] rounded-lg px-8 py-12 cursor-pointer transition duration-500 ${
              isDarkMode
                ? "bg-transparent border-white/30 text-white hover:bg-[#2a004a] hover:shadow-[4px_4px_0_#fff]"
                : "bg-white border-gray-400 text-gray-700 hover:bg-[#fcf4ff] hover:shadow-[4px_4px_0_#000]"
            }`}
          >
            <Image src={icon} alt={title} className="w-10" />

            <h3
              className={`text-lg my-4 font-semibold ${
                isDarkMode ? "text-white" : "text-gray-700"
              }`}
            >
              {title}
            </h3>

            <p
              className={`text-sm leading-5 ${
                isDarkMode ? "text-white/80" : "text-gray-600"
              }`}
            >
              {description}
            </p>

            <a
              href={link}
              className={`flex items-center gap-2 text-sm mt-5 font-medium ${
                isDarkMode
                  ? "text-purple-300 hover:text-purple-200"
                  : "text-purple-700 hover:text-purple-900"
              }`}
            >
              Read more
              <Image src={assets.right_arrow} alt="arrow" className="w-4" />
            </a>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Services;
