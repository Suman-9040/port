export default function Skills() {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold mb-6">Tech Stack</h2>

        <div className="flex flex-wrap justify-center gap-4">
          {["React", "Node.js", "MongoDB", "Express", "Tailwind", "AI"].map((tech, i) => (
            <span
              key={i}
              className="bg-gray-800 px-4 py-2 rounded-full hover:bg-blue-500 transition"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}