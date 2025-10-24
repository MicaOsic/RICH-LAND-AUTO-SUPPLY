import { Users, Truck, Package, PackagePlus, ShoppingCart, FileText, BarChart3 } from 'lucide-react';
import { Button } from '../ui/button';

export type NavSection = 'customer' | 'suppliers' | 'product' | 'stockin' | 'sales' | 'invoice' | 'reports';

interface NavigationProps {
  activeSection: NavSection;
  onSectionChange: (section: NavSection) => void;
}

export function Navigation({ activeSection, onSectionChange }: NavigationProps) {
  const navItems: { id: NavSection; label: string; icon: React.ReactNode }[] = [
    { id: 'customer', label: 'Customer', icon: <Users className="w-5 h-5" /> },
    { id: 'suppliers', label: 'Suppliers', icon: <Truck className="w-5 h-5" /> },
    { id: 'product', label: 'Product', icon: <Package className="w-5 h-5" /> },
    { id: 'stockin', label: 'Stock In', icon: <PackagePlus className="w-5 h-5" /> },
    { id: 'sales', label: 'Sales', icon: <ShoppingCart className="w-5 h-5" /> },
    { id: 'invoice', label: 'Invoice', icon: <FileText className="w-5 h-5" /> },
    { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-5 h-5" /> },
  ];

  return (
    <div className="w-64 bg-primary text-primary-foreground h-full flex flex-col">
      <div className="p-6 border-b border-primary-foreground/10">
        <h1 className="text-white">Rich Land Auto Supply</h1>
        <p className="text-primary-foreground/70 mt-1">POS System</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant={activeSection === item.id ? 'secondary' : 'ghost'}
            className={`w-full justify-start gap-3 ${
              activeSection === item.id
                ? 'bg-white text-primary hover:bg-white/90'
                : 'text-primary-foreground hover:bg-primary-foreground/10'
            }`}
            onClick={() => onSectionChange(item.id)}
          >
            {item.icon}
            {item.label}
          </Button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-primary-foreground/10">
        <p className="text-primary-foreground/50">Version 1.0.0</p>
      </div>
    </div>
  );
}
