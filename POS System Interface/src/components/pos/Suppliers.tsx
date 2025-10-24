import { Search, Plus, Edit, Trash2, Building2, Phone, Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';

const mockSuppliers = [
  { id: 'S001', name: 'AutoParts Direct Inc.', contact: 'Robert Chen', phone: '555-1001', email: 'robert@autopartsdirect.com', status: 'Active' },
  { id: 'S002', name: 'Global Motors Supply', contact: 'Lisa Anderson', phone: '555-1002', email: 'lisa@globalmotors.com', status: 'Active' },
  { id: 'S003', name: 'Premium Parts Co.', contact: 'James Wilson', phone: '555-1003', email: 'james@premiumparts.com', status: 'Active' },
  { id: 'S004', name: 'Speed Auto Wholesale', contact: 'Maria Garcia', phone: '555-1004', email: 'maria@speedauto.com', status: 'Inactive' },
];

export function Suppliers() {
  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-6">
        <h2>Supplier Management</h2>
        <p className="text-muted-foreground mt-1">Manage your supplier relationships</p>
      </div>
      
      <div className="p-6 space-y-6 flex-1 overflow-auto">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search suppliers by name or contact..." 
              className="pl-10 bg-input-background"
            />
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Supplier
          </Button>
        </div>
        
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Supplier ID</TableHead>
                <TableHead>Company Name</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSuppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell>{supplier.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      {supplier.name}
                    </div>
                  </TableCell>
                  <TableCell>{supplier.contact}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {supplier.phone}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      {supplier.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={supplier.status === 'Active' ? 'default' : 'secondary'}>
                      {supplier.status}
                    </Badge>
                  </TableCell>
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
