import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth/middleware';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-gray-900 text-white">
        <div className="p-4">
          <h1 className="text-xl font-bold">ERP Inventory</h1>
        </div>
        <nav className="mt-8">
          <a
            href="/"
            className="block px-4 py-2 hover:bg-gray-800 transition"
          >
            Dashboard
          </a>
          <a
            href="/products"
            className="block px-4 py-2 hover:bg-gray-800 transition"
          >
            Products
          </a>
          <a
            href="/stock"
            className="block px-4 py-2 hover:bg-gray-800 transition"
          >
            Stock
          </a>
          <a
            href="/warehouses"
            className="block px-4 py-2 hover:bg-gray-800 transition"
          >
            Warehouses
          </a>
          <a
            href="/purchases"
            className="block px-4 py-2 hover:bg-gray-800 transition"
          >
            Purchases
          </a>
          <a
            href="/sales"
            className="block px-4 py-2 hover:bg-gray-800 transition"
          >
            Sales
          </a>
          <a
            href="/reports"
            className="block px-4 py-2 hover:bg-gray-800 transition"
          >
            Reports
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <div className="ml-64">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between px-8 py-4">
            <h2 className="text-2xl font-semibold text-gray-800">Dashboard</h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{session.user?.name}</span>
              <form action="/api/auth/signout" method="post">
                <button
                  type="submit"
                  className="px-4 py-2 text-sm text-white bg-red-600 rounded hover:bg-red-700"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
