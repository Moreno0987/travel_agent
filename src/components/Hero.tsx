import { Compass, CheckCircle2, Star, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-gradient-to-tr from-teal-50/50 via-white to-teal-50/20 overflow-hidden"
    >
      {/* Decorative Blob Shapes */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl transform translate-x-10 -translate-y-10" />
      <div className="absolute bottom-0 left-0 -z-10 w-80 h-80 bg-teal-100/30 rounded-full blur-3xl transform -translate-x-10 translate-y-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (Attention & Copywriting) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-teal-50 border border-teal-100 text-teal-800 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>Bali's Top-Rated Private Driver Service</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-slate-800 leading-tight">
              YOUR PERSONAL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 to-teal-900">
                BALI ADVENTURE.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Experience the magic of Bali at your own pace. Enjoy a professional, English-speaking driver, premium air-conditioned vehicle, and customizable itineraries tailored specifically to your dream trip.
            </p>

            {/* Core Value Quick Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
              <div className="flex items-center space-x-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0" />
                <span className="font-semibold text-sm">Professional English Speaking Drivers</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0" />
                <span className="font-semibold text-sm">Clean, Modern Premium Minivans</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0" />
                <span className="font-semibold text-sm">All-Inclusive (Fuel, Petrol, Parking)</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0" />
                <span className="font-semibold text-sm">No Hidden Costs / Cancel Anytime</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <a
                href="#tours"
                className="inline-flex items-center justify-center space-x-2 bg-teal-700 hover:bg-teal-800 text-white font-bold py-3.5 px-8 rounded-full shadow-xl shadow-teal-700/25 hover:shadow-teal-800/35 transform hover:-translate-y-0.5 transition-all text-base"
              >
                <Compass className="h-5 w-5" />
                <span>DISCOVER OUR TOURS</span>
              </a>
            </div>
          </div>

          {/* Right Column (Hero Visual Element) */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            {/* Background Decorative frame */}
            <div className="absolute inset-0 bg-teal-700/5 rounded-3xl transform rotate-3 -z-10 scale-95" />
            <div className="absolute inset-0 bg-teal-900/5 rounded-3xl transform -rotate-3 -z-10 scale-95" />
            
            {/* Main Driver & Car Image */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white max-w-md lg:max-w-full">
              <img
                src="/images/hero_driver.png"
                alt="Friendly Balinese driver welcoming guests beside a premium vehicle"
                className="w-full h-auto object-cover transform hover:scale-102 transition-transform duration-500"
              />
              {/* Image dark overlay on bottom gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Glassmorphic Trust Card 1 (Bottom Left) */}
            <div className="absolute -bottom-6 -left-4 bg-white/90 backdrop-blur-md shadow-xl border border-teal-50 rounded-2xl p-4 flex items-center space-x-3 max-w-[220px]">
              <div className="bg-teal-100 text-teal-800 p-2.5 rounded-xl">
                <Star className="h-6 w-6 fill-teal-700 text-teal-700" />
              </div>
              <div className="text-left">
                <p className="text-lg font-black text-slate-800 leading-none">4.9 / 5</p>
                <p className="text-xs text-slate-500 font-medium mt-1">500+ Guest Reviews</p>
              </div>
            </div>

            {/* Floating Glassmorphic Trust Card 2 (Top Right) */}
            <div className="absolute -top-6 -right-4 bg-white/90 backdrop-blur-md shadow-xl border border-teal-50 rounded-2xl p-4 flex items-center space-x-3 max-w-[220px]">
              <div className="bg-teal-100 text-teal-800 p-2.5 rounded-xl">
                <ShieldCheck className="h-6 w-6 text-teal-700" />
              </div>
              <div className="text-left">
                <p className="text-sm font-extrabold text-slate-800 leading-tight">Licensed Driver</p>
                <p className="text-xs text-teal-700 font-bold mt-0.5">Government Approved</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
