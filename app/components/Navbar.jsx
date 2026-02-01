"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { assets } from "../../assets/assets";

/* Base animated link style */
const linkBaseClass =
  "relative font-ovo-serif transition-all duration-300 ease-out \
   hover:-translate-y-[2px] \
   after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 \
   after:bg-current after:transition-all after:duration-300 hover:after:w-full";

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScroll, setIsScroll] = useState(false);
  const [activeLink, setActiveLink] = useState("top");
  const sideMenuRef = useRef(null);

  const openMenu = () => {
    if (sideMenuRef.current) {
      sideMenuRef.current.style.transform = "translateX(-16rem)";
    }
  };

  const closeMenu = () => {
    if (sideMenuRef.current) {
      sideMenuRef.current.style.transform = "translateX(16rem)";
    }
  };

  /* Scroll spy */
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const handleScroll = () => {
      const scrollPos = window.scrollY + 160;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollPos >= top && scrollPos < top + height) {
          setActiveLink(id);
        }
      });

      setIsScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id) =>
    `${linkBaseClass} ${
      activeLink === id ? "text-purple-600 dark:text-purple-400" : ""
    }`;

  return (
    <>
      {/* Background image */}
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] header-bg">
        <Image
          src={assets.header_bg_color}
          alt="header"
          className="w-full"
          priority
        />
      </div>

      <nav
        className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-all ${
          isScroll
            ? "bg-white/60 backdrop-blur-lg shadow-sm dark:bg-[#11001F]/70"
            : ""
        }`}
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveLink("top");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="mr-14 select-none cursor-pointer"
        >
          <span
            className={`
      text-2xl sm:text-3xl font-ovo-serif font-semibold tracking-wide
      transition-colors duration-300
      ${isDarkMode ? "text-white" : "text-black"}
      hover:text-purple-500
    `}
          >
            Shashank
            <span className="text-purple-500">.</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <ul
          className="
    hidden md:flex
    items-center
    gap-5 lg:gap-8
    whitespace-nowrap
    min-h-12
    rounded-full
    px-6 lg:px-12
    py-3
    border border-gray-300
    bg-white/70 backdrop-blur-md
    dark:border-white/20 dark:bg-transparent
  "
        >
          <li>
            <a
              href="#top"
              onClick={() => setActiveLink("top")}
              className={linkClass("top")}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              onClick={() => setActiveLink("about")}
              className={linkClass("about")}
            >
              About me
            </a>
          </li>
          <li>
            <a
              href="#education"
              onClick={() => setActiveLink("education")}
              className={linkClass("education")}
            >
              Education
            </a>
          </li>
          <li>
            <a
              href="#experience"
              onClick={() => setActiveLink("experience")}
              className={linkClass("experience")}
            >
              Experience
            </a>
          </li>
          <li>
            <a
              href="#services"
              onClick={() => setActiveLink("services")}
              className={linkClass("services")}
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#work"
              onClick={() => setActiveLink("work")}
              className={linkClass("work")}
            >
              My Work
            </a>
          </li>
          <li>
            <a
              href="#skills"
              onClick={() => setActiveLink("skills")}
              className={linkClass("skills")}
            >
              Skills
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={() => setActiveLink("contact")}
              className={linkClass("contact")}
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <button
            aria-label="Toggle dark mode"
            onClick={() => setIsDarkMode((prev) => !prev)}
          >
            <Image
              src={isDarkMode ? assets.sun_icon : assets.moon_icon}
              alt="theme"
              className="w-6 theme-icon transition-transform hover:rotate-12"
            />
          </button>

          {/* Contact button */}
          <a
            href="#contact"
            onClick={() => setActiveLink("contact")}
            className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-ovo-serif transition hover:-translate-y-0.5 hover:shadow-md"
          >
            Contact
            <Image
              src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon}
              alt="theme"
              className="w-3"
            />
          </a>

          {/* Mobile menu button */}
          <button className="block md:hidden ml-3" onClick={openMenu}>
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_black}
              alt="menu"
              className="w-6"
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <ul
          ref={sideMenuRef}
          className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 dark:bg-[#11001F] transition duration-500"
        >
          <div className="absolute right-6 top-6" onClick={closeMenu}>
            <Image
              src={isDarkMode ? assets.close_white : assets.close_black}
              alt="close"
              className="w-5 cursor-pointer"
            />
          </div>

          {[
            ["Home", "top"],
            ["About me", "about"],
            ["Experience", "experience"],
            ["Services", "services"],
            ["My Work", "work"],
            ["Skills", "skills"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => {
                  setActiveLink(id);
                  closeMenu();
                }}
                className={`${linkBaseClass} block ${
                  activeLink === id
                    ? "text-purple-600 dark:text-purple-400"
                    : ""
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
