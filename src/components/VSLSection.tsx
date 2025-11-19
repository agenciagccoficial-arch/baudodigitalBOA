import { PlayCircle } from 'lucide-react';

export default function VSLSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <PlayCircle className="text-amber-500" size={48} />
              Veja Como Funciona
            </h2>
            <p className="text-xl text-gray-400">Descubra como o Baú do Digital pode transformar seu negócio</p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-yellow-500 opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/1I3-qW8r9Ng?autoplay=1&mute=1&loop=1&playlist=1I3-qW8r9Ng&controls=1&modestbranding=1&rel=0"
                title="Baú do Digital - Vídeo de Vendas"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700 hover:border-amber-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-white mb-2">Acesso Imediato</h3>
              <p className="text-gray-400">Receba tudo na hora, sem espera</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700 hover:border-amber-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-4">♾️</div>
              <h3 className="text-xl font-bold text-white mb-2">Acesso Vitalício</h3>
              <p className="text-gray-400">Pague uma vez, use para sempre</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700 hover:border-amber-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="text-xl font-bold text-white mb-2">Atualizações Mensais</h3>
              <p className="text-gray-400">Novos conteúdos todos os meses</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
