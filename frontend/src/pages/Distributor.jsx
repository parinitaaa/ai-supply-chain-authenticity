import React, { useState } from 'react';
import { updateStatus } from '../services/api';
import Alert from '../components/Alert';

const STATUS_OPTIONS = [
  'Manufactured',
  'Warehouse',
  'Distributor',
  'Retail',
  'Sold'
];

const Distributor = () => {
  const [productId, setProductId] = useState('');
  const [status, setStatus] = useState('Warehouse');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await updateStatus(productId, status);
      setResult(data);
      // Reset form
      setProductId('');
      setStatus('Warehouse');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'An error occurred during update.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">Distributor Portal</h1>
        <p className="mt-2 text-gray-500">Update product status along the supply chain.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        {error && (
          <div className="mb-6">
            <Alert type="error" message={error} />
          </div>
        )}

        {result && (
          <div className="mb-6 space-y-4">
            <Alert type="success" message={`Status updated to ${result.new_status} successfully!`} />
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Transaction Hash</p>
              <p className="font-mono text-sm break-all text-blue-600">{result.transaction_hash}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product ID
            </label>
            <input
              type="text"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
              placeholder="Enter product ID to update"
              disabled={loading}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              required
              disabled={loading}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white transition-colors appearance-none"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl transition-colors shadow-sm disabled:opacity-70 flex justify-center items-center"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Updating Blockchain...
              </span>
            ) : (
              'Update Status'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Distributor;
