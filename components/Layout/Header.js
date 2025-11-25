import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import Image from 'next/image';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('');

  const { getCartItemsCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Collections', href: '/collections' },
    { name: 'Living', href: '/living' },
    { name: 'Dining', href: '/dining' },
    { name: 'Bedroom', href: '/bedroom' },
    { name: 'Office', href: '/office' },
    { name: 'Craftsmanship', href: '/craftsmanship' },
    { name: 'Consultation', href: '/consultation' },
  ];

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-xl shadow-2xl shadow-amber-500/10 py-3 border-b border-amber-500/10' 
          : 'bg-transparent py-6'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center space-x-3 group z-60 flex-shrink-0"
              onMouseEnter={() => setActiveNav('home')}
            >
              <div className="flex items-center space-x-2">
                <div className="relative w-10 h-10 md:w-12 md:h-12">
                  <Image
                    src="/logo.png"
                    alt="Temilekan Furniture"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                {/* <span className="text-lg font-light tracking-widest text-white">
                  TEMILEKAN
                </span> */}
              </div>
              {!isScrolled && (
                <div className="hidden lg:block">
                  <span className="text-xs text-amber-200/60 font-light tracking-widest">
                    FURNITURE
                  </span>
                </div>
              )}
            </Link>

            {/* Desktop Navigation - Responsive */}
            <nav className="hidden lg:flex items-center space-x-1 flex-1 justify-center max-w-2xl mx-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative px-2 py-2 text-xs xl:text-sm font-light text-white/70 hover:text-amber-300 transition-all duration-300 group whitespace-nowrap"
                  onMouseEnter={() => setActiveNav(item.name.toLowerCase())}
                >
                  {item.name}
                  <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-px bg-gradient-to-r from-amber-400 to-yellow-400 group-hover:w-3/4 transition-all duration-500 ${
                    activeNav === item.name.toLowerCase() ? 'w-3/4' : ''
                  }`}></span>
                  <span className="absolute inset-0 rounded-lg bg-amber-400/0 group-hover:bg-amber-400/5 transition-all duration-300 blur-sm -z-10"></span>
                </Link>
              ))}
            </nav>

            {/* Desktop Actions - Responsive */}
            <div className="hidden lg:flex items-center space-x-2 xl:space-x-3 flex-shrink-0">
              {/* Search */}
              <button className="p-2 text-white/70 hover:text-amber-300 transition-all duration-300 rounded-2xl hover:bg-white/5">
                <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Wishlist */}
              <button className="p-2 text-white/70 hover:text-amber-300 transition-all duration-300 rounded-2xl hover:bg-white/5">
                <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              {/* Cart */}
              <Link 
                href="/cart" 
                className="relative p-2 text-white/70 hover:text-amber-300 transition-all duration-300 rounded-2xl hover:bg-white/5"
              >
                <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="absolute -top-1 -right-1 w-4 h-4 xl:w-5 xl:h-5 bg-amber-500 text-black rounded-full flex items-center justify-center text-xs font-medium">
                  {getCartItemsCount()}
                </span>
              </Link>

              {/* Consultation Button - Responsive */}
              <button className="flex items-center space-x-1 xl:space-x-2 bg-amber-500 hover:bg-amber-600 text-black px-3 xl:px-6 py-2 xl:py-3 rounded-full font-light text-xs xl:text-sm transition-all duration-300 shadow-lg hover:shadow-amber-500/25 hover:scale-105 whitespace-nowrap">
                <span>Book</span>
                <svg className="w-3 h-3 xl:w-4 xl:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Mobile Menu Button & Cart */}
            <div className="lg:hidden flex items-center space-x-4 flex-shrink-0">
              {/* Mobile Cart Icon */}
              <Link 
                href="/cart" 
                className="relative p-2 text-white/70 hover:text-amber-300 transition-all duration-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-black rounded-full flex items-center justify-center text-xs font-medium">
                  {getCartItemsCount()}
                </span>
              </Link>

              {/* Mobile Menu Button */}
              <button 
                className="flex flex-col justify-center items-center w-10 h-10 relative"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}></span>
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 mt-1.5 ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 mt-1.5 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 h-full w-80 max-w-full z-50 lg:hidden transform transition-transform duration-300 ease-in-out ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="h-full bg-black/95 backdrop-blur-xl border-l border-amber-500/20 shadow-2xl shadow-amber-500/10 p-6 overflow-y-auto">
          {/* Close Button */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-2">
              <div className="relative w-8 h-8">
                <Image
                  src="/logo.png"
                  alt="Temilekan Furniture"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-lg font-light tracking-widest text-white">TEMILEKAN</span>
            </div>
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-white/70 hover:text-amber-300 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Links - 2 columns grid */}
          <nav className="grid grid-cols-2 gap-2 mb-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-3 px-3 text-white/70 hover:text-amber-300 hover:bg-white/5 rounded-xl transition-all duration-200 font-light border border-transparent hover:border-amber-500/20 group text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="flex flex-col items-center justify-center space-y-1">
                  <span className="text-sm">{item.name}</span>
                  {/* Small indicator line */}
                  <span className="w-0 h-0.5 bg-amber-400 group-hover:w-4 transition-all duration-300 rounded-full"></span>
                </div>
              </Link>
            ))}
          </nav>

          {/* Mobile Actions - Now always visible without scrolling */}
          <div className="border-t border-amber-500/20 pt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Link 
                href="/cart" 
                className="flex items-center justify-center space-x-2 p-3 text-white/70 hover:text-amber-300 transition-all duration-300 rounded-xl hover:bg-white/5 border border-amber-500/20"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="text-sm">Cart ({getCartItemsCount()})</span>
              </Link>
              
              <button className="flex items-center justify-center space-x-2 p-3 text-white/70 hover:text-amber-300 transition-all duration-300 rounded-xl hover:bg-white/5 border border-amber-500/20">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="text-sm">Wishlist</span>
              </button>
            </div>
            
            <button className="w-full bg-amber-500 hover:bg-amber-600 text-black py-3 rounded-xl font-light text-sm transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/25">
              Book Consultation
            </button>

            <button className="w-full border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 py-3 rounded-xl font-light text-sm transition-all duration-300">
              Customer Support
            </button>
          </div>
        </div>
      </div>
    </>
  );
}