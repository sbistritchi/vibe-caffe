'use client';

import { useState } from 'react';

/**
 * MENU SECTION - Vibe Menu cu tab-uri și carduri portocalii
 * Design bazat pe Stitch: Café Modern Landing Page
 */

export default function Menu() {
  const [activeTab, setActiveTab] = useState('Băuturi Calde');

  const menuTabs = ['Băuturi Calde', 'Băuturi Reci', 'Patiserie'];

  const menuItems: Record<string, Array<{ name: string; price: number; description: string; image: string }>> = {
    'Băuturi Calde': [
      { name: 'Vibe Blend', price: 16, description: 'Un blend premium al casei care combină note bogate de ciocolată cu arome fructate, perfect pentru fiecare zi.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop' },
      { name: 'Espresso', price: 12, description: 'Shot-uri de espresso intense, cu corp plin, din boabe atent selecționate și o cremă bogată deasupra.', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=400&fit=crop' },
      { name: 'Latte Art', price: 18, description: 'Latte catifelat cu artă turnată manual, combinând espresso cu lapte spumat la perfecție.', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=400&fit=crop' },
      { name: 'Americano', price: 14, description: 'Americano fin preparat din espresso premium diluat cu apă fierbinte pentru o aromă completă.', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=400&fit=crop' },
    ],
    'Băuturi Reci': [
      { name: 'Iced Latte', price: 18, description: 'Latte răcoritor cu lapte rece și espresso peste gheață, pentru un gust catifelat.', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=400&fit=crop' },
      { name: 'Cold Brew', price: 16, description: 'Infuzat timp de 12 ore pentru o experiență de cafea fină, mai puțin acidă.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop' },
      { name: 'Frappe', price: 20, description: 'Cafea cu gheață mixată cu frișcă pentru un deliciu răcoritor.', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop' },
      { name: 'Iced Mocha', price: 19, description: 'Ciocolată bogată combinată cu espresso și lapte rece peste gheață.', image: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=400&h=400&fit=crop' },
    ],
    'Patiserie': [
      { name: 'Croissant', price: 12, description: 'Croissant franțuzesc cu unt, fraged și proaspăt copt zilnic.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop' },
      { name: 'Muffin', price: 10, description: 'Muffin de casă cu afine, cu un interior moale și pufos.', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=400&fit=crop' },
      { name: 'Cheesecake', price: 18, description: 'Cheesecake cremos stil New York cu bază de biscuiți graham.', image: 'https://images.unsplash.com/photo-1567327613485-fbc7bf196198?w=400&h=400&fit=crop' },
      { name: 'Cookie', price: 8, description: 'Fursec cu ciocolată copt la perfecție, cu un interior moale.', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop' },
    ],
  };

  return (
    <section
      id="menu"
      className="py-20 px-6 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(26, 15, 10, 0.92), rgba(26, 15, 10, 0.92)), url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&h=1080&fit=crop')`,
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title - Dancing Script */}
        <h2
          className="text-5xl md:text-6xl text-[#d97706] text-center mb-12 italic"
          style={{ fontFamily: 'var(--font-dancing-script), cursive' }}
        >
          Meniul Vibe
        </h2>

        {/* Menu Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-[#3d2314] rounded-lg overflow-hidden">
            {menuTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 text-sm font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-[#f5f0e6] text-[#2d1810]'
                    : 'text-white/80 hover:text-white hover:bg-[#5c3a21]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems[activeTab].map((item, index) => (
            <div
              key={index}
              className="bg-[#d97706] rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
            >
              <div className="h-48 relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <p className="text-white font-bold text-lg mb-1">{item.price} lei</p>
                <h3
                  className="text-white text-xl font-semibold mb-2"
                  style={{ fontFamily: 'var(--font-playfair), serif' }}
                >
                  {item.name}
                </h3>
                <p className="text-white/80 text-xs leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>
                <button className="bg-white text-[#2d1810] px-6 py-2 rounded-full text-sm font-semibold hover:bg-[#f5f0e6] transition-colors duration-300">
                  COMANDĂ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
