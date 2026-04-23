import { motion } from "framer-motion";

const projects = [
  {
    title: "Task Manager",
    desc: "SaaS-style task management app with dashboard.",
    live: "https://suman-9040.github.io/task-manager/",
  },
  {
    title: "E-commerce Platform",
    desc: "Online store with product listing.",
    live: "https://suman-9040.github.io/ecommerce/",
  },
  {
    title: "Blog Dashboard",
    desc: "Admin dashboard for blog management.",
    live: "https://suman-9040.github.io/blog-dasbord/",
  },
  {
    title: "AI Resume Analyzer",
    desc: "AI-based resume analysis with ATS scoring.",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-gray-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          My Projects
        </h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg max-w-md w-full"
            >
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-400 mb-4">{p.desc}</p>

              <a href={p.live} target="_blank">
                <button className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
                  Live Demo
                </button>
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}