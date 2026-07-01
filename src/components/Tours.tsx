import { MapPin, Clock, Camera, TreePalm, Mountain, Sunset, Star, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, type WhatsAppTemplateKey } from '../utils/whatsapp';

interface TourItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  priceUsd: string;
  priceIdr: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
  templateKey: WhatsAppTemplateKey;
  gradient: string;
  badge?: string;
  image: string;
}

export default function Tours() {
  const tours: TourItem[] = [
    {
      id: 'ubud-cultural',
      title: 'Ubud Cultural Highlights',
      subtitle: 'The Heart of Balinese Culture',
      description:
        `Immerse yourself in Bali's cultural soul. Explore the sacred Monkey Forest, the stunning Tegallalang Rice Terraces, and the ancient Tirta Empul water temple.`,
      duration: '8-10 hours',
      priceUsd: '$70',
      priceIdr: 'IDR 1,050k',
      highlights: ['Monkey Forest Sanctuary', 'Tegallalang Rice Terraces', 'Tirta Empul Temple', 'Ubud Art Market'],
      icon: TreePalm,
      templateKey: 'ubud',
      gradient: 'from-emerald-600 to-teal-700',
      badge: 'Most Popular',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    },
    {
      id: 'sunset-temple',
      title: 'Sunset Temple Tour',
      subtitle: 'Magical Golden Hour Experience',
      description:
        'Witness the legendary Kecak Fire Dance at Uluwatu Temple perched on dramatic sea cliffs. Includes stops at Garuda Wisnu Kencana and a beachside seafood dinner.',
      duration: '6-8 hours',
      priceUsd: '$55',
      priceIdr: 'IDR 825k',
      highlights: ['Uluwatu Cliff Temple', 'Kecak Fire Dance', 'GWK Cultural Park', 'Jimbaran Bay Dinner'],
      icon: Sunset,
      templateKey: 'sunset',
      gradient: 'from-amber-500 to-orange-600',
      image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80',
    },
    {
      id: 'north-bali-waterfalls',
      title: 'North Bali Waterfalls',
      subtitle: 'Adventure Through Hidden Paradises',
      description:
        `Chase the most spectacular waterfalls in Bali's lush northern highlands. Swim in pristine natural pools, trek through tropical jungle, and discover hidden gems.`,
      duration: '10-12 hours',
      priceUsd: '$85',
      priceIdr: 'IDR 1,275k',
      highlights: ['Sekumpul Waterfall', 'Gitgit Twin Waterfall', 'Handara Iconic Gate', 'Ulun Danu Temple'],
      icon: Mountain,
      templateKey: 'waterfall',
      gradient: 'from-cyan-600 to-blue-700',
      badge: 'Adventure',
      image: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=800&q=80',
    },
  ];

  return (
    <section id="tours" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-200 to-transparent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-50/40 rounded-full blur-3xl -z-10" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-50/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-teal-700 tracking-widest uppercase">
            Curated Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            Signature Tour Packages
          </h2>
          <div className="h-1.5 w-16 bg-teal-700 mx-auto rounded-full" />
          <p className="text-slate-600 text-base sm:text-lg">
            Hand-picked itineraries designed to show you the best of Bali. Each tour includes a private driver,
            air-conditioned vehicle, fuel, and parking — no hidden fees.
          </p>
        </div>

        {/* Tour Cards */}
        <div className="space-y-12">
          {tours.map((tour, index) => {
            const IconComponent = tour.icon;
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={tour.id}
                className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl hover:shadow-teal-700/5 transition-all duration-500 overflow-hidden group`}
              >
                {/* Image Side */}
                <div className="lg:w-5/12 relative overflow-hidden min-h-[280px]">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${tour.gradient} opacity-30 mix-blend-multiply`} />
                  {/* Badge */}
                  {tour.badge && (
                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-black px-3 py-1.5 rounded-full shadow-md flex items-center space-x-1.5">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span>{tour.badge}</span>
                    </span>
                  )}
                  {/* Duration pill */}
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center space-x-1.5">
                    <Clock className="h-3 w-3" />
                    <span>{tour.duration}</span>
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:w-7/12 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    {/* Icon + Title */}
                    <div className="flex items-start space-x-4 mb-4">
                      <div className={`bg-gradient-to-br ${tour.gradient} text-white p-3 rounded-2xl shrink-0 shadow-lg`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-800">
                          {tour.title}
                        </h3>
                        <p className="text-sm text-teal-700 font-semibold mt-0.5">{tour.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                      {tour.description}
                    </p>

                    {/* Highlights */}
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {tour.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-center space-x-2 text-sm text-slate-700">
                          <div className="w-1.5 h-1.5 bg-teal-500 rounded-full shrink-0" />
                          <span className="font-medium">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price + CTA */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-slate-100">
                    <div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-3xl font-black text-teal-700">{tour.priceUsd}</span>
                        <span className="text-sm text-slate-400 font-medium">/ person</span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">approx. {tour.priceIdr}</p>
                    </div>
                    <a
                      href={getWhatsAppUrl(tour.templateKey)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 bg-teal-700 hover:bg-teal-800 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-teal-700/20 hover:shadow-teal-800/30 transform hover:-translate-y-0.5 transition-all text-sm"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Book This Tour</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Tour CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-teal-700 to-teal-900 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/4 translate-y-1/4" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 bg-white/15 text-teal-100 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Camera className="h-3.5 w-3.5" />
              <span>Fully Customizable</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {`Can't find the perfect tour?`}
            </h3>
            <p className="text-teal-100 text-base sm:text-lg max-w-xl mx-auto">
              Tell us your dream Bali itinerary and we'll create a 100% custom experience just for you.
              No limits, no fixed routes — just your perfect day.
            </p>
            <a
              href={getWhatsAppUrl('custom')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-white hover:bg-teal-50 text-teal-800 font-bold py-3.5 px-8 rounded-full shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all text-base mt-2"
            >
              <MapPin className="h-5 w-5" />
              <span>CREATE MY CUSTOM TOUR</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
