import { Search, Plus, Calendar, Truck } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';

const mockStockEntries = [
  { id: 'SI001', date: '2025-10-20', supplier: 'AutoParts Direct Inc.', product: 'Engine Oil 5W-30', quantity: 50, status: 'Received' },
  { id: 'SI002', date: '2025-10-21', supplier: 'Global Motors Supply', product: 'Brake Pads Set', quantity: 30, status: 'Received' },
  { id: 'SI003', date: '2025-10-22', supplier: 'Premium Parts Co.', product: 'Air Filter', quantity: 100, status: 'Pending' },
  { id: 'SI004', date: '2025-10-23', supplier: 'AutoParts Direct Inc.', product: 'Battery 12V', quantity: 20, status: 'In Transit' },
  { id: 'SI005', date: '2025-10-23', supplier: 'Global Motors Supply', product: 'Spark Plugs (Set of 4)', quantity: 75, status: 'Received' },
];

export function StockIn() {
  const getStatusVariant = (status: string) => {
    if (status === 'Received') return 'default';
    if (status === 'In Transit') return 'secondary';
    return 'outline';
  };

  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-6">
        <h2>Stock In Management</h2>
        <p className="text-muted-foreground mt-1">Track incoming inventory and deliveries</p>
      </div>
      
      <div className="p-6 space-y-6 flex-1 overflow-auto">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search stock entries by ID, supplier, or product..." 
              className="pl-10 bg-input-background"
            />
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            New Stock Entry
          </Button>
        </div>
        
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Entry ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockStockEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      {entry.date}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-muted-foreground" />
                      {entry.supplier}
                    </div>
                  </TableCell>
                  <TableCell>{entry.product}</TableCell>
                  <TableCell>{entry.quantity} units</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(entry.status)}>
                      {entry.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}
