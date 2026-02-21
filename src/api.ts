import { type JournalEntry, type JournalEntryRequest } from './types';

const API_BASE_URL = 'http://localhost:8080';

export const journalApi = {
  // Fetch all journal entries
  fetchEntries: async (): Promise<JournalEntry[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/journal`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const entries = await response.json();
      return entries;
    } catch (error) {
      console.error('Error fetching journal entries:', error);
      throw error;
    }
  },

  // Create a new journal entry
  createEntry: async (entry: JournalEntryRequest): Promise<JournalEntry> => {
    try {
      const response = await fetch(`${API_BASE_URL}/journal`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(entry),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const newEntry = await response.json();
      return newEntry;
    } catch (error) {
      console.error('Error creating journal entry:', error);
      throw error;
    }
  },
};