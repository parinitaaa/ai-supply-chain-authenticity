import React, { useState } from 'react';
import ProductForm from '../components/ProductForm';
import QRDisplay from '../components/QRDisplay';
import Alert from '../components/Alert';
import { createProduct } from '../services/api';

const Manufacturer = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await createProduct(formData);
      setResult({
        ...data,
        product_id: formData.product_id
      });
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'An error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">Manufacturer Dashboard</h1>
        <p className="mt-2 text-gray-500">Register new products to the blockchain.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Product Information</h2>
            
            {error && (
              <div className="mb-6">
                <Alert type="error" message={error} />
              </div>
            )}
            
            {result && !loading && (
              <div className="mb-6 space-y-4">
                <Alert type="success" message="Product Registered Successfully!" />
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Transaction Hash</p>
                  <p className="font-mono text-sm break-all text-blue-600 mb-3">{result.transaction_hash}</p>
                  
                  <p className="text-xs text-gray-500 mb-1">Contract Address</p>
                  <p className="font-mono text-sm break-all text-gray-700">{result.contract_address}</p>
                </div>
              </div>
            )}

            <ProductForm onSubmit={handleSubmit} isLoading={loading} />
          </div>
        </div>

        <div className="lg:col-span-1">
          {result?.qr_code && (
            <div className="sticky top-24">
              <QRDisplay qrBase64={result.qr_code} productId={result.product_id} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Manufacturer;
