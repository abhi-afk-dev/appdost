import { motion } from "framer-motion";

const stats = [
  { number: "20+", label: "Clients Served" },
  { number: "50+", label: "Projects Completed" },
  { number: "10+", label: "Open Source Repos" },
  { number: "5+", label: "Years of Experience" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-white text-center">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 rounded-2xl bg-gradient-to-r from-indigo-100 to-cyan-100 shadow"
          >
            <h2 className="text-4xl font-extrabold text-indigo-600">{s.number}</h2>
            <p className="text-gray-700 mt-2 font-medium">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
