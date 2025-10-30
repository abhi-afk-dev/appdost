export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">AppDost</h1>
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li><a href="#about" className="hover:text-indigo-500">About</a></li>
          <li><a href="#services" className="hover:text-indigo-500">Services</a></li>
          <li><a href="#projects" className="hover:text-indigo-500">Projects</a></li>
          <li><a href="#opensource" className="hover:text-indigo-500">Open Source</a></li>
          <li><a href="#contact" className="hover:text-indigo-500">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
