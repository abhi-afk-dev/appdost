import React from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  Globe,
  Palette,
  Briefcase,
  Cloud,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    icon: <Smartphone className="w-10 h-10 text-pink-500" />,
    title: "Android App Development",
    desc: "Custom Android applications built with the latest technologies to bring your ideas to life.",
    points: ["Native & Hybrid Apps", "Play Store Deployment", "Maintenance & Support"],
  },
  {
    icon: <Globe className="w-10 h-10 text-blue-500" />,
    title: "Web Development",
    desc: "Responsive and scalable web applications tailored to your business needs.",
    points: ["Responsive Design", "E-commerce Solutions", "Progressive Web Apps"],
  },
  {
    icon: <Palette className="w-10 h-10 text-purple-500" />,
    title: "UI/UX Development",
    desc: "Beautiful, intuitive user interfaces that enhance experience and engagement.",
    points: ["User Research", "Wireframing", "Brand Identity"],
  },
  {
    icon: <Briefcase className="w-10 h-10 text-amber-500" />,
    title: "CRM Software",
    desc: "Comprehensive CRM solutions to manage customer relationships and productivity.",
    points: ["Custom Development", "Integration Services", "Training & Support"],
  },
  {
    icon: <Cloud className="w-10 h-10 text-indigo-500" />,
    title: "Cloud Solutions",
    desc: "Scalable cloud infrastructure and migration services for modern businesses.",
    points: ["AWS, Azure, GCP", "Migration Services", "Performance Tuning"],
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-green-500" />,
    title: "Cybersecurity",
    desc: "Protect your business with robust security solutions and best practices.",
    points: ["Security Audits", "Penetration Testing", "Compliance"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-white via-blue-50/40 to-purple-50 relative overflow-hidden"
    >
      {/* background light glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 to-purple-100/10 blur-3xl opacity-60 -z-10" />

      <div className="text-center mb-14 px-6">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
          Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Services</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We deliver complete digital solutions — from mobile and web apps to secure, scalable systems.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3 px-6">
        {services.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 250, damping: 20 }}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 flex flex-col justify-between"
          >
            <div>
              <div className="mb-5 flex justify-center sm:justify-start">
                <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl shadow-inner">
                  {s.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-center sm:text-left">
                {s.title}
              </h3>
              <p className="text-gray-500 text-sm mb-5 text-center sm:text-left">
                {s.desc}
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                {s.points.map((p, idx) => (
                  <li key={idx} className="flex items-center gap-2 justify-center sm:justify-start">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
