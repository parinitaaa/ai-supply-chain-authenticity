import React from 'react';
import { Link } from 'react-router-dom';
import { FiBox, FiTruck, FiSearch, FiShield } from 'react-icons/fi';

const Home = () => {
  const features = [
    {
      title: 'Manufacturer Registration',
      description: 'Register new products on the blockchain with immutable records.',
      icon: <FiBox className="w-8 h-8 text-blue-500" />,
      path: '/manufacturer',
      color: 'bg-blue-50'
    },
    {
      title: 'Distributor Tracking',
      description: 'Update product status at every stage of the supply chain.',
      icon: <FiTruck className="w-8 h-8 text-green-500" />,
      path: '/distributor',
      color: 'bg-green-50'
    },
    {
      title: 'Consumer Verification',
      description: 'Scan QR codes to verify authenticity and track product journey.',
      icon: <FiSearch className="w-8 h-8 text-purple-500" />,
      path: '/verify',
      color: 'bg-purple-50'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-blue-100 rounded-full">
            <FiShield className="w-16 h-16 text-blue-600" />
          </div>
        </div>
        <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl mb-4">
          <span className="block">AI-Powered</span>
          <span className="block text-blue-600">Supply Chain Authenticity</span>
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          Track products from manufacturing to retail using secure blockchain technology and AI verification.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {features.map((feature, index) => (
          <Link key={index} to={feature.path} className="group block h-full">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2">
              <div className={`p-5 rounded-2xl ${feature.color} mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500">{feature.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
