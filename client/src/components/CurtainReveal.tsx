import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Scan, LayoutGrid } from 'lucide-react';
import heroBg from '@assets/generated_images/blurred_warm_cafe_interior_background.png';
import curtainTexture from '@assets/generated_images/realistic_velvet_theatre_curtains.png';

interface CurtainRevealProps {
  onReveal: () => void;
  isRevealed: boolean;
}

export function CurtainReveal({ onReveal, isRevealed }: CurtainRevealProps) {
  const [startReveal, setStartReveal] = useState(false);

  const handleScan = () => {
    setStartReveal(true);
    // Slight delay to allow content to fade before curtains move
    setTimeout(() => {
      onReveal();
    }, 300);
  };

  return (
    <AnimatePresence>
      {!isRevealed && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#111111]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 2.0, duration: 1.0 } }}
        >
          {/* Left Curtain */}
          <motion.div
            className="absolute top-0 left-0 w-1/2 h-full z-20 flex justify-end overflow-hidden shadow-2xl bg-[#111111]"
            initial={{ x: 0 }}
            animate={startReveal ? { x: '-100%' } : { x: 0 }}
            transition={{ 
              duration: 3.5, // Increased duration for slower realistic movement
              ease: [0.37, 0, 0.63, 1], // Custom cubic-bezier for heavier feel
              delay: 0.2
            }}
          >
             {/* Subtle Texture Overlay */}
             <div 
               className="absolute inset-0 opacity-40 mix-blend-multiply"
               style={{ 
                 backgroundImage: `url(${curtainTexture})`, 
                 backgroundSize: 'cover',
                 backgroundPosition: 'left center'
               }}
             />
             <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/50 mix-blend-multiply pointer-events-none" />
          </motion.div>

          {/* Right Curtain */}
          <motion.div
            className="absolute top-0 right-0 w-1/2 h-full z-20 flex justify-start overflow-hidden shadow-2xl bg-[#111111]"
            initial={{ x: 0 }}
            animate={startReveal ? { x: '100%' } : { x: 0 }}
            transition={{ 
              duration: 3.5, // Increased duration for slower realistic movement
              ease: [0.37, 0, 0.63, 1], // Custom cubic-bezier for heavier feel
              delay: 0.2
            }}
          >
            {/* Subtle Texture Overlay */}
            <div 
               className="absolute inset-0 opacity-40 mix-blend-multiply"
               style={{ 
                 backgroundImage: `url(${curtainTexture})`, 
                 backgroundSize: 'cover',
                 backgroundPosition: 'right center'
               }}
             />
            <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-transparent to-black/50 mix-blend-multiply pointer-events-none" />
          </motion.div>

          {/* Content Layer */}
          <motion.div 
            className="relative z-30 flex flex-col items-center justify-between h-full py-20 px-6 text-center w-full max-w-md"
            initial={{ opacity: 1 }}
            animate={startReveal ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              {/* Icon */}
              <div className="w-32 h-32 rounded-[2rem] border-2 border-[#C8A47E] text-[#C8A47E] flex items-center justify-center bg-transparent shadow-[0_0_15px_rgba(200,164,126,0.1)]">
                <LayoutGrid className="w-16 h-16" strokeWidth={1.5} />
              </div>

              {/* Text */}
              <div className="space-y-3">
                <h1 className="text-4xl font-bold text-white tracking-wide">
                  Cafe Klay
                </h1>
                <p className="text-white/50 text-sm font-light tracking-wide">
                  Premium Dine-In Experience Awaits
                </p>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="w-full">
              <Button 
                size="lg" 
                onClick={handleScan}
                className="w-full bg-[#C8A47E] hover:bg-[#B08D65] text-white font-semibold text-lg py-8 rounded-2xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-3"
              >
                <Scan className="w-6 h-6" />
                <span>Scan Me</span>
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
