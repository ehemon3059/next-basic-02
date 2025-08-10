'use client';

import { useState, useEffect } from 'react';

export default function HomePage() {
  const [shouldThrow, setShouldThrow] = useState(false);
  const [loadComplete, setLoadComplete] = useState(false);

  // Simulate error on initial load
  useEffect(() => {
    // Let's simulate a 50% chance of failure
    const fail = Math.random() < 0.5;
    if (fail) {
      setShouldThrow(true);
    } else {
      setLoadComplete(true);
    }
  }, []);

  // If failure, throw error (this triggers error.tsx)
  if (shouldThrow) {
    throw new Error('💥 Simulated page load failure.');
  }

  return (
    <div className="h-120 flex items-center justify-center bg-green-50 px-4">
      {loadComplete ? (
        <h1 className="text-3xl font-bold text-green-700">✅ Page loaded successfully!</h1>
      ) : (
        <h1 className="text-3xl font-bold text-gray-700">Loading...</h1>
      )}
    </div>
  );
}
