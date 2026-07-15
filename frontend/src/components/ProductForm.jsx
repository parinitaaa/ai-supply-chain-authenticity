import React, { useState } from 'react';

const ProductForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    product_id: '',
    product_name: '',
    manufacturer: '',
    description: '',
    batch_number: '',
    image_url: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const fields = [
    { name: 'product_id', label: 'Product ID', type: 'text', placeholder: 'e.g., P001' },
    { name: 'product_name', label: 'Product Name', type: 'text', placeholder: 'e.g., RTX 4090' },
    { name: 'manufacturer', label: 'Manufacturer', type: 'text', placeholder: 'e.g., NVIDIA' },
    { name: 'description', label: 'Description', type: 'text', placeholder: 'e.g., 24GB GDDR6X' },
    { name: 'batch_number', label: 'Batch Number', type: 'text', placeholder: 'e.g., BATCH-2023-XYZ' },
    { name: 'image_url', label: 'Image URL', type: 'url', placeholder: 'https://...' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fields.map(field => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label}
            </label>
            <input
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              required
              disabled={isLoading}
              placeholder={field.placeholder}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-100 disabled:text-gray-500"
            />
          </div>
        ))}
      </div>
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm disabled:opacity-70 flex justify-center items-center"
      >
        {isLoading ? (
           <span className="flex items-center gap-2">
             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
             Processing on Blockchain...
           </span>
        ) : (
          'Register Product'
        )}
      </button>
    </form>
  );
};

export default ProductForm;
