
import React from 'react';
import { type JournalEntry } from '../types';
import CloseIcon from './icons/CloseIcon';
import TrashIcon from './icons/TrashIcon';

interface JournalModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: JournalEntry[];
  onDelete: (id: number) => void;
}

const JournalModal: React.FC<JournalModalProps> = ({ isOpen, onClose, entries, onDelete }) => {
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-brand-bg rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col animate-fadeInUp"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-brand-bg rounded-t-lg">
          <h2 className="text-xl font-bold text-brand-text-primary">Ваш журнал</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100" aria-label="Закрыть журнал">
            <CloseIcon className="w-6 h-6 text-brand-text-secondary" />
          </button>
        </header>
        <div className="p-6 overflow-y-auto">
          {entries.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-brand-text-secondary">Ваш журнал пока пуст.</p>
              <p className="text-sm text-gray-400 mt-2">Нажмите на значок закладки рядом с ответом, чтобы сохранить его здесь.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {entries.map((entry) => (
                <li key={entry.id} className="bg-white p-4 rounded-lg shadow-sm group">
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-gray-500 mb-2">
                      {new Date(entry.date).toLocaleDateString('ru-RU', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    <button
                      onClick={() => onDelete(entry.id)}
                      className="p-1 rounded-full text-gray-400 hover:bg-red-100 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Удалить запись"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-brand-text-primary whitespace-pre-wrap">{entry.content}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default JournalModal;
