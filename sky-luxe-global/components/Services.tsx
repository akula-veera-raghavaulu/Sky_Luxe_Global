"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Luxury Travel Planning",
    desc: "Personalized itineraries for elite travel experiences worldwide.",
  },
  {
    title: "Private Jet Booking",
    desc: "Exclusive access to private aviation and premium charter services.",
  },
  {
    title: "Luxury Hotel Stays",
    desc: "5-star resorts, villas, and premium accommodation worldwide.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-black text-white">

      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center mb-12"
      >
        Our Services
      </motion.h2>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {services.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="
              p-6 rounded-2xl
              bg-white/5
              border border-white/10
              backdrop-blur-md
              hover:bg-white/10
              hover:scale-[1.03]
              transition-all duration-300
              cursor-pointer
            "
          >
            <h3 className="text-xl font-semibold mb-3">
              {item.title}
            </h3>

            <p className="text-gray-300 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
  );
}