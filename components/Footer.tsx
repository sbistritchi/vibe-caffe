/**
 * FOOTER - Dark footer matching Stitch design
 * Design bazat pe Stitch: Café Modern Landing Page
 */

export default function Footer() {
  return (
    <footer className="bg-[#1a0f0a] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-6 h-6 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
              </svg>
              <span
                className="text-2xl text-white"
                style={{ fontFamily: 'var(--font-dancing-script), cursive' }}
              >
                Vibe Caffe
              </span>
            </div>
            <p className="text-white/60 text-xs">
              &copy; 2025 Vibe Caffe. Toate drepturile rezervate
            </p>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-white text-lg font-semibold mb-4 tracking-wider"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              SERVICII
            </h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li><a href="#menu" className="hover:text-[#d97706] transition-colors">Cafea</a></li>
              <li><a href="#menu" className="hover:text-[#d97706] transition-colors">Meniu Catering</a></li>
              <li><a href="#menu" className="hover:text-[#d97706] transition-colors">Patiserie</a></li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h4
              className="text-white text-lg font-semibold mb-4 tracking-wider"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              DESPRE NOI
            </h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li><a href="#" className="hover:text-[#d97706] transition-colors">Povestea Noastră</a></li>
              <li><a href="#" className="hover:text-[#d97706] transition-colors">Laboratorul Vibe</a></li>
              <li><a href="/locatie" className="hover:text-[#d97706] transition-colors">Găsește Locația</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4
              className="text-white text-lg font-semibold mb-4 tracking-wider"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              CONTACT
            </h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                09-121446801
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                vibecaffe@gmail.com
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4
              className="text-white text-lg font-semibold mb-4 tracking-wider"
              style={{ fontFamily: 'var(--font-playfair), serif' }}
            >
              REȚELE SOCIALE
            </h4>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-[#3d2314] rounded-full flex items-center justify-center hover:bg-[#d97706] transition-colors duration-300" aria-label="Facebook">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 bg-[#3d2314] rounded-full flex items-center justify-center hover:bg-[#d97706] transition-colors duration-300" aria-label="Instagram">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 bg-[#3d2314] rounded-full flex items-center justify-center hover:bg-[#d97706] transition-colors duration-300" aria-label="Twitter">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
