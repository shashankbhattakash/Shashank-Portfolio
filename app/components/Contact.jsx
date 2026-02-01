"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { assets } from "../../assets/assets";

const contactInfo = [
  {
    title: "Email",
    value: "shashankbhattakash@gmail.com",
    link: "mailto:shashankbhattakash@gmail.com",
    icon: assets.mail_icon,
  },
  {
    title: "Phone",
    value: "+91 9335892471",
    link: "tel:+919335892471",
    icon: assets.phone_icon,
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/shashank-sharma",
    link: "https://linkedin.com/in/shashank-sharma-84b5ba31b",
    icon: assets.linkedin_icon, // 🔵 keep original
  },
  {
    title: "GitHub",
    value: "github.com/shashankbhattakash",
    link: "https://github.com/shashankbhattakash",
    icon: assets.github_icon,
  },
];

const Contact = ({ isDarkMode }) => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");

    const formData = new FormData(event.target);
    formData.append("access_key", "fe05aa23-155f-4ebc-b9c4-7c5db5c860e6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message sent successfully ✅");
      event.target.reset();
    } else {
      setResult("Something went wrong ❌");
    }
  };

  return (
    <motion.section
      id="contact"
      className={`w-full px-[12%] py-10 scroll-mt-20 ${
        isDarkMode
          ? ""
          : 'bg-[url("/footer-bg-color.png")] bg-no-repeat bg-center bg-size-[90%_auto]'
      }`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Heading */}
      <h4 className="text-center mb-2 text-lg font-ovo-serif">
        Get In Touch
      </h4>
      <h2 className="text-center text-5xl font-ovo-serif">
        Connect With Me
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-5 mb-16 font-ovo-serif">
        I'd love to hear from you! If you have any questions, comments, or
        feedback, please use the form below.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {/* CONTACT INFO */}
        <div className="flex flex-col gap-6">
          {contactInfo.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group flex gap-5 p-6 rounded-2xl border-[0.5px] transition duration-500 ${
                isDarkMode
                  ? "border-white/30 bg-[#11001f] hover:bg-[#2a004a80] hover:shadow-[4px_4px_0_#fff]"
                  : "border-gray-400 bg-white hover:bg-[#fcf4ff] hover:shadow-[4px_4px_0_#000]"
              }`}
            >
              {/* ICON */}
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center transition ${
                  isDarkMode ? "bg-white/10" : "bg-black/5"
                }`}
              >
                <Image
                  src={item.icon}
                  alt={item.title}
                  className={`w-7 transition ${
                    isDarkMode && item.title !== "LinkedIn"
                      ? "invert opacity-90"
                      : ""
                  }`}
                />
              </div>

              {/* TEXT */}
              <div>
                <h3
                  className={`font-semibold ${
                    isDarkMode ? "text-white" : "text-gray-700"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`text-sm font-medium break-all transition ${
                    isDarkMode
                      ? "text-blue-400 group-hover:text-blue-300"
                      : "text-blue-600 group-hover:text-blue-800"
                  }`}
                >
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* FORM */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`border-[0.5px] rounded-2xl p-8 ${
            isDarkMode
              ? "border-white/30 bg-[#11001f]"
              : "border-gray-400 bg-white"
          }`}
        >
          <form onSubmit={onSubmit} className="flex flex-col gap-6">
            <Input label="Name" name="name" type="text" isDarkMode={isDarkMode} />
            <Input
              label="Email"
              name="email"
              type="email"
              isDarkMode={isDarkMode}
            />

            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea
                name="message"
                rows={6}
                required
                className={`w-full mt-2 p-4 rounded-md border-[0.5px] outline-none transition ${
                  isDarkMode
                    ? "bg-[#2a004a30] border-white/90 text-white"
                    : "bg-white border-gray-400 text-black"
                }`}
              />
            </div>

            <button
              type="submit"
              className={`py-3 px-8 w-max mx-auto flex items-center gap-2 rounded-full transition duration-500 ${
                isDarkMode
                  ? "bg-transparent border border-white text-white hover:bg-[#2a004a]"
                  : "bg-black/80 text-white hover:bg-black"
              }`}
            >
              Submit now
              <Image src={assets.right_arrow_white} alt="" className="w-4" />
            </button>

            <p className="text-center text-sm mt-2">{result}</p>
          </form>
        </motion.div>
      </div>
    </motion.section>
  );
};

/* INPUT COMPONENT */
const Input = ({ label, name, type, isDarkMode }) => (
  <div>
    <label className="text-sm font-medium">{label}</label>
    <input
      type={type}
      name={name}
      required
      placeholder={`Enter your ${label.toLowerCase()}`}
      className={`w-full mt-2 p-3 rounded-md border-[0.5px] outline-none transition
        ${
          isDarkMode
            ? "bg-[#2a004a30] border-white/90 text-white placeholder-white/50"
            : "bg-white border-gray-400 text-black placeholder-gray-400"
        }`}
    />
  </div>
);


export default Contact;
