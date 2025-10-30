import { motion } from "framer-motion";
import { Lightbulb, Code2, Rocket, Wrench } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: <Lightbulb className="text-yellow-400" size={28} />,
    title: "Discovery & Planning",
    desc: "We deep dive into your goals, analyze competitors, and create a project roadmap with clear milestones.",
  },
  {
    number: "2",
    icon: <Code2 className="text-indigo-400" size={28} />,
    title: "Design & Prototype",
    desc: "We design wireframes and interactive prototypes that bring your vision to life before development starts.",
  },
  {
    number: "3",
    icon: <Wrench className="text-green-400" size={28} />,
    title: "Development & Testing",
    desc: "Our developers build clean, scalable code and run rigorous QA tests to ensure smooth functionality.",
  },
  {
    number: "4",
    icon: <Rocket className="text-cyan-400" size={28} />,
    title: "Deployment & Support",
    desc: "We deploy your solution, handle updates, and provide ongoing support to keep it running flawlessly.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-20 relative bg-gradient-to-b from-indigo-600 via-purple-600 to-indigo-700 text-white overflow-hidden"
    >
      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_60%)] blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Our <span className="text-cyan-300">Development Process</span>
          </h2>
          <p className="text-indigo-100 max-w-2xl mx-auto">
            A proven methodology ensuring quality, efficiency, and client satisfaction.
          </p>
        </div>

        {/* vertical connector for large screens */}
        <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-32 bottom-32 w-[2px] bg-gradient-to-b from-cyan-300/60 to-indigo-400/40 rounded-full"></div>

        <div className="flex flex-col gap-16 relative">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className={`relative flex flex-col lg:flex-row items-center lg:items-start ${
                i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              {/* Numbered circle */}
              <motion.div
                whileHover={{ scale: 1.1, y: -3 }}
                className="relative z-10 flex flex-col items-center"
              >
                <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg">
                  <span className="text-white font-bold">{step.number}</span>
                </div>
                <div className="absolute -bottom-2 w-1 h-6 bg-cyan-400/40 rounded-full lg:hidden"></div>
              </motion.div>

              {/* Content card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="mt-6 lg:mt-0 lg:mx-8 bg-white text-gray-800 rounded-2xl shadow-lg p-8 max-w-md"
              >
                <div className="flex items-center mb-3 gap-3">
                  {step.icon}
                  <h3 className="font-bold text-lg text-gray-900">{step.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
