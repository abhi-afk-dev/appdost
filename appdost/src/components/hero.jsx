import React from "react";
import {
  ArrowRight,
  Laptop,
  Smartphone,
  Zap,
  Shield,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-blue-50 to-purple-100 min-h-[70vh] flex items-center justify-center px-6 md:px-20 py-16">
      <div className="max-w-7xl mx-auto text-center md:text-left grid md:grid-cols-2 gap-16 items-center w-full">
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center bg-white/80 backdrop-blur px-4 py-1.5 rounded-full shadow-sm text-sm font-medium text-gray-700 mb-4">
            🚀 Complete IT Solution Provider Since 2025
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Transform Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              Ideas Into Digital
            </span>{" "}
            Reality
          </h1>

          <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed">
            Your trusted partner for comprehensive IT solutions. From mobile apps
            to enterprise software, we bring innovation and excellence to every
            project with our expert team of developers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-all duration-300"
            >
              Explore Our Services <ArrowRight size={18} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-6 py-3 bg-white text-blue-600 font-semibold border border-blue-100 rounded-xl shadow hover:bg-blue-50 transition-all duration-300"
            >
              Get Free Consultation
            </motion.button>
          </div>

          {/* Bottom Features */}
          <div className="flex flex-wrap gap-6 items-center mt-10 text-gray-600 text-sm justify-center md:justify-start">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
              ✅ <span>100% Client Satisfaction</span>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-500" />{" "}
              <span>Secure & Scalable</span>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-500" /> <span>24/7 Support</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex justify-center md:justify-end mt-10 md:mt-0"
        >
          {/* Floating Cards */}
          <FloatingCard
            className="absolute -top-40 right-10"
            icon={<Laptop className="w-6 h-6 text-blue-500 mb-2" />}
            title="Web Development"
            subtitle="+10 Projects"
            subtitleColor="text-blue-600"
          />

          <FloatingCard
            className="absolute bottom-6 left-2 sm:left-0"
            icon={<Zap className="w-6 h-6 text-orange-500 mb-2" />}
            title="Fast Delivery"
            subtitle="On Time"
            subtitleColor="text-purple-600"
          />

          <FloatingCard
            className="absolute top-32 right-4 sm:right-10"
            icon={<Smartphone className="w-6 h-6 text-purple-500 mb-2" />}
            title="Mobile Apps"
            subtitle="+4 Apps"
            subtitleColor="text-blue-600"
          />

          {/* Glow Effect */}
          <div className="absolute -z-10 w-[400px] h-[400px] bg-gradient-to-r from-blue-400/40 to-purple-400/40 blur-3xl rounded-full"></div>
        </motion.div>
      </div>
    </div>
  );
}

/* ✅ FloatingCard Component */
const FloatingCard = ({ icon, title, subtitle, subtitleColor, className }) => {
  return (
    <motion.div
      whileHover={{
        y: -12,
        rotate: Math.random() > 0.5 ? 2 : -2,
        boxShadow: "0px 15px 30px rgba(0,0,0,0.15)",
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 10,
      }}
      className={`bg-white shadow-lg rounded-2xl px-6 py-4 flex flex-col items-center justify-center w-36 sm:w-48 cursor-pointer hover:shadow-2xl hover:scale-[1.03] transition-transform ${className}`}
    >
      {icon}
      <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
        {title}
      </h4>
      <p className={`font-bold text-sm ${subtitleColor}`}>{subtitle}</p>
    </motion.div>
  );
};
