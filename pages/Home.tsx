import React from 'react';
import { Hero } from '../components/Hero';
import { SERVICES, OFFERS } from '../data/services';
import { SOCIAL_LINKS, BUSINESS_INFO } from '../data/business';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, MapPin, Instagram, Video } from 'lucide-react';

interface HomeProps {
  t: (key: string) => string;
}

export const Home: React.FC<HomeProps> = ({ t }) => {
  const featuredServices = SERVICES.slice(0, 4);

  return (
    <div className="space-y-20 pb-20">
      <Hero t={t} />

      {/* Why Queen Hair Section */}
      <section className="container mx-auto px-4">
         <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-charcoal">{t('section.why')}</h2>
            <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Premium Products", desc: "Only the best international brands for your hair and skin.", icon: "✨" },
              { title: "Expert Stylists", desc: "Highly trained professionals specializing in modern trends.", icon: "💇‍♀️" },
              { title: "Royal Atmosphere", desc: "Relax in our luxurious, private, and comfortable suites.", icon: "👑" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-glow transition-all hover:-translate-y-2 border border-gray-50 text-center group">
                 <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                 <h3 className="font-bold text-xl mb-2 text-charcoal">{item.title}</h3>
                 <p className="text-muted">{item.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Featured Services */}
      <section className="bg-ivory py-16">
         <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
               <div>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2">{t('section.services')}</h2>
                  <p className="text-muted">Discover our most requested treatments</p>
               </div>
               <Link to="/services" className="hidden md:flex items-center gap-2 text-pink font-semibold hover:gap-3 transition-all">
                  View Menu <ArrowRight size={18} />
               </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {featuredServices.map(service => (
                  <div key={service.id} className="group relative overflow-hidden rounded-xl h-[400px] cursor-pointer shadow-md">
                     <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                     <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                     <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        <span className="text-xs font-bold bg-pink/90 px-2 py-1 rounded text-white mb-2 inline-block uppercase tracking-wider">{service.category}</span>
                        <h3 className="font-bold text-xl mb-1">{service.title}</h3>
                        <p className="text-white/80 text-sm mb-4 line-clamp-2">{service.description}</p>
                        <Link to="/book" className="inline-block border border-white/40 hover:bg-white hover:text-charcoal px-4 py-2 rounded-full text-sm transition-colors">
                           Book Now
                        </Link>
                     </div>
                  </div>
               ))}
            </div>
            
            <div className="mt-8 text-center md:hidden">
               <Link to="/services" className="text-pink font-bold border-b border-pink pb-1">View Full Menu</Link>
            </div>
         </div>
      </section>

      {/* Offers Slider (Simple Flex) */}
      <section className="container mx-auto px-4">
         <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center">{t('section.offers')}</h2>
         <div className="flex flex-nowrap overflow-x-auto gap-6 pb-8 snap-x">
            {OFFERS.map(offer => (
               <div key={offer.id} className="min-w-[300px] bg-white rounded-2xl shadow-soft border border-gold/20 p-6 snap-center flex flex-col relative overflow-hidden">
                  {offer.badge && (
                    <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                      {offer.badge}
                    </div>
                  )}
                  <h3 className="font-bold text-xl mb-2 text-orchid">{offer.title}</h3>
                  <p className="text-muted text-sm mb-4 flex-grow">{offer.description}</p>
                  <div className="flex items-center gap-3 mb-4">
                     <span className="text-muted line-through text-sm">{offer.originalPrice}</span>
                     <span className="text-pink font-bold text-2xl">{offer.discountedPrice}</span>
                  </div>
                  <Link to="/book" className="w-full text-center bg-charcoal text-white py-2 rounded-lg hover:bg-pink transition-colors">
                     Claim Offer
                  </Link>
               </div>
            ))}
         </div>
      </section>

      {/* Social Hub */}
      <section className="bg-charcoal text-white py-20 relative overflow-hidden">
         {/* Background Elements */}
         <div className="absolute top-0 left-0 w-64 h-64 bg-pink rounded-full blur-[100px] opacity-20"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-orchid rounded-full blur-[120px] opacity-20"></div>

         <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
               <h2 className="font-serif text-4xl font-bold mb-4">@queen.beauty.jo</h2>
               <p className="text-white/60">Follow our latest transformations</p>
               <div className="flex justify-center gap-4 mt-6">
                 {SOCIAL_LINKS.filter(l => ['instagram','tiktok','facebook'].includes(l.platform)).map(s => (
                   <a key={s.platform} href={s.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full hover:bg-pink transition-colors">
                      <span className="capitalize text-sm font-semibold">{s.platform}</span>
                   </a>
                 ))}
               </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[1,2,3,4].map(i => (
                 <div key={i} className="aspect-square bg-white/5 rounded-xl overflow-hidden group relative border border-white/10">
                    <img src={`https://picsum.photos/400/400?random=${20+i}`} alt="Social post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <Instagram className="text-white" />
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>
      
      {/* Map & Quick Contact */}
      <section className="container mx-auto px-4">
         <div className="bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center bg-ivory">
               <h3 className="font-serif text-3xl font-bold mb-6 text-charcoal">Visit Our Salon</h3>
               <div className="space-y-6">
                  <div className="flex items-start gap-4">
                     <div className="bg-gold/20 p-3 rounded-full text-gold2"><MapPin size={24} /></div>
                     <div>
                        <p className="font-bold text-charcoal">Address</p>
                        <p className="text-muted text-sm">{BUSINESS_INFO.address}</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="bg-gold/20 p-3 rounded-full text-gold2"><Star size={24} /></div>
                     <div>
                        <p className="font-bold text-charcoal">Opening Hours</p>
                        <p className="text-muted text-sm">{BUSINESS_INFO.openHours}</p>
                     </div>
                  </div>
               </div>
               <a href={BUSINESS_INFO.googleMapsUrl} target="_blank" rel="noreferrer" className="mt-8 inline-block text-center border-2 border-charcoal text-charcoal py-3 px-6 rounded-full font-bold hover:bg-charcoal hover:text-white transition-colors">
                  Get Directions
               </a>
            </div>
            <div className="h-[300px] md:h-auto bg-gray-200 relative">
               <iframe 
                 title="Salon Location"
                 src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3385.297495574744!2d35.972203000000005!3d31.932459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzHCsDU1JzU2LjkiTiAzNcKwNTgnMTkuOSJF!5e0!3m2!1sen!2sjo!4v1714838491234!5m2!1sen!2sjo" 
                 width="100%" 
                 height="100%" 
                 style={{border:0}} 
                 allowFullScreen 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
               ></iframe>
            </div>
         </div>
      </section>
    </div>
  );
};