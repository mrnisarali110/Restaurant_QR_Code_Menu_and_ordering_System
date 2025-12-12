import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Clock, Receipt } from 'lucide-react';
import { motion } from 'framer-motion';
import canvasConfetti from 'canvas-confetti';

export default function Confirmation() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Trigger confetti on mount
    canvasConfetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D68C45', '#F5F5F0', '#2C2C2C'] // Brand colors
    });
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center space-y-8">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center"
      >
        <CheckCircle2 className="w-12 h-12 text-primary" />
      </motion.div>

      <div className="space-y-2">
        <h1 className="text-4xl font-serif text-foreground">Order Confirmed</h1>
        <p className="text-muted-foreground">Thank you for dining with Cafe Klay.</p>
      </div>

      <Card className="w-full max-w-sm border-dashed border-2 border-border/60 bg-card/50">
        <div className="p-6 space-y-4">
          <div className="flex flex-col items-center gap-2 text-primary">
            <Clock className="w-8 h-8 mb-1" />
            <span className="text-sm font-medium uppercase tracking-widest">Estimated Serving Time</span>
            <span className="text-3xl font-serif font-bold">20-25 min</span>
          </div>
          <p className="text-xs text-muted-foreground px-4">
            Sit back and relax. Our servers will bring your order to your table shortly.
          </p>
        </div>
      </Card>

      <div className="pt-8 w-full max-w-sm">
        <Button 
          onClick={() => setLocation('/receipt')}
          className="w-full h-14 text-lg rounded-xl gap-2"
          variant="outline"
        >
          <Receipt className="w-5 h-5" />
          Generate E-Receipt
        </Button>
      </div>
    </div>
  );
}

// Simple internal card component for this page
function Card({ className, children }: { className?: string, children: React.ReactNode }) {
  return <div className={`rounded-xl ${className}`}>{children}</div>;
}
