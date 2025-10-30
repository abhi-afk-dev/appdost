import { motion } from "framer-motion";

const repos = [
  {
    name: "DeepFake Detection",
    desc: "Advanced model detecting manipulated media using CV and neural networks.",
    tags: ["AI/ML", "Jupyter"],
    gradient: "from-indigo-500 to-purple-500",
    link: "#",
  },
  {
    name: "NooBot",
    desc: "Smart automation bot using Python for intelligent scheduling and workflow automation.",
    tags: ["Python", "Automation"],
    gradient: "from-green-500 to-emerald-500",
    link: "#",
  },
  {
    name: "EduTools",
    desc: "Interactive learning utilities and study aids for students and teachers.",
    tags: ["HTML/CSS", "Education"],
    gradient: "from-pink-500 to-orange-400",
    link: "#",
  },
  {
    name: "DialogFlow Chatbot",
    desc: "Conversational AI assistant using DialogFlow ES for NLP-powered support.",
    tags: ["DialogFlow", "NLP"],
    gradient: "from-cyan-500 to-blue-500",
    link: "#",
  },
];

export default function OpenSource() {
  return (
    <section id="opensource" className="py-20 bg-gradient-to-b from-white to-indigo-50">
      <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
        Open Source & <span className="text-indigo-600">Innovation</span>
      </h2>
      <p className="text-center text-gray-500 mb-12">
        Explore our contributions to AI, automation, and education tech.
      </p>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {repos.map((r, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            className={`p-8 rounded-2xl shadow-lg bg-gradient-to-br ${r.gradient} text-white`}
          >
            <h3 className="font-semibold text-xl mb-2">{r.name}</h3>
            <p className="text-sm text-white/90 mb-4">{r.desc}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {r.tags.map((t, idx) => (
                <span key={idx} className="text-xs bg-white/30 px-2 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={r.link}
              className="inline-block px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition text-sm font-semibold"
            >
              View on GitHub →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
