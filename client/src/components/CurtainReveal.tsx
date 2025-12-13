import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Scan } from 'lucide-react';
import heroBg from '@assets/generated_images/blurred_warm_cafe_interior_background.png';
import curtainTexture from '@assets/generated_images/realistic_velvet_theatre_curtains.png';
import qrCodeImg from '@assets/generated_images/realistic_qr_code_with_dots.png';

interface CurtainRevealProps {
  onReveal: () => void;
  isRevealed: boolean;
}

export function CurtainReveal({ onReveal, isRevealed }: CurtainRevealProps) {
  const [startReveal, setStartReveal] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const handleScan = () => {
    setShowWelcome(true);
  };

  const handleWelcomeTap = () => {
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
              duration: 3.5,
              ease: [0.37, 0, 0.63, 1],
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
              duration: 3.5,
              ease: [0.37, 0, 0.63, 1],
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

          {/* First Screen - QR Code Screen */}
          <AnimatePresence>
            {!showWelcome && (
              <motion.div 
                className="relative z-30 flex flex-col items-center justify-between h-full py-20 px-6 text-center w-full max-w-md"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex-1 flex flex-col items-center justify-center gap-8">
                  {/* QR Code */}
                  <div className="w-56 h-56 rounded-3xl border-4 border-[#C8A47E] text-[#C8A47E] flex items-center justify-center bg-black/30 shadow-[0_0_30px_rgba(200,164,126,0.2)] p-4">
                    <img src={qrCodeImg} alt="QR Code" className="w-full h-full object-contain" />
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
            )}
          </AnimatePresence>

          {/* Second Screen - Welcome Screen */}
          <AnimatePresence>
            {showWelcome && !startReveal && (
              <motion.div 
                className="relative z-30 flex flex-col items-center justify-center h-full px-6 text-center w-full max-w-md cursor-pointer"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={handleWelcomeTap}
              >
                <div className="flex flex-col items-center gap-6">
                  <div className="space-y-2">
                    <h1 className="text-5xl font-bold text-white tracking-wide">
                      Cafe Klay
                    </h1>
                  </div>

                  <div className="space-y-3 mt-8">
                    <p className="text-white/80 text-lg font-light">
                      Welcome to Cafe Klay
                    </p>
                    <p className="text-white/60 text-base font-light">
                      Have a premium Dine In experience
                    </p>
                  </div>

                  <div className="mt-12 text-white/40 text-sm animate-pulse">
                    Tap to continue...
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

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
