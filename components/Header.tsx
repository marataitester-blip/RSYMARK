
import React from 'react';
import BotIcon from './icons/BotIcon';
import JournalIcon from './icons/JournalIcon';

interface HeaderProps {
    onToggleJournal: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleJournal }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-brand-primary p-2 rounded-full">
              <BotIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-brand-text-primary">
              AI Психолог-консультант
            </h1>
          </div>
          <button
            onClick={onToggleJournal}
            className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
            aria-label="Открыть журнал"
          >
            <JournalIcon className="w-6 h-6 text-brand-text-secondary" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
