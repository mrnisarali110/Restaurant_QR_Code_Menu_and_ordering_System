import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { QrCode } from 'lucide-react';
import heroBg from '@assets/generated_images/blurred_warm_cafe_interior_background.png';
// Using the uploaded logo - path will be handled by the import
import klayLogo from '@assets/Klay-Original-Logo@300x-e1735569933275_1765582703041.png';
import curtainTexture from '@assets/generated_images/realistic_velvet_theatre_curtains.png';
import qrCodeImg from '@assets/generated_images/minimalist_qr_code_placeholder.png'; // Using generated placeholder or could be real QR

interface CurtainRevealProps {
  onReveal: () => void;
  isRevealed: boolean;
}

export function CurtainReveal({ onReveal, isRevealed }: CurtainRevealProps) {
  return (
    <AnimatePresence>
      {!isRevealed && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 2.0, duration: 1.0 } }} // Fade out container last
        >
          {/* Left Curtain */}
          <motion.div
            className="absolute top-0 left-0 w-1/2 h-full z-20 flex justify-end overflow-hidden shadow-2xl"
            style={{ 
              backgroundImage: `url(${curtainTexture})`, 
              backgroundSize: 'cover',
              backgroundPosition: 'left center'
            }}
            initial={{ x: 0 }}
            exit={{ 
              x: '-100%', 
              transition: { 
                duration: 2.5, // Slower animation
                ease: [0.4, 0, 0.2, 1] // Ease-in-out cubic for natural feel
              } 
            }}
          >
             {/* Curtain Fold Shadow Overlay for realism */}
             <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40 mix-blend-multiply pointer-events-none" />
          </motion.div>

          {/* Right Curtain */}
          <motion.div
            className="absolute top-0 right-0 w-1/2 h-full z-20 flex justify-start overflow-hidden shadow-2xl"
            style={{ 
              backgroundImage: `url(${curtainTexture})`, 
              backgroundSize: 'cover',
              backgroundPosition: 'right center'
            }}
            initial={{ x: 0 }}
            exit={{ 
              x: '100%', 
              transition: { 
                duration: 2.5, // Slower animation
                ease: [0.4, 0, 0.2, 1] 
              } 
            }}
          >
            {/* Curtain Fold Shadow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-black/40 mix-blend-multiply pointer-events-none" />
          </motion.div>

          {/* Content Layer (Above Curtains) */}
          <motion.div 
            className="relative z-30 flex flex-col items-center gap-8 p-6 text-center w-full max-w-md"
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.5 } }}
          >
            {/* Logo Area */}
            <div className="bg-white/90 p-6 rounded-3xl shadow-2xl backdrop-blur-sm mb-4">
              <img 
                src={klayLogo} 
                alt="Cafe Klay Logo" 
                className="w-48 h-auto object-contain"
              />
            </div>

            {/* QR Code Section */}
            <div className="bg-white p-4 rounded-xl shadow-xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
               <img 
                src={qrCodeImg} 
                alt="Scan QR Code" 
                className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-lg"
              />
            </div>
            
            <div className="space-y-4 flex flex-col items-center">
              <h1 className="text-4xl md:text-5xl font-serif text-white drop-shadow-md tracking-wide">
                Scan Me
              </h1>
              
              <Button 
                size="lg" 
                onClick={onReveal}
                className="bg-white text-black hover:bg-gray-100 font-serif text-xl px-12 py-8 h-auto rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all hover:scale-105 active:scale-95 group border-2 border-white/50"
              >
                <QrCode className="mr-3 w-6 h-6 group-hover:rotate-12 transition-transform" />
                Tap to Open
              </Button>
            </div>
          </motion.div>

          {/* Background Image (Revealed underneath) */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
