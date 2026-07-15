import React from 'react';
import { FiCheck } from 'react-icons/fi';

const STAGES = [
  'Manufactured',
  'Warehouse',
  'Distributor',
  'Retail',
  'Sold'
];

const StatusTimeline = ({ currentStatus }) => {
  const currentIndex = STAGES.indexOf(currentStatus);

  return (
    <div className="py-8">
      <div className="relative">
        {/* Line */}
        <div className="absolute left-1/2 md:left-8 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2 md:translate-x-0" />
        
        <div className="space-y-8">
          {STAGES.map((stage, index) => {
            const isCompleted = index <= currentIndex;
            const isCurrent = index === currentIndex;

            return (
              <div key={stage} className="relative flex flex-col md:flex-row items-center md:items-start group">
                <div className="flex items-center justify-center md:justify-start w-full md:w-auto">
                  <div 
                    className={`z-10 flex items-center justify-center w-8 h-8 rounded-full border-4 shadow-sm transition-colors ${
                      isCompleted 
                        ? 'bg-blue-600 border-blue-100 text-white' 
                        : 'bg-white border-gray-200 text-gray-400'
                    } ${isCurrent ? 'ring-4 ring-blue-100' : ''}`}
                  >
                    {isCompleted ? <FiCheck className="w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-gray-300" />}
                  </div>
                </div>
                
                <div className={`mt-3 md:mt-0 md:ml-6 text-center md:text-left ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                  <h4 className="text-lg font-bold">{stage}</h4>
                  {isCurrent && (
                    <span className="inline-block mt-1 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                      Current Location
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatusTimeline;
