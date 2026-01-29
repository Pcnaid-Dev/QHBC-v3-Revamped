import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS_INFO, SOCIAL_LINKS } from '../data/business';
import { translations } from '../data/i18n';
import { Menu, X, Globe, Instagram, Phone, MapPin, Clock } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const t = (key: string) => translations[lang][key] || key;
  const isRTL = lang === 'ar';

  const toggleLang = () => setLang(prev => prev === 'en' ? 'ar' : 'en');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/services', label: t('nav.services') },
    { to: '/offers', label: t('nav.offers') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/ai-studio', label: t('nav.ai'), highlight: true },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <div className={`min-h-screen flex flex-col ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Top Bar */}
      <div className="bg-charcoal text-white text-xs py-2 px-4 hidden md:flex justify-between items-center z-50 relative">
        <div className="flex gap-4">
           <span className="flex items-center gap-1"><Phone size={12} className="text-gold" /> {BUSINESS_INFO.phonePrimary}</span>
           <span className="flex items-center gap-1"><Clock size={12} className="text-gold" /> {BUSINESS_INFO.openHours}</span>
        </div>
        <div className="flex gap-3">
          {SOCIAL_LINKS.map(s => (
             <a key={s.platform} href={s.url} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors text-white/80 uppercase tracking-wider text-[10px]">
                {s.platform}
             </a>
          ))}
        </div>
      </div>

      {/* Sticky Header */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center">
             <h1 className={`font-serif text-2xl md:text-3xl font-bold tracking-tight text-charcoal ${scrolled ? '' : 'lg:text-charcoal'}`}>
                Queen<span className="text-pink">.</span>
             </h1>
             <span className="text-[10px] tracking-[0.2em] uppercase text-gold font-semibold hidden md:block">Beauty Center</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link 
                key={link.to} 
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-pink ${
                  location.pathname === link.to ? 'text-pink font-semibold' : 'text-charcoal'
                } ${link.highlight ? 'text-orchid animate-pulse' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <button onClick={toggleLang} className="flex items-center gap-1 text-xs font-bold border border-gold/30 px-2 py-1 rounded-full hover:bg-gold/10 transition-colors">
              <Globe size={14} /> {lang === 'en' ? 'AR' : 'EN'}
            </button>
            <Link to="/book" className="bg-charcoal text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-pink transition-colors shadow-lg hover:shadow-pink/30">
              {t('nav.book')}
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 lg:hidden">
             <button onClick={toggleLang} className="text-xs font-bold text-charcoal flex items-center gap-1">
               {lang === 'en' ? 'AR' : 'EN'}
             </button>
             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-charcoal p-2">
               {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
             </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col p-6 animate-float-in">
            {navLinks.map(link => (
              <Link 
                key={link.to} 
                to={link.to}
                className="py-3 text-lg font-medium border-b border-gray-50 text-charcoal hover:text-pink"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/book" className="mt-6 bg-pink text-white w-full py-3 rounded-lg text-center font-bold shadow-lg">
              {t('nav.book')}
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-0 min-h-[60vh]">
        {React.cloneElement(children as React.ReactElement<any>, { t, lang, isRTL })}
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-white pt-16 pb-8 border-t-4 border-gold">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
             <h2 className="font-serif text-3xl font-bold">Queen<span className="text-pink">.</span></h2>
             <p className="text-white/60 text-sm leading-relaxed">
               {isRTL ? BUSINESS_INFO.nameAr : BUSINESS_INFO.nameEn} <br/>
               {t('hero.subtitle')}
             </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-gold font-bold uppercase tracking-widest text-sm">Contact</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-pink mt-1 shrink-0" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-pink shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phonePrimary}`}>{BUSINESS_INFO.phonePrimary}</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-pink shrink-0" />
                <span>{BUSINESS_INFO.openHours}</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="space-y-4">
             <h3 className="text-gold font-bold uppercase tracking-widest text-sm">Explore</h3>
             <ul className="space-y-2 text-sm text-white/80">
                <li><Link to="/services" className="hover:text-pink transition-colors">Services</Link></li>
                <li><Link to="/offers" className="hover:text-pink transition-colors">Offers</Link></li>
                <li><Link to="/academy" className="hover:text-pink transition-colors">Academy</Link></li>
                <li><Link to="/ai-studio" className="hover:text-orchid text-pink transition-colors">AI Studio</Link></li>
             </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-gold font-bold uppercase tracking-widest text-sm">Follow Us</h3>
            <div className="flex gap-4">
              {SOCIAL_LINKS.slice(0,4).map(s => (
                <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink hover:text-white transition-all">
                  <span className="text-xs">{s.label[0]}</span>
                </a>
              ))}
            </div>
            <p className="text-xs text-white/40 mt-4">
               {t('footer.rights')} &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};