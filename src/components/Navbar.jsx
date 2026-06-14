function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/50 backdrop-blur-md border-b border-gray-800 z-50">

      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-cyan-400 font-bold text-xl">
          Portfolio
        </h1>

        <div className="flex gap-6 text-gray-300 text-sm">

          <a href="#about" className="hover:text-cyan-400">About</a>

          <a href="#courses" className="hover:text-cyan-400">Courses</a>

          <a href="#experience" className="hover:text-cyan-400">Experience</a>

          <a href="#projects" className="hover:text-cyan-400">Projects</a>

          <a href="#skills" className="hover:text-cyan-400">Skills</a>

          <a href="#contact" className="hover:text-cyan-400">Contact</a>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;