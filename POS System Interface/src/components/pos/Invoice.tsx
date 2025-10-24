import { Search, Eye, Download, Calendar } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';

const mockInvoices = [
  { id: 'INV-001', date: '2025-10-24', customer: 'Mica Jane May Osic', amount: 'Php 245.67', status: 'Paid' },
  { id: 'INV-002', date: '2025-10-23', customer: 'Elija Sambaan', amount: 'Php 1,234.50', status: 'Paid' },
  { id: 'INV-003', date: '2025-10-23', customer: 'Jeziel Kate Orate', amount: 'Php 567.89', status: 'Pending' },
  { id: 'INV-004', date: '2025-10-22', customer: 'Hazel Penales', amount: 'Php 890.23', status: 'Paid' },
  { id: 'INV-005', date: '2025-10-21', customer: 'Franco Oga', amount: 'Php 345.99', status: 'Overdue' },
  { id: 'INV-006', date: '2025-10-21', customer: 'John Smith', amount: 'Php 678.45', status: 'Paid' },
  { id: 'INV-007', date: '2025-10-20', customer: 'Sarah Johnson', amount: 'Php 2,100.00', status: 'Paid' },
];

export function Invoice() {
  const getStatusVariant = (status: string) => {
    if (status === 'Paid') return 'default';
    if (status === 'Pending') return 'secondary';
    return 'destructive';
  };

  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-6">
        <h2>Invoice Management</h2>
        <p className="text-muted-foreground mt-1">View and manage customer invoices</p>
      </div>
      
      <div className="p-6 space-y-6 flex-1 overflow-auto">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search invoices by ID or customer name..." 
              className="pl-10 bg-input-background"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <Card className="p-4">
            <div className="text-muted-foreground mb-1">Total Invoices</div>
            <div className="text-2xl">{mockInvoices.length}</div>
          </Card>
          <Card className="p-4">
            <div className="text-muted-foreground mb-1">Paid</div>
            <div className="text-2xl">{mockInvoices.filter(i => i.status === 'Paid').length}</div>
          </Card>
          <Card className="p-4">
            <div className="text-muted-foreground mb-1">Pending/Overdue</div>
            <div className="text-2xl">{mockInvoices.filter(i => i.status !== 'Paid').length}</div>
          </Card>
        </div>
        
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>{invoice.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      {invoice.date}
                    </div>
                  </TableCell>
                  <TableCell>{invoice.customer}</TableCell>
                  <TableCell>{invoice.amount}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(invoice.status)}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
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
