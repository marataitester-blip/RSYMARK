
import React, { useState } from 'react';
import { type Message } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';
import BookmarkIcon from './icons/BookmarkIcon';

interface MessageProps {
  message: Message;
  onSaveToJournal: (content: string) => void;
}

const MessageBubble: React.FC<MessageProps> = ({ message, onSaveToJournal }) => {
  const isModel = message.role === 'model';
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    if (isModel) {
      onSaveToJournal(message.content);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className={`group flex items-start gap-3 animate-fadeInUp ${isModel ? 'justify-start' : 'justify-end'}`}>
      {isModel && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center">
          <BotIcon className="w-5 h-5 text-white" />
        </div>
      )}
      <div
        className={`relative max-w-lg lg:max-w-xl px-5 py-3 rounded-2xl shadow-md ${
          isModel
            ? 'bg-white text-brand-text-primary rounded-tl-none'
            : 'bg-brand-primary text-white rounded-br-none'
        }`}
      >
        <p className="text-base leading-relaxed whitespace-pre-wrap">{message.content}</p>
        {isModel && message.content && (
            <div className="absolute top-2 -right-10 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {isSaved ? (
                    <span className="text-xs text-brand-primary font-semibold">Сохранено!</span>
                ) : (
                    <button onClick={handleSave} className="p-1 rounded-full hover:bg-gray-200" aria-label="Сохранить в журнал">
                        <BookmarkIcon className="w-5 h-5 text-gray-400" />
                    </button>
                )}
            </div>
        )}
      </div>
       {!isModel && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
          <UserIcon className="w-5 h-5 text-gray-600" />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
