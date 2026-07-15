import React from 'react';
import { FiDownload } from 'react-icons/fi';

const QRDisplay = ({ qrBase64, productId }) => {
  if (!qrBase64) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrBase64;
    link.download = `product-${productId}-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Product QR Code</h3>
      <div className="p-2 bg-white border-2 border-gray-100 rounded-xl shadow-sm">
        <img src={qrBase64} alt="Product QR Code" className="w-48 h-48 object-contain" />
      </div>
      <button
        onClick={handleDownload}
        className="mt-6 flex items-center gap-2 px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-xl transition-colors"
      >
        <FiDownload className="w-4 h-4" />
        Download QR
      </button>
    </div>
  );
};

export default QRDisplay;
