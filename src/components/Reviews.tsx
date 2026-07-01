import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface Review {
  id: string;
  name: string;
  country: string;
  avatar: string;
  rating: number;
  title: string;
  text: string;
  tourType: string;
  date: string;
}

export default function Reviews() {
  const reviews: Review[] = [
    {
      id: '1',
      name: 'Sarah Mitchell',
      country: '🇦🇺 Australia',
      avatar: 'SM',
      rating: 5,
      title: 'Absolutely incredible experience!',
      text: 'Our driver Ketut was punctual, friendly, and incredibly knowledgeable about Balinese culture. He took us to hidden gems we would never have found on our own. The car was spotless and the AC was a lifesaver in the tropical heat. Highly recommend!',
      tourType: 'Full-Day Tour',
      date: 'March 2024',
    },
    {
      id: '2',
      name: 'James Cooper',
      country: '🇬🇧 United Kingdom',
      avatar: 'JC',
      rating: 5,
      title: 'Best decision of our Bali trip',
      text: "We booked the Ubud Cultural Highlights tour and it exceeded all expectations. The rice terraces were breathtaking and the Monkey Forest was unforgettable. Our driver knew exactly when to visit each spot to avoid crowds. Can't wait to come back!",
      tourType: 'Ubud Cultural Tour',
      date: 'February 2024',
    },
    {
      id: '3',
      name: 'Emma & David',
      country: '🇨🇦 Canada',
      avatar: 'ED',
      rating: 5,
      title: 'Seamless airport transfer',
      text: 'After a 16-hour flight, being greeted at the airport with a warm smile and cold water bottle was a dream. The driver tracked our flight and was ready right as we came through arrivals. Super professional service at a fair price.',
      tourType: 'Airport Transfer',
      date: 'April 2024',
    },
    {
      id: '4',
      name: 'Takeshi Yamamoto',
      country: '🇯🇵 Japan',
      avatar: 'TY',
      rating: 5,
      title: 'Perfect sunset at Uluwatu',
      text: 'The Sunset Temple Tour was magical. Watching the Kecak dance as the sun dipped below the horizon at Uluwatu was a once-in-a-lifetime moment. Our driver also surprised us with the most amazing Jimbaran seafood dinner spot. Thank you!',
      tourType: 'Sunset Temple Tour',
      date: 'January 2024',
    },
    {
      id: '5',
      name: 'Lisa & Mark',
      country: '🇺🇸 United States',
      avatar: 'LM',
      rating: 5,
      title: 'Custom tour was worth every penny',
      text: 'We had a long list of places we wanted to see, and our driver helped us create the perfect 12-hour itinerary covering East Bali. The flexibility to stop wherever we wanted, spend more time at places we loved, and skip what we didn\'t — priceless.',
      tourType: 'Custom Day Trip',
      date: 'May 2024',
    },
    {
      id: '6',
      name: 'Sophie Laurent',
      country: '🇫🇷 France',
      avatar: 'SL',
      rating: 5,
      title: 'Waterfalls tour was breathtaking',
      text: 'The North Bali Waterfalls tour took us through the most beautiful landscapes I have ever seen. Sekumpul Waterfall was absolutely spectacular. Our driver was incredibly patient as we spent ages taking photos. A must-do experience!',
      tourType: 'North Bali Waterfalls',
      date: 'March 2024',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Show 3 cards on desktop, 1 on mobile
  const getVisibleReviews = () => {
    const visible: Review[] = [];
    for (let i = 0; i < 3; i++) {
      visible.push(reviews[(activeIndex + i) % reviews.length]);
    }
    return visible;
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-200 to-transparent" />
      <div className="absolute top-20 right-10 text-teal-100 opacity-30 -z-0">
        <Quote className="h-60 w-60" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-bold text-teal-700 tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            What Our Guests Say
          </h2>
          <div className="h-1.5 w-16 bg-teal-700 mx-auto rounded-full" />
          <p className="text-slate-600 text-base sm:text-lg">
            Don't just take our word for it — hear from travelers who have explored Bali with us.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-16 mb-14">
          <div className="text-center">
            <p className="text-3xl sm:text-4xl font-black text-teal-700">4.9</p>
            <div className="flex items-center justify-center space-x-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="text-3xl sm:text-4xl font-black text-teal-700">500+</p>
            <p className="text-xs text-slate-500 font-medium mt-2">Happy Guests</p>
          </div>
          <div className="text-center">
            <p className="text-3xl sm:text-4xl font-black text-teal-700">98%</p>
            <p className="text-xs text-slate-500 font-medium mt-2">Would Recommend</p>
          </div>
        </div>

        {/* Review Cards Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={goPrev}
            className="absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-teal-50 text-slate-600 hover:text-teal-700 p-2.5 rounded-full shadow-lg border border-slate-100 transition-all hover:-translate-y-1/2 hover:scale-110"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={goNext}
            className="absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-teal-50 text-slate-600 hover:text-teal-700 p-2.5 rounded-full shadow-lg border border-slate-100 transition-all hover:-translate-y-1/2 hover:scale-110"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
            {getVisibleReviews().map((review, i) => (
              <div
                key={`${review.id}-${activeIndex}-${i}`}
                className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between hover:shadow-xl hover:border-teal-100 transition-all duration-300 relative"
              >
                {/* Quote icon */}
                <div className="absolute top-4 right-4 text-teal-100">
                  <Quote className="h-8 w-8" />
                </div>

                <div>
                  {/* Stars */}
                  <div className="flex items-center space-x-0.5 mb-4">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Title */}
                  <h4 className="font-bold text-slate-800 text-base mb-2">{review.title}</h4>

                  {/* Text */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">"{review.text}"</p>
                </div>

                {/* Author */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{review.name}</p>
                      <p className="text-xs text-slate-500">{review.country}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold bg-teal-50 text-teal-700 px-2 py-1 rounded-full">
                      {review.tourType}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots indicator */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex ? 'w-8 bg-teal-700' : 'w-2 bg-slate-300 hover:bg-teal-400'
                }`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
