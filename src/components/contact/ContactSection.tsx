import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2, ChevronDown, ChevronUp, Sparkles, Truck } from 'lucide-react';
import { FAQS_DATA } from '../../data/faqsData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let text = `*NEW WEBSITE CONTACT INQUIRY — HANDMADE TREASURES*\n`;
    text += `──────────────────────\n`;
    text += `*Name:* ${formData.name}\n`;
    text += `*Phone:* ${formData.phone}\n`;
    if (formData.email) text += `*Email:* ${formData.email}\n`;
    text += `*City:* ${formData.city || 'Sukkur'}\n`;
    text += `*Message:* ${formData.message}\n`;
    text += `──────────────────────\n`;

    const url = `https://wa.me/923048844719?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-cream dark:bg-darkbg relative overflow-hidden font-sans transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-deeprose dark:text-blush-300 text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span>Studio & Customer Care</span>
          </div>
          <h2 className="font-extrabold text-3xl sm:text-4xl text-charcoal dark:text-darkbg-text mb-3 tracking-tight">
            Get in Touch & Visit Us
          </h2>
          <p className="font-bold text-lg sm:text-xl text-rosegold-dark dark:text-rosegold-light">
            Based in Sukkur, delivering handmade love nationwide
          </p>
        </div>

        {/* 2-Column Grid: Left Contact Info Cards & FAQs, Right Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Business Info & FAQs (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 4 Info Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Sukkur Location */}
              <div className="p-5 rounded-3xl bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border shadow-soft flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-blush-100 dark:bg-darkbg-paper flex items-center justify-center text-deeprose dark:text-blush-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-charcoal dark:text-darkbg-text">Location</h4>
                  <p className="text-xs text-charcoal-muted dark:text-darkbg-muted mt-0.5 font-normal">
                    <strong>Sukkur, Sindh, Pakistan</strong>
                  </p>
                  <p className="text-[11px] text-rosegold-dark dark:text-rosegold-light mt-1 font-semibold">
                    Studio Pickup & Local Delivery Available
                  </p>
                </div>
              </div>

              {/* Card 2: Nationwide Delivery */}
              <div className="p-5 rounded-3xl bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border shadow-soft flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-blush-100 dark:bg-darkbg-paper flex items-center justify-center text-blush-600 dark:text-blush-300 shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-charcoal dark:text-darkbg-text">Nationwide Shipping</h4>
                  <p className="text-xs text-charcoal-muted dark:text-darkbg-muted mt-0.5 font-normal">
                    <strong>All Cities in Pakistan</strong>
                  </p>
                  <p className="text-[11px] text-rosegold-dark dark:text-rosegold-light mt-1 font-semibold">
                    Express 2–4 Day Tracked Delivery
                  </p>
                </div>
              </div>

              {/* Card 3: WhatsApp & Phone */}
              <a
                href="https://wa.me/923048844719"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-3xl bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border shadow-soft flex items-start gap-3.5 hover:border-wagreen transition-all group"
              >
                <div className="w-10 h-10 rounded-2xl bg-wagreen/15 flex items-center justify-center text-wagreen shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 fill-wagreen text-wagreen" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-charcoal dark:text-darkbg-text group-hover:text-wagreen-dark transition-colors">
                    Phone / WhatsApp
                  </h4>
                  <p className="text-xs font-bold text-charcoal dark:text-darkbg-text mt-0.5">
                    0304 8844719
                  </p>
                  <p className="text-[11px] text-wagreen-dark font-bold mt-1">
                    Tap to Chat Directly
                  </p>
                </div>
              </a>

              {/* Card 4: Email & Instagram */}
              <div className="p-5 rounded-3xl bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border shadow-soft flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-blush-100 dark:bg-darkbg-paper flex items-center justify-center text-rosegold-dark dark:text-rosegold-light shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-sm text-charcoal dark:text-darkbg-text">Email & Social</h4>
                  <p className="text-xs text-charcoal-muted dark:text-darkbg-muted mt-0.5 truncate font-normal">
                    handmade_treasures@gmail.com
                  </p>
                  <a
                    href="https://instagram.com/handmade.__.treasures"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-deeprose dark:text-blush-300 font-bold mt-1 block hover:underline"
                  >
                    @handmade.__.treasures
                  </a>
                </div>
              </div>
            </div>

            {/* FAQs Accordion */}
            <div id="faqs" className="bg-white dark:bg-darkbg-card rounded-3xl p-6 border border-blush-200 dark:border-darkbg-border shadow-soft">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-blush-100 dark:border-darkbg-border">
                <Sparkles className="w-4 h-4 text-deeprose dark:text-blush-300" />
                <h3 className="font-extrabold text-base text-charcoal dark:text-darkbg-text">
                  Frequently Asked Questions
                </h3>
              </div>

              <div className="space-y-3">
                {FAQS_DATA.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={index}
                      className="rounded-2xl border border-blush-100 dark:border-darkbg-border overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full text-left p-3.5 bg-cream/50 dark:bg-darkbg-paper/70 hover:bg-blush-50/80 dark:hover:bg-darkbg-paper flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-charcoal dark:text-darkbg-text focus:outline-none"
                      >
                        <span>{faq.question}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-deeprose dark:text-blush-300 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-charcoal-light dark:text-darkbg-muted shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="p-3.5 bg-white dark:bg-darkbg-card text-xs text-charcoal-muted dark:text-darkbg-muted leading-relaxed border-t border-blush-100 dark:border-darkbg-border animate-in fade-in duration-200 font-normal">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Message Form (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-darkbg-card rounded-3xl p-6 sm:p-8 border border-blush-200 dark:border-darkbg-border shadow-soft-lg dark:shadow-dark-soft">
            <div className="mb-6">
              <span className="text-xs font-extrabold text-rosegold-dark dark:text-rosegold-light uppercase tracking-wider">
                Direct Message
              </span>
              <h3 className="font-extrabold text-2xl text-charcoal dark:text-darkbg-text mt-1 tracking-tight">
                Send Us a Message
              </h3>
              <p className="text-xs text-charcoal-muted dark:text-darkbg-muted mt-1 font-normal">
                Have a question or custom request? Fill out this form and we'll reply right away on WhatsApp or Email.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-blush-50 dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-wagreen mx-auto" />
                <h4 className="font-bold text-base text-charcoal dark:text-darkbg-text">
                  Thank You, {formData.name}!
                </h4>
                <p className="text-xs text-charcoal-muted dark:text-darkbg-muted font-normal">
                  Your message has been directed to our WhatsApp chat. We will assist you promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-deeprose dark:text-blush-300 underline mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-charcoal dark:text-darkbg-text block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Hiba Fatima"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-charcoal dark:text-darkbg-text block mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0304 1234567"
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-charcoal dark:text-darkbg-text block mb-1">
                      Delivery City
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Sukkur, Karachi..."
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-charcoal dark:text-darkbg-text block mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="yourname@gmail.com"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-charcoal dark:text-darkbg-text block mb-1">
                    Your Message / Custom Requirement *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what you would like to order or ask..."
                    className="w-full text-xs sm:text-sm p-3.5 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 resize-none font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-deeprose to-blush-600 hover:from-deeprose-hover hover:to-deeprose text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
