import { useState, useEffect } from 'react';
import { Compass, Menu, X, PhoneCall } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Tours', href: '#tours' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-md py-4 border-b border-teal-50'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Brand Logo & Name */}
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="bg-teal-700 text-white p-2 rounded-lg group-hover:bg-teal-600 transition-colors">
              <Compass className="h-6 w-6 animate-spin-slow" />
            </div>
            <span className="text-xl font-extrabold tracking-wider font-heading text-slate-800 group-hover:text-teal-700 transition-colors">
              BALI EASY RIDE
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-teal-700 font-semibold text-sm tracking-wide transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-teal-700 hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Call to Action */}
          <div className="hidden md:block">
            <a
              href={getWhatsAppUrl('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold py-2.5 px-6 rounded-full shadow-lg shadow-teal-700/20 hover:shadow-teal-800/30 transform hover:-translate-y-0.5 transition-all"
            >
              <PhoneCall className="h-4 w-4" />
              <span>BOOK VIA WHATSAPP</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-teal-700 p-2 rounded-md transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar / Menu Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 bottom-0 w-3/4 max-w-sm bg-white shadow-2xl p-6 transition-transform duration-300 ease-in-out transform ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <span className="text-lg font-bold text-slate-800">Menu</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-teal-700 p-1 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-700 hover:text-teal-700 font-semibold text-lg py-2 transition-colors border-b border-slate-50"
              >
                {link.name}
              </a>
            ))}
            <a
              href={getWhatsAppUrl('general')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center space-x-2 bg-teal-700 hover:bg-teal-800 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-teal-700/20 w-full mt-4 transition-all"
            >
              <PhoneCall className="h-5 w-5" />
              <span>BOOK VIA WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
