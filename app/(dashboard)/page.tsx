export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-500 mb-2">Total Products</div>
          <div className="text-3xl font-bold text-gray-900">0</div>
          <div className="text-sm text-green-600 mt-2">+0% from last month</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-500 mb-2">Total Stock Value</div>
          <div className="text-3xl font-bold text-gray-900">$0</div>
          <div className="text-sm text-green-600 mt-2">+0% from last month</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-500 mb-2">Low Stock Items</div>
          <div className="text-3xl font-bold text-red-600">0</div>
          <div className="text-sm text-gray-500 mt-2">Requires attention</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-sm font-medium text-gray-500 mb-2">Pending Orders</div>
          <div className="text-3xl font-bold text-gray-900">0</div>
          <div className="text-sm text-gray-500 mt-2">Active orders</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <p className="text-gray-500">No recent activity</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <button className="w-full px-4 py-2 text-left text-sm text-white bg-blue-600 rounded hover:bg-blue-700">
              Add New Product
            </button>
            <button className="w-full px-4 py-2 text-left text-sm text-white bg-green-600 rounded hover:bg-green-700">
              Create Purchase Order
            </button>
            <button className="w-full px-4 py-2 text-left text-sm text-white bg-purple-600 rounded hover:bg-purple-700">
              Record Stock Adjustment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
