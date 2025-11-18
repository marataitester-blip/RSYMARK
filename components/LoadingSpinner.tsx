import React from 'react';
import BotIcon from './icons/BotIcon';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-start gap-3 justify-start animate-fadeInUp">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center">
          <BotIcon className="w-5 h-5 text-white" />
        </div>
        <div className="max-w-lg lg:max-w-xl px-4 py-3 rounded-2xl shadow-md bg-white text-brand-text-primary rounded-tl-none flex items-center space-x-2">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        </div>
    </div>
  );
};

export default LoadingSpinner;