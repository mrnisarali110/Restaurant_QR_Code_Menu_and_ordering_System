import { useCart } from '@/lib/cart-context';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { useState } from 'react';

export function CartSheet() {
  const { items, itemCount, total, updateQuantity, removeFromCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();

  const handleCheckout = () => {
    setIsOpen(false);
    setLocation('/checkout');
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <AnimatePresence>
        {itemCount > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none"
          >
            <SheetTrigger asChild>
              <Button 
                size="lg" 
                className="pointer-events-auto shadow-2xl rounded-full px-8 py-6 bg-foreground text-background hover:bg-foreground/90 font-serif text-lg flex items-center gap-4"
              >
                <div className="relative">
                  <ShoppingBag className="w-6 h-6" />
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-foreground">
                    {itemCount}
                  </span>
                </div>
                <span>View Order</span>
                <span className="bg-background/20 px-2 py-1 rounded text-sm ml-2">
                  Rs. {total.toFixed(0)}
                </span>
              </Button>
            </SheetTrigger>
          </motion.div>
        )}
      </AnimatePresence>

      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col h-full bg-background border-l border-border/50">
        <SheetHeader className="space-y-4 pb-6 border-b border-border/50">
          <SheetTitle className="font-serif text-3xl">Your Order</SheetTitle>
        </SheetHeader>
        
        <ScrollArea className="flex-1 -mx-6 px-6 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-muted-foreground space-y-4">
              <ShoppingBag className="w-12 h-12 opacity-20" />
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="font-medium font-serif">{item.name}</h4>
                    <p className="text-primary font-semibold">Rs. {(item.price * item.quantity).toFixed(0)}</p>
                    
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-border rounded-full p-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6 rounded-full"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6 rounded-full"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-destructive ml-auto"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        <SheetFooter className="border-t border-border/50 pt-6 mt-auto">
          <div className="w-full space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>Rs. {total.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Service Fee (5%)</span>
                <span>Rs. {(total * 0.05).toFixed(0)}</span>
              </div>
              <div className="flex justify-between font-serif text-xl font-medium pt-2 border-t border-border">
                <span>Total</span>
                <span>Rs. {(total * 1.05).toFixed(0)}</span>
              </div>
            </div>
            
            <Button 
              className="w-full py-6 text-lg font-serif rounded-xl" 
              disabled={items.length === 0}
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
