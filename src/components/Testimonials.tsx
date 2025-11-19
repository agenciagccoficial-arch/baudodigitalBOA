import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: 'Cliente 1',
      role: 'Cliente BAÚ PREMIUM',
      image: 'https://i.imgur.com/JOI3BmV.png',
      isScreenshot: true
    },
    {
      name: 'Cliente 2',
      role: 'Cliente BAÚ PREMIUM',
      image: 'https://i.imgur.com/RkqhkHx.png',
      isScreenshot: true
    },
    {
      name: 'Cliente 3',
      role: 'Cliente BAÚ PREMIUM',
      image: 'https://i.imgur.com/QIgiYI5.png',
      isScreenshot: true
    },
    {
      name: 'Cliente 4',
      role: 'Cliente BAÚ PREMIUM',
      image: 'https://i.imgur.com/o45zPeA.png',
      isScreenshot: true
    },
    {
      name: 'Cliente 5',
      role: 'Cliente BAÚ PREMIUM',
      image: 'https://i.imgur.com/zutn4jH.png',
      isScreenshot: true
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="feedback" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            O Que Nossos <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-500">Clientes Dizem</span>
          </h2>
          <p className="text-xl text-gray-400">Mais de 10.000 clientes satisfeitos</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="min-w-full px-4">
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-amber-500 transition-all duration-300">
                    <div className="mb-6">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full max-w-sm mx-auto rounded-2xl shadow-lg object-cover border-2 border-amber-500"
                      />
                    </div>
                    <div className="text-center">
                      <h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
                      <p className="text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-gray-800/80 hover:bg-gray-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 z-10"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-gray-800/80 hover:bg-gray-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 z-10"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index ? 'bg-amber-500 w-8' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
