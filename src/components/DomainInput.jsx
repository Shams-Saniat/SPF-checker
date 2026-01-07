import React, { useState } from 'react';

const DomainInput = ({ onSearch, loading }) => {
  const [domain, setDomain] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (domain.trim()) onSearch(domain.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="e.g. google.com"
        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition disabled:bg-blue-300 flex items-center"
      >
        {loading ? (
          <span className="animate-spin mr-2">🌀</span>
        ) : 'Check SPF'}
      </button>
    </form>
  );
};

export default DomainInput;