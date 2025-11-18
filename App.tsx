
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { type Chat } from '@google/genai';
import { type Message, type JournalEntry } from './types';
import { createChatSession } from './services/geminiService';
import * as journalService from './services/journalService';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import JournalModal from './components/JournalModal';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: 'Здравствуйте! Я ваш эмпатичный AI-помощник. Расскажите, что вас беспокоит? Я здесь, чтобы выслушать и поддержать вас.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    setJournalEntries(journalService.getJournalEntries());
  }, []);

  const sendMessage = useCallback(async (userInput: string) => {
    if (!userInput.trim()) return;

    setIsLoading(true);
    const newMessages: Message[] = [
      ...messages,
      { role: 'user', content: userInput },
    ];
    setMessages(newMessages);

    try {
      if (!chatRef.current) {
        chatRef.current = createChatSession();
      }
      
      const stream = await chatRef.current.sendMessageStream({ message: userInput });

      setMessages((prev) => [...prev, { role: 'model', content: '' }]);

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        setMessages((prev) => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage && lastMessage.role === 'model') {
            return [
              ...prev.slice(0, -1),
              { ...lastMessage, content: lastMessage.content + chunkText },
            ];
          }
          return prev;
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'model', content: 'Произошла ошибка. Пожалуйста, попробуйте еще раз.' },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const handleSaveToJournal = (content: string) => {
    journalService.saveJournalEntry(content);
    setJournalEntries(journalService.getJournalEntries());
  };

  const handleDeleteJournalEntry = (id: number) => {
    journalService.deleteJournalEntry(id);
    setJournalEntries(journalService.getJournalEntries());
  };

  return (
    <div className="flex flex-col h-screen bg-brand-bg font-sans">
      <Header onToggleJournal={() => setIsJournalOpen(!isJournalOpen)} />
      <main className="flex-1 overflow-y-auto">
        <ChatWindow messages={messages} isLoading={isLoading} onSaveToJournal={handleSaveToJournal} />
      </main>
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200">
        <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
      </footer>
      <JournalModal
        isOpen={isJournalOpen}
        onClose={() => setIsJournalOpen(false)}
        entries={journalEntries}
        onDelete={handleDeleteJournalEntry}
      />
    </div>
  );
};

export default App;
