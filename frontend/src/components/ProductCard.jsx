import React from 'react';
import StatusTimeline from './StatusTimeline';

const ProductCard = ({ product }) => {
  const { metadata, blockchain } = product;

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      <div className="flex flex-col md:flex-row">
        {/* Left column: Image & Basic Info */}
        <div className="md:w-1/3 bg-gray-50 p-8 flex flex-col items-center text-center border-r border-gray-100">
          <div className="w-48 h-48 rounded-2xl overflow-hidden bg-white shadow-sm mb-6 border border-gray-100">
            {metadata.image_url ? (
              <img src={metadata.image_url} alt={metadata.product_name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
            )}
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{metadata.product_name}</h2>
          <p className="text-blue-600 font-medium mb-4">{metadata.manufacturer}</p>
          
          <div className="w-full bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4 text-left">
            <p className="text-sm text-gray-500 mb-1">Product ID</p>
            <p className="font-mono text-sm text-gray-800 break-all">{metadata.product_id}</p>
          </div>
          
          <div className="w-full bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-left">
            <p className="text-sm text-gray-500 mb-1">Batch Number</p>
            <p className="font-mono text-sm text-gray-800 break-all">{metadata.batch_number}</p>
          </div>
        </div>

        {/* Right column: Details & Timeline */}
        <div className="md:w-2/3 p-8 flex flex-col">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-2 border-b pb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{metadata.description}</p>
          </div>
          
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Blockchain Status</h3>
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-blue-500 font-semibold uppercase tracking-wider mb-1">Contract Timestamp</p>
                  <p className="text-sm font-medium text-gray-800">
                    {new Date(blockchain.timestamp * 1000).toLocaleString()}
                  </p>
                </div>
                <div className="mt-2 sm:mt-0">
                  <span className="px-4 py-1.5 bg-blue-600 text-white text-sm font-bold rounded-full shadow-sm">
                    {blockchain.currentStatus}
                  </span>
                </div>
              </div>
              <StatusTimeline currentStatus={blockchain.currentStatus} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
