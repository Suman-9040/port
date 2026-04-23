import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center text-white">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h1
          className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          AI-Powered MERN Developer 🚀
        </motion.h1>

        <p className="text-gray-400 mb-6">
          I build scalable web apps & AI solutions for businesses.
        </p>

        <a href="#projects" className="flex justify-center">
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded-xl hover:scale-105 transition">
            View Projects
          </button>
        </a>

        {/* 🔥 ADD THIS PART (Resume + LinkedIn + GitHub) */}
        <div className="flex justify-center gap-6 mt-6">

          <a
            href="/resume.pdf"
            target="_blank"
            className="bg-gray-800 px-4 py-2 rounded-lg hover:scale-105 transition"
          >
            📄 Resume
          </a>

          <a
            href="https://www.linkedin.com/in/suman-kishore-behera-0b0778291/"
            target="_blank"
            className="bg-blue-600 px-4 py-2 rounded-lg hover:scale-105 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Suman-9040"
            target="_blank"
            className="bg-gray-800 px-4 py-2 rounded-lg hover:scale-105 transition"
          >
            GitHub
          </a>

        </div>

      </div>
    </section>
  );
}