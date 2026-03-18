/**
 * INTERACTIVE BOOKING SECTION - Reservation Form + Map
 * Design bazat pe Stitch: Café Modern Landing Page
 */

'use client';

import { useState } from 'react';
import { useScrollAnimation } from '@/lib/hooks/useScrollAnimation';
import { supabase } from '@/lib/supabase';

export default function About() {
  const { elementRef, isVisible } = useScrollAnimation(0.2);
  const [formData, setFormData] = useState({
    nume: '',
    email: '',
    telefon: '',
    numar_persoane: 5,
    data_ora: '',
    time: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<'success' | 'error' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      const dateTime = formData.data_ora && formData.time
        ? new Date(`${formData.data_ora}T${formData.time}`).toISOString()
        : new Date(formData.data_ora).toISOString();

      const { error } = await supabase.from('rezervari').insert({
        nume: formData.nume,
        email: formData.email,
        telefon: formData.telefon,
        numar_persoane: formData.numar_persoane,
        data_ora: dateTime,
      });

      if (error) throw error;
      setSubmitResult('success');
      setFormData({ nume: '', email: '', telefon: '', numar_persoane: 5, data_ora: '', time: '' });
    } catch {
      setSubmitResult('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Booking Section */}
      <section
        id="booking"
        className="py-20 px-6 bg-cover bg-center bg-no-repeat"
        ref={elementRef}
        style={{
          backgroundImage: `linear-gradient(rgba(26, 15, 10, 0.9), rgba(26, 15, 10, 0.9)), url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&h=1080&fit=crop')`,
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <h2
            className={`text-5xl md:text-6xl text-[#d97706] text-center mb-16 italic transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ fontFamily: 'var(--font-dancing-script), cursive' }}
          >
            Rezervare Online
          </h2>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Restaurant Image with Reserved badge */}
            <div
              className={`relative rounded-2xl overflow-hidden h-[400px] transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop"
                alt="Restaurant Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-8 left-8">
                <span className="bg-[#8b4513] text-white px-6 py-2 rounded-lg text-sm font-semibold shadow-lg">
                  Rezervat
                </span>
              </div>
            </div>

            {/* Booking Form - Cream/beige background */}
            <div
              className={`bg-[#f5f0e6] rounded-2xl p-8 shadow-xl transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <h3
                className="text-2xl text-[#2d1810] font-bold mb-8"
                style={{ fontFamily: 'var(--font-playfair), serif' }}
              >
                Formular de Rezervare
              </h3>

              {submitResult === 'success' ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✓</div>
                  <h4 className="text-2xl font-bold text-[#2d1810] mb-2">Rezervare confirmată!</h4>
                  <p className="text-[#5c4033] mb-6">Te așteptăm cu drag la Vibe Caffe.</p>
                  <button
                    onClick={() => setSubmitResult(null)}
                    className="px-6 py-3 bg-[#d97706] text-white font-semibold rounded-full hover:bg-[#b45309] transition-colors"
                  >
                    Rezervare nouă
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Date + Time side by side */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#2d1810] text-sm font-medium mb-2">Data</label>
                      <input
                        type="date"
                        required
                        value={formData.data_ora}
                        onChange={(e) => setFormData({ ...formData, data_ora: e.target.value })}
                        className="w-full bg-[#faf8f3] border border-[#d4c4a8] rounded-lg px-4 py-3 text-[#2d1810] text-sm focus:outline-none focus:ring-2 focus:ring-[#d97706]"
                      />
                    </div>
                    <div>
                      <label className="block text-[#2d1810] text-sm font-medium mb-2">Ora</label>
                      <div className="relative">
                        <select
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full bg-[#faf8f3] border border-[#d4c4a8] rounded-lg px-4 py-3 text-[#2d1810] text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#d97706]"
                        >
                          <option value="">Ora</option>
                          <option value="09:00">9:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="13:00">1:00 PM</option>
                          <option value="14:00">2:00 PM</option>
                          <option value="15:00">3:00 PM</option>
                          <option value="16:00">4:00 PM</option>
                          <option value="17:00">5:00 PM</option>
                        </select>
                        <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c4033] pointer-events-none" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="block text-[#2d1810] text-sm font-medium mb-2">Persoane</label>
                    <div className="relative">
                      <select
                        value={formData.numar_persoane}
                        onChange={(e) => setFormData({ ...formData, numar_persoane: parseInt(e.target.value) })}
                        className="w-full bg-[#faf8f3] border border-[#d4c4a8] rounded-lg px-4 py-3 text-[#2d1810] text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#d97706]"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                      <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c4033] pointer-events-none" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {submitResult === 'error' && (
                    <p className="text-red-600 bg-red-100 rounded-lg px-4 py-2 text-sm">
                      A apărut o eroare. Încearcă din nou.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#d97706] text-white py-4 rounded-full text-sm font-bold tracking-wider hover:bg-[#b45309] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Se trimite...' : 'REZERVĂ MASA'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative h-[500px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.8444388087937!2d26.1003!3d44.4268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI1JzM2LjUiTiAyNsKwMDYnMDEuMSJF!5e0!3m2!1sro!2sro!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Locația Vibe Caffe"
          className="grayscale-[30%]"
        />

        {/* Location Card Overlay */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-2xl p-6 shadow-2xl w-[90%] max-w-md">
          <h3
            className="text-xl text-[#2d1810] font-bold mb-2"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            Vibe Caffe
          </h3>
          <div className="space-y-2 text-sm text-[#5c4033]">
            <p className="flex items-start gap-2">
              <svg className="w-4 h-4 mt-0.5 text-[#d97706] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Str. Cafenelelor nr. 42, București</span>
            </p>
            <p className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Program: Luni-Vineri 07:00 - 22:00
            </p>
            <p className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +40 712 345 678
            </p>
          </div>
          <button className="mt-4 bg-[#d97706] text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-[#b45309] transition-colors duration-300">
            Indicații de Orientare
          </button>
        </div>
      </section>
    </>
  );
}
