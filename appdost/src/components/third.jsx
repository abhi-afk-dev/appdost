import React from "react";
import {
  Palette,
  Cpu,
  Handshake,
  CheckCircle,
  Trophy,
  Briefcase,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

export default function AboutSection() {
  const highlights = [
    {
      icon: <Palette className="w-6 h-6 text-pink-500" />,
      title: "User-Centric Design",
      desc: "Intuitive UI/UX that guarantees user satisfaction and engagement",
    },
    {
      icon: <Cpu className="w-6 h-6 text-blue-500" />,
      title: "Cutting-Edge Technology",
      desc: "Latest frameworks and tools for scalable, robust solutions",
    },
    {
      icon: <Handshake className="w-6 h-6 text-yellow-500" />,
      title: "Client-Focused Approach",
      desc: "Your success is our priority, every step of the way",
    },
  ];

  const metrics = [
    {
      icon: <CheckCircle className="w-8 h-8 text-green-500" />,
      number: "100%",
      label: "Client Satisfaction",
    },
    {
      icon: <Trophy className="w-8 h-8 text-orange-500" />,
      number: "15+",
      label: "Projects Delivered",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-purple-500" />,
      number: "24/7",
      label: "Support Available",
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      number: "Fast",
      label: "Turnaround Time",
    },
  ];

  return (
    <div className="w-full bg-gradient-to-b from-white to-blue-50 py-16 sm:py-20 px-4 sm:px-8 md:px-20 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-block bg-purple-100 text-purple-700 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1 rounded-full mb-4">
            ABOUT APPDOST
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-snug">
            Your Trusted Partner for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              Complete Digital Transformation
            </span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed">
            AppDost is your partner for complete digital transformation. Founded
            in 2025, we are a full-service IT solutions provider specializing in
            turning innovative ideas into powerful, market-ready products. Our
            expertise spans the entire development lifecycle, from intuitive
            UI/UX design to robust software development.
          </p>

          <div className="space-y-4 mb-10">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03, x: 5 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="flex items-start gap-3 bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-all duration-300"
              >
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow hover:opacity-90 transition-all duration-300"
          >
            Discover Our Services
          </motion.button>
        </motion.div>

        {/* Right Section - Metrics */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6 sm:gap-8"
        >
          {metrics.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.05,
                y: -4,
              }}
              transition={{ type: "spring", stiffness: 250, damping: 15 }}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition-all duration-300"
            >
              <div className="flex justify-center mb-3">{item.icon}</div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-purple-600">
                {item.number}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
