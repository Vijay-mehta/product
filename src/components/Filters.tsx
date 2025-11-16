'use client';

import { FilterState } from '../types/product';

interface FiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  categories: string[];
}

export default function Filters({ filters, onChange, categories }: FiltersProps) {
  const handleFilterChange = (key: keyof FilterState, value: any) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  const handlePriceChange = (key: 'minPrice' | 'maxPrice', value: string) => {
    const numValue = value ? Number(value) : null;
    
    if (numValue !== null && numValue < 0) {
      return; 
    }
    
    if (key === 'minPrice' && filters.maxPrice !== null && numValue !== null && numValue > filters.maxPrice) {
      onChange({
        ...filters,
        minPrice: numValue,
        maxPrice: numValue,
      });
      return;
    }
    
    if (key === 'maxPrice' && filters.minPrice !== null && numValue !== null && numValue < filters.minPrice) {
      onChange({
        ...filters,
        minPrice: numValue,
        maxPrice: numValue,
      });
      return;
    }

    handleFilterChange(key, numValue);
  };

  const clearFilters = () => {
    onChange({
      category: '',
      minPrice: null,
      maxPrice: null,
      minRating: null,
    });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Clear All
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Price Range
        </label>
        <div className="flex space-x-2">
          <input
            type="number"
            placeholder="Min"
            min="0"
            step="0.01"
            value={filters.minPrice || ''}
            onChange={(e) => handlePriceChange('minPrice', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
          <input
            type="number"
            placeholder="Max"
            min="0"
            step="0.01"
            value={filters.maxPrice || ''}
            onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Minimum Rating
        </label>
        <select
          value={filters.minRating || ''}
          onChange={(e) => handleFilterChange('minRating', e.target.value ? Number(e.target.value) : null)}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Any Rating</option>
          {[4, 3, 2, 1].map(rating => (
            <option key={rating} value={rating}>
              {rating}+ Stars
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}