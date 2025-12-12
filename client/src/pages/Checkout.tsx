import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowLeft, CreditCard, Banknote, Smartphone } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Checkout() {
  const { total, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const finalTotal = (total * 1.05).toFixed(2);

  const handleConfirm = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      clearCart(); // Clear cart after "payment"
      setLocation('/confirmation');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background p-6 pb-24">
      <div className="max-w-md mx-auto space-y-8">
        <header className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/')} className="-ml-2">
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-serif">Checkout</h1>
        </header>

        <section className="space-y-4">
          <h2 className="text-lg font-serif opacity-80">Payment Method</h2>
          <RadioGroup defaultValue="card" onValueChange={setPaymentMethod} className="grid grid-cols-1 gap-4">
            
            <Label htmlFor="card" className="cursor-pointer">
              <Card className={`border-2 transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-transparent'}`}>
                <CardContent className="p-4 flex items-center gap-4">
                  <RadioGroupItem value="card" id="card" />
                  <div className="p-2 bg-background rounded-full shadow-sm">
                    <CreditCard className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Credit / Debit Card</div>
                    <div className="text-xs text-muted-foreground">Visa, Mastercard, Amex</div>
                  </div>
                </CardContent>
              </Card>
            </Label>

            <Label htmlFor="apple" className="cursor-pointer">
              <Card className={`border-2 transition-all ${paymentMethod === 'apple' ? 'border-primary bg-primary/5' : 'border-transparent'}`}>
                <CardContent className="p-4 flex items-center gap-4">
                  <RadioGroupItem value="apple" id="apple" />
                  <div className="p-2 bg-background rounded-full shadow-sm">
                    <Smartphone className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Apple Pay / Google Pay</div>
                    <div className="text-xs text-muted-foreground">Tap to pay</div>
                  </div>
                </CardContent>
              </Card>
            </Label>

            <Label htmlFor="cash" className="cursor-pointer">
              <Card className={`border-2 transition-all ${paymentMethod === 'cash' ? 'border-primary bg-primary/5' : 'border-transparent'}`}>
                <CardContent className="p-4 flex items-center gap-4">
                  <RadioGroupItem value="cash" id="cash" />
                  <div className="p-2 bg-background rounded-full shadow-sm">
                    <Banknote className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">Cash at Counter</div>
                    <div className="text-xs text-muted-foreground">Pay after meal</div>
                  </div>
                </CardContent>
              </Card>
            </Label>

          </RadioGroup>
        </section>

        {paymentMethod === 'card' && (
          <motion.section 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-4 overflow-hidden"
          >
            <h2 className="text-lg font-serif opacity-80">Card Details</h2>
            <div className="space-y-4">
              <Input placeholder="Card Number" className="bg-card h-12" />
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="MM/YY" className="bg-card h-12" />
                <Input placeholder="CVC" className="bg-card h-12" />
              </div>
              <Input placeholder="Cardholder Name" className="bg-card h-12" />
            </div>
          </motion.section>
        )}

        <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-md border-t border-border">
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex justify-between items-center text-xl font-serif">
              <span>Total to Pay</span>
              <span>${finalTotal}</span>
            </div>
            <Button 
              size="lg" 
              className="w-full text-lg h-14 rounded-xl" 
              onClick={handleConfirm}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Pay $${finalTotal}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
