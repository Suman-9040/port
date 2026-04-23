export default function Navbar() {
  return (
    <nav className="fixed w-full backdrop-blur-lg bg-black/50 text-white px-8 py-4 flex justify-between z-50">
      <h1 className="font-bold text-xl">MyPortfolio</h1>
      <div className="space-x-6">
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}