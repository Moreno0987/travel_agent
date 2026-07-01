import type { FormEvent, ReactNode } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Compass,
  Send,
} from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_NUMBER } from "../utils/whatsapp";

type InfoCardProps = {
  icon: ReactNode;
  title: string;
  text: string;
};

type FooterLink = {
  name: string;
  href: string;
};

function InfoCard({ icon, title, text }: InfoCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center space-x-4 hover:border-teal-100 hover:shadow-lg transition-all">
      <div className="bg-teal-50 text-teal-700 p-3 rounded-xl">{icon}</div>

      <div>
        <p className="font-bold text-slate-800 text-sm">{title}</p>
        <p className="text-slate-600 text-sm">{text}</p>
      </div>
    </div>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div>
      <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
        {title}
      </h4>

      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="text-slate-400 hover:text-teal-400 text-sm transition-colors"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Contact() {
  const currentYear = new Date().getFullYear();

  const quickLinks: FooterLink[] = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Tour Packages", href: "#tours" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact Us", href: "#contact" },
  ];

  const serviceLinks: FooterLink[] = [
    { name: "Airport Transfers", href: "#services" },
    { name: "Half-Day Tours", href: "#services" },
    { name: "Full-Day Tours", href: "#services" },
    { name: "Custom Day Trips", href: "#services" },
    { name: "Multi-Day Packages", href: "#services" },
  ];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const travelDate = String(formData.get("travelDate") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const whatsappMessage = [
      `Hi! My name is ${name}.`,
      `I'm planning a trip to Bali${travelDate ? ` around ${travelDate}` : ""}.`,
      service ? `Service interested in: ${service}.` : "",
      message,
    ]
      .filter(Boolean)
      .join(" ");

    const encodedMessage = encodeURIComponent(whatsappMessage);

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`,
      "_blank"
    );
  };

  return (
    <>
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-200 to-transparent" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-50/30 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm font-bold text-teal-700 tracking-widest uppercase">
              Get In Touch
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
              Ready to Explore Bali?
            </h2>

            <div className="h-1.5 w-16 bg-teal-700 mx-auto rounded-full" />

            <p className="text-slate-600 text-base sm:text-lg">
              We&apos;re here to make your Bali adventure unforgettable. Reach
              out via WhatsApp for the fastest response — we typically reply
              within minutes!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-2 space-y-5">
              <a
                href={getWhatsAppUrl("general")}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white hover:from-green-600 hover:to-green-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl group-hover:bg-white/30 transition-colors">
                    <MessageCircle className="h-7 w-7" />
                  </div>

                  <div>
                    <p className="font-bold text-lg">WhatsApp Us</p>
                    <p className="text-green-100 text-sm">+62 812-3624-7372</p>
                    <p className="text-green-200 text-xs mt-1">
                      Tap to start chatting →
                    </p>
                  </div>
                </div>
              </a>

              <InfoCard
                icon={<Phone className="h-5 w-5" />}
                title="Phone / Call"
                text="+62 812-3624-7372"
              />

              <InfoCard
                icon={<Mail className="h-5 w-5" />}
                title="Email"
                text="info@balieasyride.com"
              />

              <InfoCard
                icon={<MapPin className="h-5 w-5" />}
                title="Location"
                text="Bali, Indonesia"
              />

              <InfoCard
                icon={<Clock className="h-5 w-5" />}
                title="Working Hours"
                text="24/7 Available for Bookings"
              />
            </div>

            <div className="lg:col-span-3">
              <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  Send Us a Quick Message
                </h3>

                <p className="text-slate-600 text-sm mb-6">
                  Fill in your details and we&apos;ll get back to you via
                  WhatsApp within minutes.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Your Name
                      </label>

                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="e.g. John Smith"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="travelDate"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        Travel Date
                      </label>

                      <input
                        type="date"
                        id="travelDate"
                        name="travelDate"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Service Interested In
                    </label>

                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition-all"
                    >
                      <option value="">Select a service...</option>
                      <option value="Airport Transfer">Airport Transfer</option>
                      <option value="Half-Day Tour">Half-Day Tour</option>
                      <option value="Full-Day Tour">Full-Day Tour</option>
                      <option value="Custom Day Trip">Custom Day Trip</option>
                      <option value="Ubud Cultural Tour">
                        Ubud Cultural Tour
                      </option>
                      <option value="Sunset Temple Tour">
                        Sunset Temple Tour
                      </option>
                      <option value="North Bali Waterfalls">
                        North Bali Waterfalls
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your trip plans, number of guests, special requirements..."
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center space-x-2 bg-teal-700 hover:bg-teal-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-teal-700/20 hover:shadow-teal-800/30 transform hover:-translate-y-0.5 transition-all text-sm"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <p className="text-xs text-slate-400 text-center mt-2">
                    This form opens WhatsApp with your pre-filled message. No
                    data is stored.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <a
        href={getWhatsAppUrl("general")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl whatsapp-pulse hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-1 space-y-4">
              <a href="#home" className="flex items-center space-x-2 group">
                <div className="bg-teal-700 text-white p-2 rounded-lg">
                  <Compass className="h-5 w-5" />
                </div>

                <span className="text-lg font-extrabold tracking-wider text-white">
                  BALI EASY RIDE
                </span>
              </a>

              <p className="text-slate-400 text-sm leading-relaxed">
                Your trusted private driver service in Bali. Professional,
                affordable, and committed to making every trip memorable.
              </p>

              <div className="flex items-center space-x-3">
                <a
                  href="#"
                  className="bg-slate-800 hover:bg-teal-700 text-slate-400 hover:text-white w-9 h-9 rounded-lg transition-all inline-flex items-center justify-center"
                  aria-label="Instagram"
                >
                  <span className="text-xs font-extrabold">IG</span>
                </a>

                <a
                  href="#"
                  className="bg-slate-800 hover:bg-teal-700 text-slate-400 hover:text-white w-9 h-9 rounded-lg transition-all inline-flex items-center justify-center"
                  aria-label="Facebook"
                >
                  <span className="text-sm font-extrabold">f</span>
                </a>

                <a
                  href={getWhatsAppUrl("general")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 hover:bg-green-600 text-slate-400 hover:text-white w-9 h-9 rounded-lg transition-all inline-flex items-center justify-center"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            <FooterColumn title="Quick Links" links={quickLinks} />
            <FooterColumn title="Our Services" links={serviceLinks} />

            <div>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
                Contact
              </h4>

              <ul className="space-y-3">
                <li className="flex items-center space-x-3 text-sm text-slate-400">
                  <Phone className="h-4 w-4 text-teal-500 shrink-0" />
                  <span>+62 812-3624-7372</span>
                </li>

                <li className="flex items-center space-x-3 text-sm text-slate-400">
                  <Mail className="h-4 w-4 text-teal-500 shrink-0" />
                  <span>info@balieasyride.com</span>
                </li>

                <li className="flex items-center space-x-3 text-sm text-slate-400">
                  <MapPin className="h-4 w-4 text-teal-500 shrink-0" />
                  <span>Bali, Indonesia</span>
                </li>

                <li className="flex items-center space-x-3 text-sm text-slate-400">
                  <Clock className="h-4 w-4 text-teal-500 shrink-0" />
                  <span>24/7 Available</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-slate-500 text-xs">
              © {currentYear} Bali Easy Ride. All rights reserved.
            </p>

            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-slate-500 hover:text-teal-400 text-xs transition-colors"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="text-slate-500 hover:text-teal-400 text-xs transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}