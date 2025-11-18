
import { type JournalEntry } from '../types';

const JOURNAL_KEY = 'ai-psychologist-journal';

export const getJournalEntries = (): JournalEntry[] => {
  try {
    const entriesJson = localStorage.getItem(JOURNAL_KEY);
    if (!entriesJson) {
      return [];
    }
    const entries = JSON.parse(entriesJson) as JournalEntry[];
    // Sort entries by date, newest first
    return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Failed to parse journal entries from localStorage', error);
    return [];
  }
};

export const saveJournalEntry = (content: string): void => {
  const entries = getJournalEntries();
  const newEntry: JournalEntry = {
    id: Date.now(),
    date: new Date().toISOString(),
    content: content,
  };
  const updatedEntries = [newEntry, ...entries];
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(updatedEntries));
};

export const deleteJournalEntry = (id: number): void => {
  let entries = getJournalEntries();
  entries = entries.filter((entry) => entry.id !== id);
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
};
