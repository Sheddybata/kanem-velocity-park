import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-yellow-400">KANEM VELOCITY PARK</h3>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">
              Drive. Compete. Celebrate Borno State.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <Button variant="outline" size="sm" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black text-xs sm:text-sm px-3 sm:px-4 py-2">
                📍 Info@kanemvelocitypark.ng
              </Button>
              <Button variant="outline" size="sm" className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black text-xs sm:text-sm px-3 sm:px-4 py-2">
                📞 +2349021782214
              </Button>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold mb-4">Operating Hours</h4>
            <div className="space-y-2 text-gray-300 text-sm sm:text-base">
              <p>Monday - Friday: 2PM - 10PM</p>
              <p>Saturday - Sunday: 10AM - 11PM</p>
              <p>Holidays: 10AM - 11PM</p>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <p className="text-gray-300 hover:text-yellow-400 cursor-pointer transition-colors text-sm sm:text-base">Safety Guidelines</p>
              <p className="text-gray-300 hover:text-yellow-400 cursor-pointer transition-colors text-sm sm:text-base">Group Packages</p>
              <p className="text-gray-300 hover:text-yellow-400 cursor-pointer transition-colors text-sm sm:text-base">Birthday Parties</p>
              <p className="text-gray-300 hover:text-yellow-400 cursor-pointer transition-colors text-sm sm:text-base">Corporate Events</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center">
          <p className="text-gray-400 text-sm sm:text-base">
            © 2024 Kanem Velocity Park. All rights reserved. | Built for maximum fun! 🎉
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;