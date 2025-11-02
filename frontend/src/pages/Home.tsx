import { useState, useEffect } from 'react';
import axios from 'axios';
import SweetCard from '../components/SweetCard';
import DealOfTheDay from '../components/DealOfTheDay';

interface Sweet {
  id: number;
  name: string;
  description: string | null;
  category: string;
  price: number;
  stock: number;
  color: string;
  isFeatured: boolean;
}

export default function Home() {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [featuredSweet, setFeaturedSweet] = useState<Sweet | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [colorFilter, setColorFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const colors = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink'];

  useEffect(() => {
    fetchSweets();
  }, [searchQuery, colorFilter, categoryFilter, minPrice, maxPrice]);

  const fetchSweets = async () => {
    try {
      setIsLoading(true);
      let url = '/api/sweets';
      const params = new URLSearchParams();

      if (searchQuery || colorFilter || categoryFilter || minPrice || maxPrice) {
        url = '/api/sweets/search';
        if (searchQuery) params.append('q', searchQuery);
        if (colorFilter) params.append('color', colorFilter);
        if (categoryFilter) params.append('category', categoryFilter);
        if (minPrice) params.append('minPrice', minPrice);
        if (maxPrice) params.append('maxPrice', maxPrice);
      }

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await axios.get<Sweet[]>(url);
      const fetchedSweets = response.data;

      // Find featured sweet
      const featured = fetchedSweets.find((s) => s.isFeatured);
      setFeaturedSweet(featured || null);

      // Filter out featured from regular list
      setSweets(fetchedSweets.filter((s) => !s.isFeatured));
    } catch (error) {
      console.error('Error fetching sweets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = () => {
    fetchSweets();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Welcome to Chroma Confections
      </h1>
      <p className="text-center text-gray-600 mb-8">
        Your colorful sweet shop experience
      </p>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Search sweets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={colorFilter}
            onChange={(e) => setColorFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Colors</option>
            {colors.map((color) => (
              <option key={color} value={color}>
                {color.charAt(0).toUpperCase() + color.slice(1)}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Category filter..."
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {(searchQuery || colorFilter || categoryFilter || minPrice || maxPrice) && (
            <button
              onClick={() => {
                setSearchQuery('');
                setColorFilter('');
                setCategoryFilter('');
                setMinPrice('');
                setMaxPrice('');
              }}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Deal of the Day */}
      {featuredSweet && (
        <DealOfTheDay sweet={featuredSweet} onPurchase={handlePurchase} />
      )}

      {/* Sweets Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="text-lg text-gray-600">Loading sweets...</div>
        </div>
      ) : sweets.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-lg text-gray-600">No sweets found</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sweets.map((sweet) => (
            <SweetCard key={sweet.id} sweet={sweet} onPurchase={handlePurchase} />
          ))}
        </div>
      )}
    </div>
  );
}
