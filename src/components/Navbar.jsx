import React, { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false); // Close mobile menu after clicking
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-6">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="cursor-pointer"
            >
              <img 
                src="/GICLogoBlue.png" 
                alt="GIC Brokers" 
                className="h-14 w-auto"
              />
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.3)] cursor-pointer"
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('servicios')}
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.3)] cursor-pointer"
            >
              Servicios
            </button>
            <button 
              onClick={() => scrollToSection('requisitos')}
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.3)] cursor-pointer"
            >
              Requisitos
            </button>
            <button 
              onClick={() => scrollToSection('nosotros')}
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.3)] cursor-pointer"
            >
              Nosotros
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-300 hover:text-blue-400 focus:outline-none transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-left"
              >
                Inicio
              </button>
              <button 
                onClick={() => scrollToSection('servicios')}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-left"
              >
                Servicios
              </button>
              <button 
                onClick={() => scrollToSection('requisitos')}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-left"
              >
                Requisitos
              </button>
              <button 
                onClick={() => scrollToSection('nosotros')}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-left"
              >
                Nosotros
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 