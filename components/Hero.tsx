import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  t: (key: string) => string;
}

export const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-hero-glow animate-pulse [animation-duration:8s] opacity-90"></div>
      
      {/* Sparkles Overlay (CSS Animation) */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-sparkle shadow-[0_0_10px_white]"></div>
         <div className="absolute top-3/4 left-1/3 w-3 h-3 bg-gold rounded-full animate-sparkle [animation-delay:1s] shadow-[0_0_15px_#C4AD70]"></div>
         <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-pink rounded-full animate-sparkle [animation-delay:2s] shadow-[0_0_10px_#FF2D9A]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-gold/30 shadow-sm animate-float">
             <Sparkles size={14} className="text-gold" />
             <span className="text-xs font-bold uppercase tracking-wider text-charcoal">Amman's #1 Luxury Salon</span>
          </div>
          
          <h1 className="font-serif text-5xl lg:text-7xl font-bold leading-tight text-charcoal drop-shadow-sm">
             {t('hero.title').split(' ').map((word, i) => (
                <span key={i} className={i === 2 || i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink via-purple-500 to-pink' : ''}>
                  {word}{' '}
                </span>
             ))}
          </h1>
          
          <p className="text-lg md:text-xl text-muted max-w-lg mx-auto lg:mx-0 font-light leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
             <Link to="/book" className="bg-cta-gradient text-white px-8 py-4 rounded-full font-bold shadow-glow hover:scale-105 transition-transform flex items-center justify-center gap-2">
               {t('cta.book')} <ArrowRight size={18} />
             </Link>
             <Link to="/ai-studio" className="bg-white text-charcoal border-2 border-charcoal/10 px-8 py-4 rounded-full font-bold hover:border-pink hover:text-pink transition-colors flex items-center justify-center gap-2">
               Try AI Studio
             </Link>
          </div>
        </div>

        {/* Visual Content - Arch Image */}
        <div className="relative hidden lg:block">
           <div className="absolute inset-0 bg-gold rounded-t-[300px] rounded-b-[20px] transform rotate-3 translate-x-4 translate-y-4 opacity-20 blur-xl"></div>
           <div className="relative w-full h-[600px] rounded-t-[300px] rounded-b-[20px] overflow-hidden border-4 border-white shadow-2xl">
              <img 
                src="https://picsum.photos/800/1000?random=10" 
                alt="Queen Hair Salon Interior" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/80 to-transparent p-8">
                 <p className="text-white font-serif text-2xl italic">"Where beauty meets royalty"</p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};