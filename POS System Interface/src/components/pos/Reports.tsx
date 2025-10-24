import { TrendingUp, DollarSign, Package, Users } from 'lucide-react';
import { Card } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const salesData = [
  { month: 'Jan', sales: 45000 },
  { month: 'Feb', sales: 52000 },
  { month: 'Mar', sales: 48000 },
  { month: 'Apr', sales: 61000 },
  { month: 'May', sales: 55000 },
  { month: 'Jun', sales: 67000 },
];

const topProducts = [
  { name: 'ALTERNATOR ASSY -MIT 4D55, 4D56, (12V,90A) D/P W/VAC', sales: 234 },
  { name: 'Brake Pads', sales: 189 },
  { name: 'Air Filter', sales: 156 },
  { name: 'Battery', sales: 134 },
  { name: 'Spark Plugs', sales: 112 },
];

export function Reports() {
  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-6">
        <h2>Business Reports</h2>
        <p className="text-muted-foreground mt-1">Analytics and performance metrics</p>
      </div>
      
      <div className="p-6 space-y-6 flex-1 overflow-auto">
        <div className="grid grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-muted-foreground">Total Revenue</div>
                <div className="text-2xl">$328,000</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-muted-foreground">Monthly Growth</div>
                <div className="text-2xl">+12.5%</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-muted-foreground">Products Sold</div>
                <div className="text-2xl">2,847</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-muted-foreground">Active Customers</div>
                <div className="text-2xl">1,234</div>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="mb-4">Monthly Sales Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
          
          <Card className="p-6">
            <h3 className="mb-4">Top Selling Products</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProducts}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
        
        <Card className="p-6">
          <h3 className="mb-4">Recent Activity Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span>Total Transactions Today</span>
              <span>47 transactions</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span>Average Transaction Value</span>
              <span>$156.78</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span>Low Stock Items</span>
              <span>3 products</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Pending Deliveries</span>
              <span>8 shipments</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
