import React from 'react';
import { Plane, Clock, Compass, MapPin, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl, type WhatsAppTemplateKey } from '../utils/whatsapp';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  priceUsd: string;
  priceIdr: string;
  icon: React.ComponentType<{ className?: string }>;
  templateKey: WhatsAppTemplateKey;
  badge?: string;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      id: 'airport-transfer',
      title: 'Airport Transfers',
      description: 'Stress-free pick-up or drop-off at Ngurah Rai Airport (DPS) directly to your hotel. Includes meet-and-greet, assistance with luggage, and toll fees.',
      priceUsd: '$30',
      priceIdr: 'IDR 450k',
      icon: Plane,
      templateKey: 'airport',
      badge: 'Popular',
    },
    {
      id: 'half-day-tour',
      title: 'Half-Day Tours',
      description: 'Ideal for quick escapes (up to 6 hours). Visit Uluwatu temple for the sunset Kecak dance, explore Kuta beaches, or enjoy Jimbaran seafood dinner.',
      priceUsd: '$45',
      priceIdr: 'IDR 675k',
      icon: Clock,
      templateKey: 'halfDay',
    },
    {
      id: 'full-day-tour',
      title: 'Full-Day Tours',
      description: 'Comprehensive day trips (up to 10 hours) exploring Ubud’s sacred sanctuaries, historic water temples, rice terraces, and dramatic jungle waterfalls.',
      priceUsd: '$70',
      priceIdr: 'IDR 1,050k',
      icon: Compass,
      templateKey: 'fullDay',
      badge: 'Best Value',
    },
    {
      id: 'custom-day-trip',
      title: 'Custom Day Trips',
      description: 'Total freedom (up to 12 hours) to chart your own Bali itinerary. Go off the beaten path, visit East Bali, Nusa Penida, or build a unique custom route.',
      priceUsd: '$85',
      priceIdr: 'IDR 1,275k',
      icon: MapPin,
      templateKey: 'custom',
    },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-teal-700 tracking-widest uppercase">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            Professional & Safe Travel Services
          </h2>
          <div className="h-1.5 w-16 bg-teal-700 mx-auto rounded-full" />
          <p className="text-slate-600 text-base sm:text-lg">
            Choose from our pre-planned service models or completely customize your travel itinerary. All cars are modern, well-maintained, and air-conditioned.
          </p>
        </div>

        {/* Services Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between hover:shadow-2xl hover:shadow-teal-700/5 hover:border-teal-700/30 transform hover:-translate-y-1.5 transition-all duration-300 relative group"
              >
                {/* Popular / Badge */}
                {service.badge && (
                  <span className="absolute top-4 right-4 bg-teal-50 text-teal-800 text-xs font-black px-2.5 py-1 rounded-full border border-teal-100">
                    {service.badge}
                  </span>
                )}

                <div>
                  {/* Icon Wrapper */}
                  <div className="bg-teal-50 text-teal-700 p-3.5 rounded-2xl w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-teal-700 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="h-7 w-7" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold font-heading text-slate-800 mb-3 text-left">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 text-left">
                    {service.description}
                  </p>
                </div>

                {/* Price & Action */}
                <div className="border-t border-slate-50 pt-4 mt-auto">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-slate-400 text-xs font-semibold">Starting from</span>
                    <div className="text-right">
                      <p className="text-2xl font-black text-teal-700">{service.priceUsd}</p>
                      <p className="text-xs text-slate-500 font-medium">approx. {service.priceIdr}</p>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl(service.templateKey)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full bg-teal-50 hover:bg-teal-700 text-teal-700 hover:text-white font-bold py-2.5 px-4 rounded-xl transition-all duration-200 group-hover:bg-teal-500/10 group-hover:text-teal-700 group-hover:hover:bg-teal-700 group-hover:hover:text-white text-sm"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
