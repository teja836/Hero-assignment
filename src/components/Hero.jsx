import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import HeroBackgroundDots from "./HeroBackgroundDots";

// Example logos: Replace src with real logo URLs or import your SVGs/images
const logos = [
  {
    name: "Google",
    src: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  },
  {
    name: "Microsoft",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  },
  {
    name: "Amazon",
    src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    name: "Netflix",
    src: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  },
  {
    name: "Spotify",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
  },
  {
    name: "Adobe",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Adobe_Corporate_Logo.png",
  },
  {
    name: "Slack",
    src: "https://upload.wikimedia.org/wikipedia/commons/7/76/Slack_Icon.png",
  },
  {
    name: "Uber",
    src: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png",
  },
  {
    name: "Airbnb",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg",
  },
  {
    name: "Tesla",
    src: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
  },
];

const features = [
  {
    title: "Design",
    desc: "Human-centered UI/UX for digital products.",
  },
  {
    title: "Technology",
    desc: "Modern, scalable, and robust solutions.",
  },
  {
    title: "Marketing",
    desc: "Growth-driven digital marketing strategies.",
  },
];

const Hero = ({ dark }) => {
  return (
    <section
      className={`relative w-full px-4 py-12 md:py-20 flex flex-col items-center overflow-hidden transition-colors duration-500 ${
        dark ? "bg-black" : "bg-white"
      }`}
    >
      <HeroBackgroundDots />
      {/* Animated Headline */}
      <div className="flex flex-col items-center mb-6 md:mb-10">
        {["Design", "Transform", "Accelerate"].map((word, i) => (
          <motion.h1
            key={word}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.7, type: "spring" }}
            className={`text-4xl md:text-6xl font-extrabold text-center leading-tight transition-colors duration-500 ${
              dark ? "text-white" : "text-black"
            }`}
          >
            {word}
          </motion.h1>
        ))}
      </div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
        className={`text-lg md:text-2xl text-center mb-2 transition-colors duration-500 ${
          dark ? "text-gray-200" : "text-gray-700"
        }`}
      >
        Redefining user experiences through Behavioural Science & AI
      </motion.p>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className={`text-base md:text-lg text-center mb-8 transition-colors duration-500 ${
          dark ? "text-gray-400" : "text-gray-500"
        }`}
      >
        Your trusted UI UX design agency.
      </motion.p>

      {/* Sliding Logos Carousel */}
      <div className="w-full overflow-hidden mb-10">
        <motion.div
          className="flex items-center gap-8 min-w-max"
          style={{
            width: "max-content",
            display: "flex",
            alignItems: "center",
            gap: "2.5rem",
          }}
          animate={{ x: [0, -logos.length * 140] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: logos.length * 2.5,
            ease: "linear",
          }}
        >
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={logo.name + i}
              className={`w-28 h-14 rounded flex items-center justify-center shadow-sm px-4 transition-colors duration-500 ${
                dark ? "bg-gray-900" : "bg-white"
              }`}
              style={{ minWidth: 112 }}
            >
              <img
                src={logo.src}
                alt={logo.name}
                className="h-10 object-contain max-w-full"
                draggable="false"
                style={{ maxHeight: 40 }}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Feature Cards */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 * i, duration: 0.7 }}
            className={`rounded-lg shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300 border ${
              dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-200"
            }`}
          >
            <div
              className={`text-2xl font-bold mb-2 transition-colors duration-500 ${
                dark ? "text-white" : "text-black"
              }`}
            >
              {f.title}
            </div>
            <div
              className={`text-base transition-colors duration-500 ${
                dark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {f.desc}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mission Statement */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className={`text-xl md:text-2xl font-semibold text-center mb-6 max-w-2xl transition-colors duration-500 ${
          dark ? "text-white" : "text-gray-800"
        }`}
      >
        Our mission is to empower brands to create meaningful, delightful, and
        measurable digital experiences.
      </motion.p>

      {/* Stat Block */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className={`rounded-lg px-8 py-4 text-2xl font-bold text-center shadow-lg transition-colors duration-500 ${
          dark ? "bg-white text-black" : "bg-black text-white"
        }`}
      >
        260+ projects delivered
      </motion.div>
    </section>
  );
};

export default Hero;
