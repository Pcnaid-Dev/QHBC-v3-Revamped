import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { AIStudio } from './pages/AIStudio';
import { ServicesPage } from './pages/Services';
import { BookingPage } from './pages/Booking';

const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="container mx-auto px-4 py-20 text-center">
    <h1 className="text-4xl font-serif font-bold text-charcoal mb-4">{title}</h1>
    <p className="text-muted">This page is under construction. Please check back soon!</p>
  </div>
);

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home t={(k) => k} />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/bridal" element={<ServicesPage />} /> {/* Could use params to filter automatically */}
          <Route path="/nails" element={<ServicesPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/ai-studio" element={<AIStudio />} />
          <Route path="/offers" element={<PlaceholderPage title="Offers & Packages" />} />
          <Route path="/gallery" element={<PlaceholderPage title="Gallery" />} />
          <Route path="/academy" element={<PlaceholderPage title="Academy" />} />
          <Route path="/contact" element={<PlaceholderPage title="Contact Us" />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;