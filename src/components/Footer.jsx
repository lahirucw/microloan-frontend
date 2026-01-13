import { Github, Linkedin, Mail, ArrowUpRight, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Section */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-white">MicroLoan</h2>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-md">
            A secure, transparent and modern micro-loan management platform
            empowering smarter financial decisions.
          </p>
          <div className="mt-4 space-y-1 text-sm text-gray-400">
            <p className="flex items-center gap-2"><Phone size={16} /> +94 11 909 06 78</p>
            <p className="flex items-center gap-2"><Mail size={16} /> info@microloan.com</p>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/user/applyloan" className="hover:text-white transition">Loans</a></li>
            <li><a href="/user/" className="hover:text-white transition">Dashboard</a></li>
            <li><a href="/" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Connect
          </h3>
          <div className="mt-4 flex items-center gap-4">
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <Mail size={18} />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <Github size={18} />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <span>© {new Date().getFullYear()} MicroLoan. All rights reserved.</span>
          <a
            href="#top"
            className="mt-3 md:mt-0 flex items-center gap-1 hover:text-white transition"
          >
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
