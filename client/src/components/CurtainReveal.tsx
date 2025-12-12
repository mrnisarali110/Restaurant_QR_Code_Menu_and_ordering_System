import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { QrCode, UtensilsCrossed } from 'lucide-react';
import heroBg from '@assets/generated_images/blurred_warm_cafe_interior_background.png';

interface CurtainRevealProps {
  onReveal: () => void;
  isRevealed: boolean;
}

export function CurtainReveal({ onReveal, isRevealed }: CurtainRevealProps) {
  return (
    <AnimatePresence>
      {!isRevealed && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.8, duration: 0.5 } }} // Fade out overlay container last
        >
          {/* Left Curtain */}
          <motion.div
            className="absolute top-0 left-0 w-1/2 h-full bg-primary/95 backdrop-blur-sm z-10 border-r border-accent/20"
            initial={{ x: 0 }}
            exit={{ x: '-100%', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
          >
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
          </motion.div>

          {/* Right Curtain */}
          <motion.div
            className="absolute top-0 right-0 w-1/2 h-full bg-primary/95 backdrop-blur-sm z-10 border-l border-accent/20"
            initial={{ x: 0 }}
            exit={{ x: '100%', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
          >
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
          </motion.div>

          {/* Content Layer (Above Curtains) */}
          <motion.div 
            className="relative z-20 flex flex-col items-center gap-8 p-6 text-center"
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
          >
            <div className="p-4 rounded-full bg-background/10 backdrop-blur-md border border-white/20 shadow-2xl">
              <UtensilsCrossed className="w-12 h-12 text-white" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl md:text-6xl font-serif text-white tracking-wide">
                Cafe Klay
              </h1>
              <p className="text-white/80 font-light tracking-widest uppercase text-sm">
                Premium Dine-In
              </p>
            </div>

            <Button 
              size="lg" 
              onClick={onReveal}
              className="mt-8 bg-white text-primary hover:bg-white/90 font-serif text-lg px-8 py-6 h-auto rounded-full shadow-xl transition-transform hover:scale-105 active:scale-95 group"
            >
              <QrCode className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
              Scan Me
            </Button>
          </motion.div>

          {/* Background Image (Revealed underneath briefly before removing component) */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
