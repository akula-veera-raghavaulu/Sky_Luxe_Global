"use client";

import { motion } from "framer-motion";

const destinations = [
  {
    name: "Paris",
    desc: "City of love, fashion, and luxury experiences.",
  },
  {
    name: "Dubai",
    desc: "Ultra-modern skyline and desert luxury adventures.",
  },
  {
    name: "Maldives",
    desc: "Crystal clear waters and private island resorts.",
  },
  {
    name: "Switzerland",
    desc: "Snow mountains, luxury resorts, and scenic beauty.",
  },
  {
    name: "New York",
    desc: "The city that never sleeps with premium experiences.",
  },
  {
    name: "Bali",
    desc: "Tropical paradise with luxury villas and beaches.",
  },
];

export default function Destinations() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-black text-white">

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center mb-12"
      >
        Popular Destinations
      </motion.h2>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {destinations.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
            className="
              group relative
              p-6 rounded-2xl
              bg-white/5
              border border-white/10
              backdrop-blur-md
              hover:bg-white/10
              hover:scale-[1.03]
              transition-all duration-300
              overflow-hidden
            "
          >
            {/* subtle glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-white/5 to-transparent" />

            <div className="relative z-10">
              <h3 className="text-xl font-semibold mb-2">
                {item.name}
              </h3>

              <p className="text-gray-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}