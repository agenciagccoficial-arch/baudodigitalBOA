import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export default function PurchaseNotification() {
  const [notification, setNotification] = useState<number | null>(null);

  const names = [
    'Ana Silva',
    'Carlos Santos',
    'Mariana Costa',
    'João Pedro',
    'Jessica Oliveira',
    'Roberto Alves',
    'Juliana Santos',
    'Felipe Costa',
    'Patricia Gomes',
    'Lucas Martins'
  ];

  const plans = [
    'Plano Básico',
    'Plano Premium'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomPlan = plans[Math.floor(Math.random() * plans.length)];

      setNotification(Math.random());

      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000);

      return () => clearTimeout(timer);
    }, 45000);

    return () => clearInterval(interval);
  }, []);

  if (!notification) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 animate-fade-in">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg shadow-2xl p-4 min-w-80 border-l-4 border-white">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="text-2xl">✅</div>
            <div>
              <p className="font-bold text-white text-sm">Compra Realizada!</p>
              <p className="text-white/90 text-xs">
                <span className="font-semibold">{names[Math.floor(Math.random() * names.length)]}</span> acabou de adquirir o <span className="font-semibold">{plans[Math.floor(Math.random() * plans.length)]}</span>
              </p>
              <p className="text-white/70 text-xs mt-1">Acesso imediato ativado!</p>
            </div>
          </div>
          <button
            onClick={() => setNotification(null)}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
