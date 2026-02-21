import { useState, useEffect } from 'react';
import type { JournalEntry } from './types';
import { journalApi } from './api';
import JournalEntryForm from './components/JournalEntryForm';
import JournalEntryCard from './components/JournalEntryCard';

function App() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all entries when component mounts
  useEffect(() => {
    const fetchEntries = async () => {
      try {
        setLoading(true);
        const fetchedEntries = await journalApi.fetchEntries();
        setEntries(fetchedEntries);
      } catch (err) {
        setError('Failed to fetch journal entries');
        console.error('Error fetching entries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEntries();
  }, []);

  const handleCreateEntry = async (entry: { content: string }) => {
    try {
      const newEntry = await journalApi.createEntry(entry);
      setEntries(prev => [newEntry, ...prev]);
    } catch (err) {
      setError('Failed to create journal entry');
      console.error('Error creating entry:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Journal App
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Entry Form */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              New Journal Entry
            </h2>
            <JournalEntryForm onSubmit={handleCreateEntry} />
          </div>

          {/* Right Column - Entries Grid */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Journal Entries
            </h2>

            {loading ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
                <p className="text-gray-600 dark:text-gray-400">Loading entries...</p>
              </div>
            ) : error ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
                <p className="text-red-600 dark:text-red-400">{error}</p>
              </div>
            ) : entries.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
                <p className="text-gray-600 dark:text-gray-400">No journal entries yet. Create your first entry!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {entries.map(entry => (
                  <JournalEntryCard key={entry.id} entry={entry} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
