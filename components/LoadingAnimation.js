import { useEffect, useState } from 'react';

export default function LoadingAnimation({ onLoadingComplete }) {
  const [isVisible, setIsVisible] = useState(true);
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = 'NATIVE EXCELLENCE';

  useEffect(() => {
    // Reset scroll position to top when loading starts
    window.scrollTo(0, 0);
    
    // Prevent scrolling during loading
    document.body.style.overflow = 'hidden';

    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);

      return () => clearTimeout(timeout);
    } else {
      // Text complete, start fade out
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          // Re-enable scrolling
          document.body.style.overflow = 'unset';
          // Ensure we're at the top of the page
          window.scrollTo(0, 0);
          onLoadingComplete();
        }, 500);
      }, 1000);
    }
  }, [currentIndex, onLoadingComplete]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
      window.scrollTo(0, 0);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-amber-300/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Main Loading Content */}
      <div className="relative z-10 text-center">
        {/* Animated Text */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wider text-white">
            {currentText}
            <span className="ml-1 inline-block w-2 h-16 bg-amber-400 animate-pulse"></span>
          </h1>
        </div>

        {/* Loading Bar */}
        <div className="w-64 md:w-96 h-1 bg-white/20 rounded-full overflow-hidden mx-auto">
          <div 
            className="h-full bg-gradient-to-r from-amber-400 to-yellow-400 transition-all duration-1000 ease-out"
            style={{ width: `${(currentIndex / fullText.length) * 100}%` }}
          ></div>
        </div>

        {/* Subtle Tagline */}
        <p className="mt-6 text-white/60 text-sm font-light tracking-widest animate-pulse">
          CRAFTING TIMELESS ELEGANCE
        </p>
      </div>

      {/* Golden Accent Elements */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}