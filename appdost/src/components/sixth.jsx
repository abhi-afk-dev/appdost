import { motion } from "framer-motion";

const projects = [
  {
    tag: "AI-Powered Educational Platform",
    name: "BEU Mate - Bihar Engineering",
    desc: "An AI study companion for B.Tech students offering personalized learning & placement prep.",
    tech: ["React Native", "Node.js", "AI/ML"],
    buttons: [
      { label: "Play Store", color: "bg-green-500", link: "#" },
      { label: "Website", color: "bg-indigo-500", link: "#" },
    ],
    image: "https://plus.unsplash.com/premium_photo-1760453184957-b7ae59315880?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
  },
  {
    tag: "Educational Platform",
    name: "Devskillquest",
    desc: "An interactive learning platform helping developers master coding skills with hands-on projects.",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    buttons: [{ label: "Website", color: "bg-indigo-500", link: "#" }],
    image: "https://plus.unsplash.com/premium_photo-1760541740387-e0af5182d805?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735",
  },
  {
    tag: "Wedding Planning Portal",
    name: "The Weddings Chapter",
    desc: "A premium platform connecting couples with top wedding vendors, venues, and services.",
    tech: ["PHP", "Laravel", "MySQL"],
    buttons: [{ label: "Website", color: "bg-indigo-500", link: "#" }],
    image: "https://images.unsplash.com/photo-1761828122700-11b752d69a88?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white to-indigo-50">
      <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
        Our <span className="text-indigo-600">Featured Projects</span>
      </h2>
      <p className="text-center text-gray-500 mb-12">
        Real solutions for real businesses — explore our successful builds.
      </p>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden"
          >
            <img src={p.image} alt={p.name} className="h-48 w-full object-cover" />
            <div className="p-6">
              <span className="text-xs font-semibold text-indigo-500 uppercase">{p.tag}</span>
              <h3 className="font-bold text-lg mt-2 mb-2 text-gray-800">{p.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                {p.buttons.map((b, idx) => (
                  <a
                    key={idx}
                    href={b.link}
                    className={`${b.color} text-white text-sm px-3 py-2 rounded-full font-medium hover:opacity-90 transition`}
                  >
                    {b.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <motion.a
          whileHover={{ scale: 1.05 }}
          href="#"
          className="px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow hover:bg-indigo-700 transition"
        >
          View All Projects →
        </motion.a>
      </div>
    </section>
  );
}
