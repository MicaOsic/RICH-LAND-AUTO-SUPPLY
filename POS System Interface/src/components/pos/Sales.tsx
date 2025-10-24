import { Search, Plus, ShoppingCart, Minus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Separator } from '../ui/separator';

const availableProducts = [
  { id: 'P001', name: 'ALTERNATOR ASSY -MIT 4D55, 4D56, (12V,90A) D/P W/VAC', price: 24.99, stock: 145 },
  { id: 'P002', name: 'Brake Pads Set', price: 89.99, stock: 67 },
  { id: 'P005', name: 'Windshield Wipers', price: 19.99, stock: 92 },
  { id: 'P006', name: 'Battery 12V', price: 129.99, stock: 34 },
  { id: 'P007', name: 'Cabin Air Filter', price: 18.99, stock: 56 },
];

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export function Sales() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: typeof availableProducts[0]) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, change: number) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-6">
        <h2>Sales Terminal</h2>
        <p className="text-muted-foreground mt-1">Process customer transactions</p>
      </div>
      
      <div className="p-6 flex-1 overflow-auto">
        <div className="grid grid-cols-3 gap-6 h-full">
          <div className="col-span-2 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search products..." 
                className="pl-10 bg-input-background"
              />
            </div>
            
            <Card className="p-4">
              <h3 className="mb-4">Available Products</h3>
              <div className="grid grid-cols-2 gap-3">
                {availableProducts.map((product) => (
                  <Button
                    key={product.id}
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-start gap-2"
                    onClick={() => addToCart(product)}
                  >
                    <div className="w-full">
                      <div>{product.name}</div>
                      <div className="text-muted-foreground">Php {product.price.toFixed(2)}</div>
                      <div className="text-muted-foreground">Stock: {product.stock}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </Card>
          </div>
          
          <div className="space-y-4">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingCart className="w-5 h-5" />
                <h3>Current Sale</h3>
              </div>
              
              {cart.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No items in cart</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="space-y-2">
                      <div>
                        <div>{item.name}</div>
                        <div className="text-muted-foreground">${item.price.toFixed(2)} each</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => removeFromCart(item.id)}
                          className="ml-auto"
                        >
                          Remove
                        </Button>
                      </div>
                      <Separator />
                    </div>
                  ))}
                </div>
              )}
            </Card>
            
            <Card className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              
              <Button className="w-full mt-4" disabled={cart.length === 0}>
                Complete Sale
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
