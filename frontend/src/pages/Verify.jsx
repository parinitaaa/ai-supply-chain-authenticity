import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProduct } from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Alert from '../components/Alert';
import { FiSearch, FiUpload } from 'react-icons/fi';
import jsQR from 'jsqr';

const Verify = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('id') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [productId, setProductId] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  const fetchProduct = async (id) => {
    if (!id) return;
    setLoading(true);
    setError(null);
    setProduct(null);
    try {
      const data = await getProduct(id);
      setProduct(data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to verify product.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) {
      fetchProduct(productId);
    }
  }, [productId]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ id: query.trim() });
      setProductId(query.trim());
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;
        context.drawImage(img, 0, 0, img.width, img.height);
        const imageData = context.getImageData(0, 0, img.width, img.height);
        
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        
        if (code) {
          setQuery(code.data);
          setProductId(code.data);
          setSearchParams({ id: code.data });
        } else {
          setError("Could not detect a valid QR code in the image.");
          setProduct(null);
        }
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">Verify Product</h1>
        <p className="mt-2 text-gray-500">Scan QR or enter Product ID to verify authenticity.</p>
      </div>

      <div className="max-w-xl mx-auto mb-10">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FiSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Product ID (e.g., P001)"
              className="block w-full pl-11 pr-4 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-lg shadow-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl transition-colors shadow-sm disabled:opacity-70"
          >
            Verify
          </button>
        </form>
        
        <div className="mt-6 flex flex-col items-center">
          <div className="flex items-center gap-4 text-gray-500 mb-4">
            <div className="h-px bg-gray-300 w-16"></div>
            <span className="text-sm font-medium uppercase tracking-widest">or</span>
            <div className="h-px bg-gray-300 w-16"></div>
          </div>
          
          <label className="cursor-pointer flex items-center justify-center gap-2 w-full px-6 py-4 bg-white border-2 border-dashed border-gray-300 hover:border-purple-500 hover:bg-purple-50 rounded-2xl transition-colors shadow-sm text-gray-700 font-medium group">
            <FiUpload className="w-5 h-5 text-purple-500 group-hover:scale-110 transition-transform" />
            Upload QR Code Image
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileUpload}
              disabled={loading}
            />
          </label>
        </div>
      </div>

      {loading && <Loader />}

      {error && !loading && (
        <div className="max-w-2xl mx-auto">
          <Alert type="error" message={`Verification Failed: ${error}`} />
          <div className="mt-6 p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
             <h3 className="text-xl font-bold text-red-800 mb-2">⚠ Possible Counterfeit Product</h3>
             <p className="text-red-600">This product ID could not be found on the blockchain.</p>
          </div>
        </div>
      )}

      {product && !loading && (
        <div className="space-y-6">
          <div className="max-w-2xl mx-auto">
            <div className="p-4 bg-green-50 border border-green-200 rounded-2xl text-center flex items-center justify-center gap-3">
               <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-xl">✓</div>
               <h3 className="text-xl font-bold text-green-800">Genuine Product Verified</h3>
            </div>
          </div>
          <ProductCard product={product} />
        </div>
      )}
    </div>
  );
};

export default Verify;
