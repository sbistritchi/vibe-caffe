/**
 * NAVIGATION - Dark sticky navigation
 * Design bazat pe Stitch: Café Modern Landing Page
 */

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('ACASĂ');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'ACASĂ', href: '#home' },
    { label: 'SERVICII', href: '#atmosphere' },
    { label: 'MENIU', href: '#menu' },
    { label: 'CONTACT', href: '#booking' },
  ];

  const scrollToSection = (sectionId: string) => {
    const id = sectionId.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1a0f0a]/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo - Coffee icon */}
        <Link href="/" className="flex items-center gap-2">
          <svg className="w-8 h-8 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
          </svg>
        </Link>

        {/* Desktop Nav - Pill-shaped tab bar */}
        <div className="hidden md:flex items-center bg-[#3d2314]/80 rounded-full px-2 py-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setActiveNav(item.label);
                scrollToSection(item.href);
              }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 tracking-wide ${
                activeNav === item.label
                  ? 'bg-[#d97706] text-white'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* User Avatar */}
        <div className="hidden md:block w-10 h-10 rounded-full bg-[#d97706] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
            alt="User"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1a0f0a]/95 backdrop-blur-md border-t border-white/10 px-6 py-4 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setActiveNav(item.label);
                scrollToSection(item.href);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left py-2 font-medium ${
                activeNav === item.label ? 'text-[#d97706]' : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
