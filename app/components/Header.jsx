import React from "react";
import { assets } from "../../assets/assets";
import Image from "next/image";
import { motion } from "motion/react";

const Header = ({ isDarkMode }) => {
  return (
    <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="
    relative
    mx-auto
    mb-6
    w-28 h-28
    sm:w-32 sm:h-32
    md:w-36 md:h-36
    lg:w-50 lg:h-50
    rounded-full
    overflow-hidden
  "
      >
        <Image
          src={assets.profile_img}
          alt="Profile image"
          fill
          priority
          className="
      rounded-full
      object-cover
      object-top
      ring-2 ring-white/20
      shadow-lg
      transition-all duration-500
      hover:scale-105
      hover:shadow-2xl
    "
        />
      </motion.div>

      <motion.h3
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex item-end gap-2 text-xl md:text-2xl mb-3 font-ovo-serif"
      >
        Hii I'm Shashank Sharma{" "}
        <Image src={assets.hand_icon} alt="" className="w-6" />
      </motion.h3>
      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-3xl sm:text-6xl lg:text-[66px] font-ovo-serif"
      >
        Software Developer specializing in building scalable and user-friendly
        applications, based in India.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="max-w-2xl mx-auto font-ovo-serif"
      >
        I am a Software Engineer based in Jaipur, India, with 1 year of
        professional experience contributing to full-stack software development
        projects at companies such as Kaleidonex LLP.{" "}
      </motion.p>
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          href="#contact"
          className="px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2 font-ovo-serif"
        >
          Contact me{" "}
          <Image src={assets.right_arrow_white} alt="" className="w-4" />
        </motion.a>
        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          href="/sample-resume.pdf"
          download
          className={`px-10 py-3 border rounded-full flex items-center gap-2 font-ovo-serif ${
            isDarkMode
              ? "bg-white text-black border-black"
              : "bg-white text-black border-gray-500"
          }`}
        >
          My Resume
          <Image
            src={assets.download_icon}
            alt="download"
            className={`w-4 ${isDarkMode ? "invert" : ""}`}
          />
        </motion.a>
      </div>
    </div>
  );
};

export default Header;
