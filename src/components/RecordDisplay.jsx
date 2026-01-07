import React from 'react';

const RecordDisplay = ({ record }) => {
  // Split record into parts to highlight specific mechanisms
  const parts = record.split(' ');

  return (
    <div className="bg-gray-900 text-green-400 font-mono p-4 rounded-lg break-all shadow-inner border border-gray-800">
      {parts.map((part, i) => {
        const isMechanism = part.startsWith('include:') || part.startsWith('redirect=');
        
        return (
          <span 
            key={i} 
            className={`mr-2 ${isMechanism ? 'text-yellow-400 font-bold underline decoration-yellow-600' : ''}`}
            title={isMechanism ? "External DNS lookup" : ""}
          >
            {part}
          </span>
        );
      })}
    </div>
  );
};

export default RecordDisplay;