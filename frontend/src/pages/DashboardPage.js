import React, { useState, useEffect } from 'react';
import api from '../api/client';

function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await api.get('/dashboard');
      setDashboard(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><div className="loading">Loading dashboard...</div></div>;

  return (
    <div className="container">
      <h2 className="page-title">Dashboard</h2>
      
      {error && <div className="error">{error}</div>}
      
      {dashboard && (
        <>
          <div className="summary-cards">
            <div className="summary-card">
              <h3>Total Products</h3>
              <div className="value">{dashboard.totalProducts}</div>
            </div>
            <div className="summary-card">
              <h3>Total Stock</h3>
              <div className="value">{dashboard.totalQuantity}</div>
            </div>
            <div className="summary-card">
              <h3>Low Stock Items</h3>
              <div className="value">{dashboard.lowStockItems.length}</div>
            </div>
          </div>

          <div className="card">
            <h3>Low Stock Items</h3>
            {dashboard.lowStockItems.length === 0 ? (
              <div className="empty-state">
                <p>No low stock items. Your inventory looks good!</p>
              </div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Product Name</th>
                    <th>SKU</th>
                    <th>Quantity on Hand</th>
                    <th>Low Stock Threshold</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard.lowStockItems.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.sku}</td>
                      <td className="low-stock">{item.quantityOnHand}</td>
                      <td>{item.lowStockThreshold || dashboard.defaultLowStockThreshold}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default DashboardPage;
