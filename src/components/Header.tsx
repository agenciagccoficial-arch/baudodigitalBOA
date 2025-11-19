import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img src="/73b39e64-1015-4a23-8ab4-d5df6d93239c.png" alt="Baú do Digital" className="h-14 w-auto" />
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-white transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('planos')} className="text-gray-300 hover:text-white transition-colors">
              Planos
            </button>
            <button onClick={() => scrollToSection('ferramentas')} className="text-gray-300 hover:text-white transition-colors">
              Ferramentas
            </button>
            <button onClick={() => scrollToSection('feedback')} className="text-gray-300 hover:text-white transition-colors">
              Feedback
            </button>
            <button onClick={() => scrollToSection('contato')} className="text-gray-300 hover:text-white transition-colors">
              Contato
            </button>
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4">
            <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-white transition-colors text-left">
              Home
            </button>
            <button onClick={() => scrollToSection('planos')} className="text-gray-300 hover:text-white transition-colors text-left">
              Planos
            </button>
            <button onClick={() => scrollToSection('ferramentas')} className="text-gray-300 hover:text-white transition-colors text-left">
              Ferramentas
            </button>
            <button onClick={() => scrollToSection('feedback')} className="text-gray-300 hover:text-white transition-colors text-left">
              Feedback
            </button>
            <button onClick={() => scrollToSection('contato')} className="text-gray-300 hover:text-white transition-colors text-left">
              Contato
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
