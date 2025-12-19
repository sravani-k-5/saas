import React, { useState, useEffect } from 'react';
import api from '../api/client';

function SettingsPage() {
  const [defaultLowStockThreshold, setDefaultLowStockThreshold] = useState('5');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await api.get('/settings');
      setDefaultLowStockThreshold(response.data.defaultLowStockThreshold.toString());
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      await api.put('/settings', {
        defaultLowStockThreshold: parseInt(defaultLowStockThreshold)
      });
      setSuccess('Settings saved successfully');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="container"><div className="loading">Loading settings...</div></div>;

  return (
    <div className="container">
      <h2 className="page-title">Settings</h2>
      
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      
      <div className="card" style={{ maxWidth: '500px' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="threshold">Default Low Stock Threshold</label>
            <input
              id="threshold"
              type="number"
              value={defaultLowStockThreshold}
              onChange={(e) => setDefaultLowStockThreshold(e.target.value)}
              min="0"
              required
            />
            <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginTop: '0.5rem' }}>
              Products with quantity less than or equal to this value will be marked as low stock.
            </p>
          </div>

          <button type="submit" className="button" disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SettingsPage;
