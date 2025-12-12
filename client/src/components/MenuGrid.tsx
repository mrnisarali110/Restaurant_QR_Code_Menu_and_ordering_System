import { useState } from 'react';
import { MENU_ITEMS } from '@/lib/menu-data';
import { useCart } from '@/lib/cart-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export function MenuGrid() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('SOUPS');

  const categories = ['SOUPS', 'SALADS', 'APPETIZERS', 'PIZZAS', 'BURGERS & SANDWICHES', 'PASTAS'];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-24">
      <Tabs defaultValue="SOUPS" className="w-full" onValueChange={setActiveTab}>
        <div className="sticky top-16 z-30 bg-background/80 backdrop-blur-md py-4 -mx-4 px-4 mb-6 border-b border-border/50">
          <TabsList className="w-full justify-start h-auto p-0 bg-transparent gap-3 overflow-x-auto flex-nowrap hide-scrollbar">
            {categories.map((cat) => (
              <TabsTrigger 
                key={cat} 
                value={cat}
                className="rounded-full px-8 py-3 text-lg border border-border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary transition-all font-serif whitespace-nowrap"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {categories.map((cat) => (
          <TabsContent key={cat} value={cat} className="mt-0">
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              key={cat} // Force re-animate on tab change
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {MENU_ITEMS.filter(item => item.category === cat).map((item) => (
                <motion.div variants={itemAnim} key={item.id}>
                  <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow group bg-card h-full flex flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
                    </div>
                    
                    <CardContent className="p-5 flex-grow">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h3 className="font-serif text-xl font-medium text-foreground">{item.name}</h3>
                        <span className="font-serif text-lg font-semibold text-primary whitespace-nowrap">
                          Rs. {item.price}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>

                    <CardFooter className="p-5 pt-0">
                      <Button 
                        onClick={() => addToCart(item)}
                        variant="outline" 
                        className="w-full border-primary/20 hover:bg-primary/5 hover:text-primary transition-colors group-hover:border-primary"
                      >
                        <Plus className="w-4 h-4 mr-2" /> Add to Order
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
