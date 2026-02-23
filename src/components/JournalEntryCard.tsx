import React from 'react';
import type { JournalEntry } from '../types';

interface JournalEntryCardProps {
  entry: JournalEntry;
}

const JournalEntryCard: React.FC<JournalEntryCardProps> = ({ entry }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-4 mr-4">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{entry.type}</h3>
      </div>
      <p className="mt-2 text-gray-700 dark:text-gray-300">{entry.content}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {entry.context.labels.map((label, index) => (
          <span
            key={index}
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100"
          >
            {label}
          </span>
        ))}
        {entry.context.people.map((person, index) => (
          <span
            key={index}
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
          >
            {person}
          </span>
        ))}
      </div>
    </div>
  );
};

export default JournalEntryCard;