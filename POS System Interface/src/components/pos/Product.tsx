import { Search, Plus, Edit, Trash2, Package } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';

const mockProducts = [
  { id: 'P001', name: 'ALTERNATOR ASSY -MIT 4D55, 4D56, (12V,90A) D/P W/VAC', category: 'Electrical and Lighting', sku: 'EO-5W30-001', price: 'Php 240.99', stock: 145, status: 'In Stock' },
  { id: 'P002', name: 'Brake Pads Set', category: 'Brakes', sku: 'BP-SET-002', price: 'Php 890.99', stock: 67, status: 'In Stock' },
  { id: 'P003', name: 'Air Filter', category: 'Filters', sku: 'AF-STD-003', price: 'Php 1500.99', stock: 8, status: 'Low Stock' },
  { id: 'P004', name: 'Spark Plugs (Set of 4)', category: 'Ignition', sku: 'SP-4PC-004', price: 'Php 320.99', stock: 0, status: 'Out of Stock' },
  { id: 'P005', name: 'Windshield Wipers', category: 'Accessories', sku: 'WW-PAIR-005', price: 'Php 1990.99', stock: 92, status: 'In Stock' },
  { id: 'P006', name: 'Battery 12V', category: 'Electrical', sku: 'BAT-12V-006', price: 'Php 1299.99', stock: 34, status: 'In Stock' },
  { id: 'P007', name: 'Cabin Air Filter', category: 'Filters', sku: 'CAF-STD-007', price: 'Php 189.99', stock: 56, status: 'In Stock' },
  { id: 'P008', name: 'Transmission Fluid', category: 'Fluids', sku: 'TF-ATF-008', price: 'Php 285.99', stock: 73, status: 'In Stock' },
];

export function Product() {
  const getStockBadgeVariant = (status: string) => {
    if (status === 'In Stock') return 'default';
    if (status === 'Low Stock') return 'secondary';
    return 'destructive';
  };

  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-6">
        <h2>Product Catalog</h2>
        <p className="text-muted-foreground mt-1">Browse and manage your product inventory</p>
      </div>
      
      <div className="p-6 space-y-6 flex-1 overflow-auto">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search products by name, SKU, or category..." 
              className="pl-10 bg-input-background"
            />
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Product
          </Button>
        </div>
        
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product ID</TableHead>
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-muted-foreground" />
                      {product.name}
                    </div>
                  </TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.sku}</TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>
                    <Badge variant={getStockBadgeVariant(product.status)}>
                      {product.status}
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
