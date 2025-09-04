
import React from 'react';

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center gap-4 p-8">
    <div className="w-16 h-16 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
    <p className="text-lg text-gray-600 dark:text-gray-300">AI is analyzing the scene...</p>
  </div>
);

export default LoadingSpinner;
