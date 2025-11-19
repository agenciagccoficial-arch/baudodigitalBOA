import { AlertCircle } from 'lucide-react';

export default function PromoCard() {
  return (
    <section className="py-12 bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-2xl blur-md opacity-75 animate-pulse-fast"></div>
            <div className="relative bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 border-2 border-green-400 transform transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <AlertCircle className="text-white flex-shrink-0 animate-bounce" size={32} />
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    💰 Oportunidade Única! 💰
                  </h3>
                  <p className="text-lg text-white/90 leading-relaxed">
                    Qualquer guru do digital te cobra <span className="font-bold text-yellow-300">R$150, R$200</span> e não entrega nem 1/3 disso.
                    Aqui você tem <span className="font-bold text-yellow-300">acesso completo</span> com valores acessíveis!
                    Mais de <span className="font-bold text-yellow-300">50.000 recursos</span> ao seu alcance por apenas <span className="font-bold text-yellow-300">R$19,90</span>!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
