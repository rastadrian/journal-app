export interface JournalEntry {
  id: string;
  content: string;
  type: string;
  context: {
    labels: string[];
    people: string[];
  };
}

export interface JournalEntryRequest {
  content: string;
}