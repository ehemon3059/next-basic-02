'use client';

import { useEffect, useState } from 'react';

export default function HomePage() {
  const [message, setMessage] = useState('');
  const [hasError, setHasError] = useState(false);

  const order = false; // Toggle this to true/false to simulate

  const handleConfirmOrder = () => {
    if (order) {
      setMessage('✅ Order confirmed successfully!');
    } else {
      setHasError(true);
    }
  };

  useEffect(() => {
    if (hasError) {
      // This will be caught by app/error.tsx because it's in the rendering phase
      throw new Error('❌ Order failed! Something went wrong.');
    }
  }, [hasError]);

  return (
    <div className="h-120 flex flex-col items-center justify-center px-4 bg-gray-700">
      <h1 className="text-3xl font-bold mb-6">Order Confirmation Page</h1>

      <p className='text-amber-600 mt-5 mb-5'>If you this line of code make true ( const order = false; ) then it will always show successfully</p>

      <button
        onClick={handleConfirmOrder}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition mb-4"
      >
        Confirm Order
      </button>

      {message && (
        <p className="text-green-600 font-medium text-lg">{message}</p>
      )}
    </div>
  );
}
