"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alexander James",
    role: "CEO, Luxury Ventures",
    text: "Sky Luxe Global transformed how we experience private travel. Absolutely world-class service.",
  },
  {
    name: "Sophia Williams",
    role: "Travel Influencer",
    text: "Every detail was flawless. The luxury experience felt effortless and premium from start to finish.",
  },
  {
    name: "Daniel Carter",
    role: "Entrepreneur",
    text: "Best private aviation booking experience I've ever had. Highly recommended for elite travelers.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-black text-white">

      <h2 className="text-4xl font-bold text-center mb-12">
        What Our Clients Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="p-6 rounded-xl bg-white/10 border border-white/10 backdrop-blur hover:scale-105 transition"
          >

            <p className="text-gray-300 mb-4">
              "{item.text}"
            </p>

            <h4 className="text-lg font-semibold">
              {item.name}
            </h4>

            <p className="text-sm text-gray-400">
              {item.role}
            </p>

          </motion.div>
        ))}

      </div>

    </section>
  );
}