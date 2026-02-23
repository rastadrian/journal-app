import { useState, useEffect } from 'react';
import type { JournalEntry } from './types';
import { journalApi } from './api';
import JournalEntryForm from './components/JournalEntryForm';
import JournalEntryCard from './components/JournalEntryCard';

function App() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      setIsMenuOpen(false); // Close menu after submission
    } catch (err) {
      setError('Failed to create journal entry');
      console.error('Error creating entry:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-800 shadow-md py-4 px-4 sticky top-0 z-40">
        <div className="w-full max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Journal App
          </h1>
          <button
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 lg:hidden"
            onClick={() => setIsMenuOpen(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            
          </button>
        </div>
      </nav>

      <div className="w-full max-w-6xl mx-auto py-8">

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile overlay menu */}
          {isMenuOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
          )}

          {/* Left Column - Slide-in Menu (Mobile Overlay, Desktop Sidebar) */}
          <div
            className={`
              fixed lg:static z-50 h-full bg-white dark:bg-gray-800 shadow-lg transition-transform duration-300 ease-in-out
              ${isMenuOpen ? 'translate-x-0 w-80' : '-translate-x-full w-80 lg:translate-x-0 lg:w-80'}
              lg:flex lg:flex-col
              lg:shadow-none lg:static lg:h-auto
            `}
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                New Journal Entry
              </h2>
              <JournalEntryForm onSubmit={handleCreateEntry} />
            </div>

            {/* Close button for mobile */}
            <button
              className="lg:hidden absolute top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Right Column - Entries Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center mr-4">
                <p className="text-gray-600 dark:text-gray-400">Loading entries...</p>
              </div>
            ) : error ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center mr-4">
                <p className="text-red-600 dark:text-red-400">{error}</p>
              </div>
            ) : entries.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center">
                <p className="text-gray-600 dark:text-gray-400">No journal entries yet. Create your first entry!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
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
