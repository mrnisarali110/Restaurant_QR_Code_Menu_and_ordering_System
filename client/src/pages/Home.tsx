import { useState } from 'react';
import { CurtainReveal } from '@/components/CurtainReveal';
import { MenuGrid } from '@/components/MenuGrid';
import { CartSheet } from '@/components/CartSheet';
import { motion } from 'framer-motion';
import heroBg from '@assets/generated_images/blurred_warm_cafe_interior_background.png';

export default function Home() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const handleReveal = () => {
    setIsRevealed(true);
    // Show welcome message briefly after curtain opens
    setTimeout(() => setShowWelcome(true), 600);
    // Hide welcome message after a few seconds
    setTimeout(() => setShowWelcome(false), 3500);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <CurtainReveal onReveal={handleReveal} isRevealed={isRevealed} />
      
      {/* Main Content Area */}
      <div className={`transition-opacity duration-1000 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}>
        {/* Header */}
        <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border/50 px-6 py-4 flex justify-center items-center">
          <h1 className="text-2xl font-serif text-foreground">Cafe Klay</h1>
          {/* Cart trigger is handled by CartSheet's floating button, but we can have a profile/menu icon here if needed */}
        </header>

        {/* Hero Section (Small) */}
        <div className="relative h-24 md:h-32 overflow-hidden">
          <img src={heroBg} alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h2 className="text-xl md:text-2xl font-serif text-white text-center px-4 leading-tight">
              Premium Dine-In<br/>
              <span className="text-sm md:text-base font-sans font-light tracking-widest mt-1 block opacity-90">EXPERIENCE</span>
            </h2>
          </div>
        </div>

        <main className="px-4 py-8">
          <MenuGrid />
        </main>

        <CartSheet />
        
        {/* Welcome Toast/Overlay */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: showWelcome ? 0 : 50, opacity: showWelcome ? 1 : 0 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-foreground text-background px-6 py-3 rounded-full shadow-xl pointer-events-none z-50 whitespace-nowrap"
        >
          <p className="font-serif">Welcome to Cafe Klay</p>
        </motion.div>
      </div>
    </div>
  );
}
