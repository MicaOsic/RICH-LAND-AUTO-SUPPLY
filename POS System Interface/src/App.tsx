import { useState } from 'react';
import { Navigation, NavSection } from './components/pos/Navigation';
import { Customer } from './components/pos/Customer';
import { Suppliers } from './components/pos/Suppliers';
import { Product } from './components/pos/Product';
import { StockIn } from './components/pos/StockIn';
import { Sales } from './components/pos/Sales';
import { Invoice } from './components/pos/Invoice';
import { Reports } from './components/pos/Reports';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('sales');

  const renderContent = () => {
    switch (activeSection) {
      case 'customer':
        return <Customer />;
      case 'suppliers':
        return <Suppliers />;
      case 'product':
        return <Product />;
      case 'stockin':
        return <StockIn />;
      case 'sales':
        return <Sales />;
      case 'invoice':
        return <Invoice />;
      case 'reports':
        return <Reports />;
      default:
        return <Sales />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-background">
      <Navigation activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="flex-1 overflow-hidden bg-muted/30">
        {renderContent()}
      </main>
    </div>
  );
}
