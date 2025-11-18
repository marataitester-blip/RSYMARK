
export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface JournalEntry {
  id: number;
  date: string;
  content: string;
}
