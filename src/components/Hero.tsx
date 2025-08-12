import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Hero: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background SVG */}
      <div className="absolute inset-0">
        <img 
          src="/Hero background.svg" 
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-4 sm:top-20 sm:left-10 w-3 h-3 sm:w-4 sm:h-4 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-4 sm:top-40 sm:right-20 w-4 h-4 sm:w-6 sm:h-6 bg-green-400 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 sm:bottom-32 w-2 h-2 sm:w-3 sm:h-3 bg-red-400 rounded-full animate-ping"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center text-white">
        {/* Logo - Made larger */}
        <div className="mb-8 sm:mb-12 flex justify-center animate-fade-in-down">
          <img 
            src="/header logo.png" 
            alt="Kanem Velocity Park Logo"
            className="h-32 w-auto sm:h-48 md:h-64 lg:h-80 xl:h-96 drop-shadow-2xl filter contrast-125 brightness-110"
          />
        </div>
        
        {/* New tagline with stylish font */}
        <div className="mb-6 sm:mb-8 animate-fade-in hero-tagline" style={{animationDelay: '0.5s'}}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black leading-tight tracking-wide">
            <span className="block drive mb-2">Drive.</span>
            <span className="block compete mb-2">Compete.</span>
            <span className="block celebrate">Celebrate Borno State.</span>
          </h2>
        </div>
        
        <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto opacity-90 px-4 font-light">
          Experience the ultimate thrill with go-karts, tactical combat, virtual racing, and delicious snacks!
        </p>
      </div>
    </div>
  );
};

export default Hero;