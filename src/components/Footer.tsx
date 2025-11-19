import { Mail, MessageCircle, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <img src="/73b39e64-1015-4a23-8ab4-d5df6d93239c.png" alt="Baú do Digital" className="h-14 w-auto" />
            </div>
            <p className="text-gray-400">
              Sua plataforma completa de recursos digitais e automações PRO.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">
                  Planos
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('ferramentas')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">
                  Ferramentas
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('feedback')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">
                  Feedback
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Informações</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Termos de Serviço
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Suporte
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Contato</h3>
            <div className="space-y-3">
              <a href="mailto:contato@baudodigital.com" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <Mail size={20} />
                <span>contato@baudodigital.com</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <MessageCircle size={20} />
                <span>WhatsApp Network</span>
              </a>
            </div>

            <div className="flex gap-4 mt-6">
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-all duration-300 hover:scale-110">
                <Instagram className="text-white" size={20} />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-all duration-300 hover:scale-110">
                <Facebook className="text-white" size={20} />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-all duration-300 hover:scale-110">
                <MessageCircle className="text-white" size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Baú do Digital. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-gray-400 text-sm">Atualizações mensais ativas</span>
            </div>
          </div>
          <p className="text-gray-500 text-xs text-center mt-4">
            Acesso vitalício • Suporte 24h • Entrega Imediata • Grupo Network WhatsApp
          </p>
        </div>
      </div>
    </footer>
  );
}
