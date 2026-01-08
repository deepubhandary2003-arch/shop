import { Link, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  FolderOpen, 
  Users, 
  ShoppingCart,
  LogOut,
  Home
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth';
import { useEffect } from 'react';

export function AdminLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md min-h-screen">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900">Admin Panel</h2>
            <p className="text-sm text-gray-600">Welcome, {user.name}</p>
          </div>
          
          <nav className="mt-6">
            <div className="px-6 py-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Main
              </p>
            </div>
            <Link
              to="/admin"
              className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100"
            >
              <LayoutDashboard className="h-5 w-5 mr-3" />
              Dashboard
            </Link>
            
            <div className="px-6 py-2 mt-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Catalog
              </p>
            </div>
            <Link
              to="/admin/categories"
              className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100"
            >
              <FolderOpen className="h-5 w-5 mr-3" />
              Categories
            </Link>
            <Link
              to="/admin/products"
              className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100"
            >
              <Package className="h-5 w-5 mr-3" />
              Products
            </Link>
            
            <div className="px-6 py-2 mt-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Management
              </p>
            </div>
            <Link
              to="/admin/users"
              className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100"
            >
              <Users className="h-5 w-5 mr-3" />
              Users
            </Link>
            <Link
              to="/admin/orders"
              className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100"
            >
              <ShoppingCart className="h-5 w-5 mr-3" />
              Orders
            </Link>
          </nav>
          
          <div className="absolute bottom-0 w-64 p-6 border-t">
            <Button
              variant="outline"
              className="w-full mb-2"
              onClick={() => navigate('/')}
            >
              <Home className="h-4 w-4 mr-2" />
              Back to Store
            </Button>
            <Button
              variant="destructive"
              className="w-full"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}