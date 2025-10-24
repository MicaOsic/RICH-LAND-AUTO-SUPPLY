import { Search, Plus, Edit, Trash2, Phone, Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

const mockCustomers = [
  { id: 'C001', name: 'Mica Jane May Osic', phone: '555-0101', email: 'micaosic@email.com', totalPurchases: 'Php 12,450' },
  { id: 'C002', name: 'Elija Sambaan', phone: '555-0102', email: 'elijahsambaan@email.com', totalPurchases: 'Php 8,230' },
  { id: 'C003', name: 'Jeziel Kate Orate', phone: '555-0103', email: 'jezieoratew@email.com', totalPurchases: 'Php 15,670' },
  { id: 'C004', name: 'Hazel Penales', phone: '555-0104', email: 'hazelpenales@email.com', totalPurchases: 'Php 6,890' },
  { id: 'C005', name: 'Franco Oga', phone: '555-0105', email: 'francooga@email.com', totalPurchases: 'Php 9,340' },
];

export function Customer() {
  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-6">
        <h2>Customer Management</h2>
        <p className="text-muted-foreground mt-1">Manage your customer database</p>
      </div>
      
      <div className="p-6 space-y-6 flex-1 overflow-auto">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search customers by name, phone, or email..." 
              className="pl-10 bg-input-background"
            />
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Customer
          </Button>
        </div>
        
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Total Purchases</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>{customer.id}</TableCell>
                  <TableCell>{customer.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {customer.phone}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      {customer.email}
                    </div>
                  </TableCell>
                  <TableCell>{customer.totalPurchases}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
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
