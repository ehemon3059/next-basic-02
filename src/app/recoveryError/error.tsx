'use client';

import { useEffect } from 'react';

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Caught error:', error);
  }, [error]);

  return (
    <div className="h-120 flex flex-col items-center justify-center bg-red-50 px-4">
      <h1 className="text-3xl font-bold text-red-700 mb-4">Something went wrong!</h1>
      <p className="text-gray-800 mb-6">{error.message}</p>
      <button
        onClick={() => reset()}
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
      >
        Try Again
      </button>
    </div>
  );
}
