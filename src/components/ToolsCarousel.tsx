import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Palette, Store, Zap, Video, Code, Mail, Bot, TrendingUp } from 'lucide-react';

export default function ToolsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const resources = [
    { icon: Palette, title: '+20.000 Artes Editáveis', desc: 'Templates profissionais no Canva' },
    { icon: Store, title: '+20.000 Sites Editáveis', desc: 'WordPress e Canva prontos para usar' },
    { icon: Store, title: '+500 Temas Shopify', desc: 'Lojas completas e profissionais' },
    { icon: Video, title: '+5TB de Vídeos', desc: 'Arquivos de edição e efeitos' },
    { icon: Code, title: '+300 Temas WordPress', desc: 'Sites profissionais em minutos' },
    { icon: Palette, title: '+2TB de Design', desc: 'Ícones, sombras e recursos' }
  ];

  const automations = [
    { icon: Mail, title: 'Automação de Marketing', desc: 'E-mail, SMS e WhatsApp' },
    { icon: TrendingUp, title: 'Automação de Vendas', desc: 'Funis e upsell automatizados' },
    { icon: Bot, title: 'Bots de Atendimento', desc: 'Atendimento 24/7 automatizado' },
    { icon: Zap, title: 'Automação de Processos', desc: 'Fluxos de trabalho inteligentes' },
    { icon: TrendingUp, title: 'Automação de Redes Sociais', desc: 'Agendamento e publicação' },
    { icon: Code, title: 'Integração E-commerce', desc: 'Shopify e WooCommerce' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 2);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % 2);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + 2) % 2);

  return (
    <section id="ferramentas" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ferramentas e <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Recursos</span>
          </h2>
          <p className="text-xl text-gray-400">Tudo que você precisa em um só lugar</p>
        </div>

        <div className="relative max-w-6xl mx-auto px-2">
          <div className="overflow-x-auto">
            <div
              className="flex transition-transform duration-500 ease-in-out w-full"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              <div className="min-w-full px-2">
                <h3 className="text-2xl font-bold text-center text-white mb-8">Recursos Disponíveis</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {resources.map((item, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 md:p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 flex flex-col"
                    >
                      <item.icon className="text-blue-500 mb-4 flex-shrink-0" size={40} />
                      <h4 className="text-lg md:text-xl font-bold text-white mb-2 flex-shrink-0">{item.title}</h4>
                      <p className="text-gray-400 text-sm md:text-base flex-grow">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-full px-2">
                <h3 className="text-2xl font-bold text-center text-white mb-8">Automações PRO</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {automations.map((item, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 md:p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 flex flex-col"
                    >
                      <item.icon className="text-purple-500 mb-4 flex-shrink-0" size={40} />
                      <h4 className="text-lg md:text-xl font-bold text-white mb-2 flex-shrink-0">{item.title}</h4>
                      <p className="text-gray-400 text-sm md:text-base flex-grow">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-gray-800/80 hover:bg-gray-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-gray-800/80 hover:bg-gray-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {[0, 1].map((index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index ? 'bg-blue-500 w-8' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
