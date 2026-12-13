import React, { useEffect, useState, Fragment } from "react";
// Import useState for tracking hover and AnimatePresence for the pop-up
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// --- 1. Data for your 5 roles ---
const rolesData = [
  {
    id: 0,
    title: "Product & Business Strategy",
    description:
      "Connecting business objectives, user needs and technology to shape meaningful product solutions.",
  },
  {
    id: 1,
    title: "Product Management",
    description:
      "Exploring product discovery, requirements, prioritisation, roadmap planning and execution.",
  },
  {
    id: 2,
    title: "Business Intelligence & Analytics",
    description:
      "Turning complex datasets into actionable insights, dashboards and data-driven decisions.",
  },
  {
    id: 3,
    title: "AI/ML & Computer Vision",
    description:
      "Building intelligent systems through applied machine learning, computer vision and research.",
  },
  {
    id: 4,
    title: "Technology & Innovation",
    description:
      "Combining engineering foundations, development and research to solve real-world problems.",
  },
];

export default function Hero({ scrollToSection, addToRefs, handleDownload }) {
  // --- 2. State to track hovered item ---
  // We'll store the `id` of the hovered item (0-4), or `null` if nothing is hovered.
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const heroAnimation = gsap.to("#hero-bg", {
      backgroundPositionX: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    ScrollTrigger.refresh();

    return () => {
      heroAnimation.scrollTrigger?.kill();
      heroAnimation.kill();
    };
  }, []);

  // --- 5. Download URL for Resume ---
  const resumeDownloadUrl =
    "https://drive.google.com/file/d/10kgYQlEdCPjkh5fZTHdT_HgoLq9Tg2i0/view?usp=sharing";

  return (
    <section
      id="home"
      ref={addToRefs}
      className="relative h-screen"
      // We add onMouseLeave to the whole section to reset hover
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {/* LAYER 1: BACKGROUND IMAGE (z-0) */}
      <div
        id="hero-bg"
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          // Load the background from the project's public/images folder.
          // Place your image at: public/images/hero-bg.png
          // BASE_URL keeps the path correct on GitHub Pages deployments.
          backgroundImage: `linear-gradient(rgba(0,0,0,0.18), rgba(0,0,0,0.18)), url(${import.meta.env.BASE_URL}images/hero-bg.png)`,
          backgroundColor: "#101827",
          backgroundSize: "130% auto",
          backgroundPosition: "0% center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      {/* LAYER 2: GRADIENT OVERLAY (z-10) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div
          className="w-full h-full bg-gradient-to-r 
                       from-black/70 via-black/10 to-black/70"
        />
      </div>

      {/* LAYER 3: CONTENT (z-20) */}
      {/* Added 'pb-32' on mobile to prevent content overlap with bottom buttons */}
      <div
        className="relative z-20 h-full w-full 
                      flex flex-col justify-center items-center md:items-start 
                      text-center md:text-left px-6 md:pl-20 pb-32 md:pb-0"
      >
        <motion.h1
          id="hero-title"
          // Slightly adjusted mobile text size for better fit
          className="text-5xl sm:text-6xl md:text-8xl font-extrabold text-white relative z-20"
          whileHover={{
            color: "transparent", // Makes fill transparent
            WebkitTextStroke: "2px #ff7a00", // Keeps orange stroke
            scale: 1.05, // Scales up
          }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          SAHIL HIRVE
        </motion.h1>

        {/* --- FIX 1 & 3: Faded Edges, Responsive Width & Layout --- */}
        <div
          // Changed mt-4 to mt-6 on mobile for better spacing.
          // Changed width to w-full sm:w-[90%] for better mobile fitting.
          className="bg-black/60 backdrop-blur-sm rounded-lg p-4 mt-6 md:mt-4 
                        w-full sm:w-[90%] md:max-w-[50%] shadow-lg shadow-black/80"
        >
          {/* CHANGED LAYOUT: flex-col on mobile, flex-row on desktop */}
          <div
            className="flex flex-col md:flex-row md:flex-wrap items-center 
                          text-lg md:text-xl text-gray-300 gap-y-3 md:gap-x-2 md:gap-y-0"
          >
            {rolesData.map((role, index) => (
              <Fragment key={role.id}>
                <motion.span
                  className="cursor-pointer font-semibold text-center md:text-left"
                  onMouseEnter={() => setHoveredIndex(role.id)}
                  animate={{
                    scale: hoveredIndex === role.id ? 1.15 : 1,
                    color:
                      hoveredIndex === role.id
                        ? "rgb(251 146 60)" // orange-400
                        : "rgb(209 213 219)", // gray-300
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {role.title}
                </motion.span>

                {/* Role separator */}
{index < rolesData.length - 1 && (
  <span className="hidden md:inline text-orange-400 font-bold text-2xl select-none mx-1 leading-none">
  {"•"}
</span>
)}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      
      {/* --- New: Centered Button Container & Scroll Down Component --- */}
      {/* Adjusted bottom positioning: bottom-4 on mobile, bottom-10 on desktop */}
      <div className="absolute inset-x-0 bottom-4 md:bottom-10 flex flex-col items-center justify-center z-30 px-4">
        {/* 1. New Centered, Styled Buttons */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-8 md:mb-8 w-full md:w-auto relative z-40">
          <motion.button
            // Added w-full md:w-auto to make buttons full width on small phones
            className="px-6 py-3 md:px-8 md:py-3 bg-gradient-to-br from-orange-600 to-orange-700 
             rounded-full border border-orange-500 text-base md:text-lg font-semibold 
             shadow-lg backdrop-blur-sm w-full md:w-auto"
            onClick={() => window.open(resumeDownloadUrl, "_blank")}
            whileHover={{
              scale: 1.07,
              boxShadow: "0 0 20px rgba(251, 146, 60, 0.7)", // Orange glowing shadow
              backgroundPosition: "right center", // For subtle gradient shift
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            style={{ backgroundSize: "200% auto" }} // For gradient shift on hover
          >
            View My Resume
          </motion.button>

          <motion.button
            onClick={() => scrollToSection("about")}
            // Added w-full md:w-auto
            className="px-6 py-3 md:px-8 md:py-3 bg-gray-800/70 rounded-full border border-gray-700 
             text-base md:text-lg font-semibold backdrop-blur-sm w-full md:w-auto"
            whileHover={{
              scale: 1.07,
              backgroundColor: "rgba(75, 85, 99, 0.8)", // slightly lighter gray
              borderColor: "rgb(251 146 60)", // Orange border on hover
              color: "rgb(251 146 60)", // Orange text on hover
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Let's Connect
          </motion.button>
        </div>

        {/* 2. New Scroll Down Component */}
        <motion.div
          className="flex flex-col items-center text-gray-400 cursor-pointer relative z-30"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          onClick={() => scrollToSection("education")} // Scroll to the next section
        >
          {/* Shining Text */}
          <motion.p
            className="text-sm md:text-lg font-semibold text-gray-400"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #555 0%, #AAA 50%, #555 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundSize: "200% auto",
              backgroundPosition: "left center",
            }}
            animate={{
              backgroundPosition: ["left center", "right center"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            SCROLL DOWN
          </motion.p>
          {/* Bouncing Icon (Replaced with inline SVG) */}
          <motion.div
            animate={{
              y: [0, -10, 0], // Bounce animation
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 0.5,
            }}
          >
            {/* --- THIS IS THE NEW SVG ICON --- */}
            <svg
              className="text-2xl md:text-3xl text-gray-400 mt-1"
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 512 512"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path>
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* --- Dots and Description Boxes --- */}
      {/* CHANGED: Added 'hidden md:block' to hide this entire section on mobile */}
      <div className="hidden md:block absolute z-30 right-4 md:right-20 top-1/2 -translate-y-1/2">
        <div className="flex flex-col gap-6">
          {rolesData.map((role) => (
            // This 'relative' container holds one dot and its description box
            <div
              key={role.id}
              className="relative flex items-center justify-center"
              onMouseEnter={() => setHoveredIndex(role.id)}
            >
              {/* The Dot */}
              <motion.div
                className="w-3 h-3 bg-gray-400 rounded-full cursor-pointer"
                animate={{
                  scale: hoveredIndex === role.id ? 2 : 1,
                  backgroundColor:
                    hoveredIndex === role.id
                      ? "rgb(251 146 60)" // orange-400
                      : "rgb(156 163 175)", // gray-400
                }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              />

              {/* --- Animated Description Box --- */}
              <AnimatePresence>
                {hoveredIndex === role.id && (
                  <motion.div
                    className="absolute right-full top-1/2 -translate-y-1/2 mr-4 md:mr-6 
             w-56 md:w-64 p-4 bg-black/80 backdrop-blur-lg 
             border border-gray-700 rounded-lg shadow-xl"
                    style={{ transformOrigin: "right center" }}
                    initial={{ opacity: 0, scale: 0.5, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.5, x: 20 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <p className="text-white text-base font-semibold mb-1">
                      {role.title}
                    </p>
                    <p className="text-gray-300 text-sm">{role.description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}







