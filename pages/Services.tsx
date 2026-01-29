import React, { useState } from 'react';
import { SERVICES } from '../data/services';
import { Link } from 'react-router-dom';

export const ServicesPage: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'hair', 'makeup', 'nails', 'lashes', 'bridal', 'academy'];
  
  const filteredServices = filter === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === filter);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-center mb-6">Our Services</h1>
      <p className="text-center text-muted max-w-2xl mx-auto mb-12">
        Indulge in our premium treatments designed to make you shine.
      </p>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
               filter === cat 
               ? 'bg-charcoal text-white shadow-lg' 
               : 'bg-white border border-gray-200 text-muted hover:border-pink hover:text-pink'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map(service => (
          <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-glow transition-all group">
             <div className="h-64 overflow-hidden relative">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-charcoal px-3 py-1 rounded-full text-xs font-bold">
                   {service.category.toUpperCase()}
                </div>
             </div>
             <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="font-bold text-xl text-charcoal">{service.title}</h3>
                   <span className="text-gold font-bold text-sm whitespace-nowrap">{service.price}</span>
                </div>
                <p className="text-muted text-sm mb-6 leading-relaxed h-10 line-clamp-2">{service.description}</p>
                <Link to="/book" className="block w-full py-3 text-center border-2 border-charcoal/10 rounded-lg font-bold text-charcoal hover:bg-pink hover:border-pink hover:text-white transition-colors">
                   Book Now
                </Link>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};