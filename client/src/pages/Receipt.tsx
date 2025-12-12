import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Share2, Download } from 'lucide-react';
import { format } from 'date-fns';

export default function Receipt() {
  const [, setLocation] = useLocation();
  const date = new Date();

  // Mock data since cart is cleared
  const mockItems = [
    { name: 'Avocado Toast Royale', qty: 1, price: 14.50 },
    { name: 'Artisan Cappuccino', qty: 2, price: 5.50 }
  ];
  const subtotal = 25.50;
  const tax = 1.28;
  const total = 26.78;

  return (
    <div className="min-h-screen bg-muted/30 p-6 flex flex-col">
      <header className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="icon" onClick={() => setLocation('/')}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-lg font-serif">E-Receipt</h1>
        <Button variant="ghost" size="icon">
          <Share2 className="w-5 h-5" />
        </Button>
      </header>

      <div className="flex-1 flex justify-center items-start">
        <div className="w-full max-w-sm bg-white shadow-lg p-8 rounded-sm relative receipt-edge">
          {/* Receipt Content */}
          <div className="text-center space-y-4 mb-8 border-b border-dashed border-gray-200 pb-6">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-2 font-serif text-xl font-bold">K</div>
            <h2 className="text-2xl font-serif text-gray-900">Cafe Klay</h2>
            <div className="text-xs text-gray-500 uppercase tracking-widest space-y-1">
              <p>123 Artisan Avenue, NY</p>
              <p>+1 (555) 012-3456</p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Date</span>
              <span>{format(date, 'MMM dd, yyyy')}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Time</span>
              <span>{format(date, 'hh:mm a')}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Order ID</span>
              <span>#CK-8821</span>
            </div>
          </div>

          <div className="space-y-4 mb-8 border-b border-dashed border-gray-200 pb-6">
            {mockItems.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-gray-900"><span className="text-gray-400 mr-2">{item.qty}x</span>{item.name}</span>
                <span className="text-gray-900">${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-8">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Tax (5%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-serif font-bold text-gray-900 pt-4">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="text-center space-y-4">
            <div className="inline-block px-4 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider">
              Payment Successful
            </div>
            <p className="text-xs text-gray-400">Thank you for dining with us!</p>
          </div>

          {/* Zigzag bottom edge decoration */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMTBMMTAgMEwyMCAxMEgwWiIgZmlsbD0iI2Y1ZjVmMCIvPjwvc3ZnPg==')] bg-contain bg-bottom bg-repeat-x translate-y-full opacity-0"></div> 
          {/* Note: CSS zigzag is tricky without image, I'll rely on shadow for now */}
        </div>
      </div>

      <div className="mt-8 space-y-4 max-w-sm mx-auto w-full">
        <Button className="w-full" variant="outline">
          <Download className="w-4 h-4 mr-2" /> Download PDF
        </Button>
        <Button 
          className="w-full" 
          onClick={() => setLocation('/')}
        >
          Order More
        </Button>
      </div>
    </div>
  );
}
