import React, { useState } from 'react';
import { SERVICES } from '../data/services';
import { BUSINESS_INFO } from '../data/business';
import { MessageCircle, Phone, CheckCircle } from 'lucide-react';

export const BookingPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    note: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const generateWhatsAppLink = () => {
    const text = `Hello Queen Beauty Center, I would like to book an appointment.\n\nName: ${formData.name}\nService: ${formData.service}\nDate: ${formData.date}\nPhone: ${formData.phone}\nNote: ${formData.note}`;
    return `https://wa.me/${BUSINESS_INFO.phonePrimary.replace('+', '')}?text=${encodeURIComponent(text)}`;
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center container mx-auto px-4">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-glow text-center max-w-lg w-full">
           <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
             <CheckCircle size={40} />
           </div>
           <h2 className="font-serif text-3xl font-bold mb-4">Almost Done!</h2>
           <p className="text-muted mb-8">
             To confirm your appointment instantly, please send your booking details via WhatsApp or Messenger.
           </p>
           
           <div className="space-y-4">
             <a href={generateWhatsAppLink()} target="_blank" rel="noreferrer" className="block w-full bg-[#25D366] text-white py-4 rounded-xl font-bold hover:shadow-lg transition-shadow flex items-center justify-center gap-2">
               <MessageCircle /> Send via WhatsApp
             </a>
             <a href={`tel:${BUSINESS_INFO.phonePrimary}`} className="block w-full bg-charcoal text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
               <Phone /> Call to Confirm
             </a>
           </div>
           
           <button onClick={() => setSubmitted(false)} className="mt-6 text-sm text-muted underline">
             Edit Details
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="bg-white rounded-3xl shadow-soft p-8 md:p-12 border border-gray-100">
        <div className="text-center mb-10">
          <h1 className="font-serif text-4xl font-bold mb-2">Book Appointment</h1>
          <p className="text-muted">Fill out the form below and we'll get you ready for the royal treatment.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-charcoal mb-2">Full Name</label>
              <input required type="text" name="name" onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-pink focus:border-transparent outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-charcoal mb-2">Phone Number</label>
              <input required type="tel" name="phone" onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-pink focus:border-transparent outline-none" />
            </div>
          </div>

          <div>
             <label className="block text-sm font-bold text-charcoal mb-2">Service</label>
             <select required name="service" onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-pink focus:border-transparent outline-none">
                <option value="">Select a Service...</option>
                {SERVICES.map(s => (
                  <option key={s.id} value={s.title}>{s.title} ({s.price})</option>
                ))}
             </select>
          </div>

          <div>
             <label className="block text-sm font-bold text-charcoal mb-2">Preferred Date</label>
             <input required type="date" name="date" onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-pink focus:border-transparent outline-none" />
          </div>

          <div>
             <label className="block text-sm font-bold text-charcoal mb-2">Notes (Optional)</label>
             <textarea name="note" rows={3} onChange={handleChange} placeholder="Any specific requirements?" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-pink focus:border-transparent outline-none"></textarea>
          </div>

          <button type="submit" className="w-full bg-pink text-white font-bold py-4 rounded-xl shadow-lg hover:bg-orchid transition-colors text-lg">
             Proceed to Confirmation
          </button>
        </form>
      </div>
    </div>
  );
};