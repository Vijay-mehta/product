'use client';

import { SortOption, SortOrder } from '../types/product';

interface SortBarProps {
  sortBy: SortOption;
  sortOrder: SortOrder;
  onSortByChange: (sortBy: SortOption) => void;
  onSortOrderChange: (sortOrder: SortOrder) => void;
}

export default function SortBar({ sortBy, sortOrder, onSortByChange, onSortOrderChange }: SortBarProps) {
  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'title', label: 'Title' },
    { value: 'price', label: 'Price' },
    { value: 'rating', label: 'Rating' },
    { value: 'category', label: 'Category' },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-white rounded-lg shadow-md">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">Sort by:</span>
        <select
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value as SortOption)}
          className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onSortOrderChange('asc')}
          className={`px-3 py-2 rounded-md text-sm font-medium ${
            sortOrder === 'asc'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Ascending
        </button>
        <button
          onClick={() => onSortOrderChange('desc')}
          className={`px-3 py-2 rounded-md text-sm font-medium ${
            sortOrder === 'desc'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Descending
        </button>
      </div>
    </div>
  );
}