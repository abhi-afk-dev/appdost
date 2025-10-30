export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-3">AppDost</h3>
          <p className="text-sm text-white/80">
            Building intelligent digital solutions with passion and precision.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-white/80 text-sm">
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#projects" className="hover:text-white">Projects</a></li>
            <li><a href="#opensource" className="hover:text-white">Open Source</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Get in Touch</h4>
          <p className="text-sm text-white/80">contact@appdost.com</p>
          <p className="text-sm text-white/80">+91 98765 43210</p>
          <div className="mt-4">
            <a
              href="#"
              className="bg-white text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition"
            >
              Let's Talk →
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mt-10 text-white/70 text-sm">
        © {new Date().getFullYear()} AppDost. All rights reserved.
      </div>
    </footer>
  );
}
