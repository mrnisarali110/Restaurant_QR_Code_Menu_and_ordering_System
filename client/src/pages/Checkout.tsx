import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Banknote, CreditCard } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';

export default function Checkout() {
  const { total, clearCart, saveOrder } = useCart();
  const [, setLocation] = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [isProcessing, setIsProcessing] = useState(false);

  // Assuming 5% tax or service charge is still applicable, or we can just show total.
  // The menu prices are in Rs now, so maybe tax logic should be consistent or removed if not specified.
  // I'll keep the 5% service fee logic but display Rs.
  const finalTotal = (total * 1.05).toFixed(0); 

  const handleConfirm = () => {
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      saveOrder(); // Save current items to lastOrder for receipt
      clearCart(); 
      setLocation('/confirmation');
    }, 1500);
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

        <section className="space-y-6">
          <h2 className="text-lg font-serif opacity-80">Select Payment Method</h2>
          
          <RadioGroup defaultValue="cash" onValueChange={setPaymentMethod} className="grid grid-cols-1 gap-4">
            
            <Label htmlFor="cash" className="cursor-pointer group">
              <Card className={`border-2 transition-all duration-300 ${paymentMethod === 'cash' ? 'border-primary bg-primary/5 shadow-md' : 'border-border hover:border-primary/50'}`}>
                <CardContent className="p-6 flex items-center gap-5">
                  <RadioGroupItem value="cash" id="cash" className="w-6 h-6 border-2" />
                  <div className="p-3 bg-background rounded-full shadow-sm group-hover:scale-110 transition-transform">
                    <Banknote className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-serif text-xl font-medium">Pay Cash</div>
                    <div className="text-sm text-muted-foreground mt-1">Pay at the counter or to server</div>
                  </div>
                </CardContent>
              </Card>
            </Label>

            <Label htmlFor="online" className="cursor-pointer group">
              <Card className={`border-2 transition-all duration-300 ${paymentMethod === 'online' ? 'border-primary bg-primary/5 shadow-md' : 'border-border hover:border-primary/50'}`}>
                <CardContent className="p-6 flex items-center gap-5">
                  <RadioGroupItem value="online" id="online" className="w-6 h-6 border-2" />
                  <div className="p-3 bg-background rounded-full shadow-sm group-hover:scale-110 transition-transform">
                    <CreditCard className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-serif text-xl font-medium">Pay Online</div>
                    <div className="text-sm text-muted-foreground mt-1">Credit/Debit Card or Digital Wallet</div>
                  </div>
                </CardContent>
              </Card>
            </Label>

          </RadioGroup>
        </section>

        <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-md border-t border-border shadow-lg z-10">
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex justify-between items-center text-xl font-serif">
              <span>Total Amount</span>
              <span className="font-bold text-primary">Rs. {finalTotal}</span>
            </div>
            <Button 
              size="lg" 
              className="w-full text-lg h-14 rounded-xl shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]" 
              onClick={handleConfirm}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Confirm & Pay Rs. ${finalTotal}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
