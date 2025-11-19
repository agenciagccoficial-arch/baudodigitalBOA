import { Check, Zap } from 'lucide-react';

export default function PricingPlans() {
  const basicFeatures = [
    '+5000 Sites Editáveis no Canva e WordPress',
    '+10.000 Artes Editáveis no Canva',
    '+1000 Fluxos PRO de N8N',
    'Acesso Vitalício',
    'Suporte 24h',
    'Acesso ao Grupo de WhatsApp Network',
    'Entrega Imediata'
  ];

  const premiumFeatures = [
    'Tudo no Plano Básico',
    '+20.000 Artes Editáveis no Canva',
    '+20.000 Sites Editáveis no Canva e WordPress',
    '+500 Temas Shopify',
    '+600 Templates de Loja',
    '+10.000 Cursos',
    '+5TB de Arquivos de Edição de Vídeo',
    '+2TB de Arquivos de Design',
    '+300 Temas WordPress',
    '+200 Temas Shopify Premium',
    '+2000 Fluxos de N8N',
    '+500 PLR\'s com Estrutura Completa',
    'Curso de Facebook Ads',
    'Curso de Google Ads',
    'Lek Do Black Original',
    'Pack de Logotipos',
    '+2.000 Materiais HOT',
    '+100 Scripts HOT',
    '+100 Scripts E-commerce',
    'Spotify, Robôs, Desbanir Instagram',
    'Aquecimento de WhatsApp',
    'Extensões Premium',
    'Crypto, iGaming, SaaS',
    'Automatização de Marketing',
    'Automatização de Vendas',
    'Bots para Atendimento',
    'Automação de Processos',
    'Automação de Redes Sociais',
    'Automatização de CRM',
    'Integração com E-commerce',
    'Automação de Anúncios Pagos',
    'Grupo de Networking WhatsApp',
    'Integração Automática',
    'Atualizações Mensais'
  ];

  return (
    <section id="planos" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Escolha Seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-yellow-500">Plano</span>
          </h2>
          <p className="text-xl text-gray-400">Acesso completo aos melhores recursos do mercado digital</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse-slow"></div>
            <div className="relative bg-gray-900 rounded-2xl p-8 border-2 border-green-500 transform transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">Plano Básico</h3>
                <Zap className="text-green-500" size={32} />
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold text-green-500">R$5,90</span>
                <span className="text-gray-400 ml-2">único pagamento</span>
              </div>

              <a href="https://app.pushinpay.com.br/service/pay/A05E1FA1-73A8-4AF6-8F0A-59F5E96F257A" target="_blank" rel="noopener noreferrer" className="inline-block w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/50 mb-8 text-center">
                Começar Agora
              </a>

              <div className="space-y-4">
                {basicFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="text-green-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300 animate-fire"></div>
            <div className="relative bg-gray-900 rounded-2xl p-8 border-2 border-amber-500 transform transition-all duration-300 hover:scale-105">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-bl-xl rounded-tr-xl font-semibold animate-pulse">
                MAIS VENDIDO
              </div>

              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-bold text-white">Plano Premium</h3>
                <span className="text-4xl">🔥</span>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-yellow-500">R$19,90</span>
                <span className="text-gray-400 ml-2">único pagamento</span>
              </div>

              <a href="https://app.pushinpay.com.br/service/pay/A05E1ED8-02E2-4F36-8B1D-BEF7D8452870" target="_blank" rel="noopener noreferrer" className="inline-block w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/50 mb-8 text-center">
                Turbinar Agora 🚀
              </a>

              <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {premiumFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="text-amber-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-amber-500/30 flex items-center justify-center gap-2 text-amber-400 text-sm animate-bounce">
                <span>↓</span>
                <span>Arraste para ver mais</span>
                <span>↓</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mb-16">
          <img src="https://i.imgur.com/6oagm0u.png" alt="Benefícios do Plano Premium" className="w-full h-auto rounded-2xl shadow-2xl" />
        </div>

        <div className="relative max-w-2xl mx-auto">
          <img src="https://i.imgur.com/6oagm0u.png" alt="Oportunidade Única" className="w-32 h-32 absolute -top-20 -left-16 opacity-20 rotate-12" />
          <img src="https://i.imgur.com/6oagm0u.png" alt="Oportunidade Única" className="w-32 h-32 absolute -bottom-20 -right-16 opacity-20 -rotate-12" />

          <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 rounded-3xl p-1">
            <div className="bg-black rounded-3xl p-8 text-center relative">
              <h3 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300 mb-4">
                ⏰ OPORTUNIDADE ÚNICA
              </h3>
              <p className="text-white text-lg md:text-xl leading-relaxed">
                Este preço é exclusivo por tempo limitado. Depois ele volta ao preço normal. <span className="font-bold text-amber-300">Garanta seu acesso agora antes que mude!</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
