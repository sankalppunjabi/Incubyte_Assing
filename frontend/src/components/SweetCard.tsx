import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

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

interface SweetCardProps {
  sweet: Sweet;
  onPurchase?: () => void;
}

export default function SweetCard({ sweet, onPurchase }: SweetCardProps) {
  const { user } = useAuth();
  const isLowStock = sweet.stock <= 10;
  const isOutOfStock = sweet.stock === 0;

  const handlePurchase = async () => {
    if (!user || isOutOfStock) return;

    try {
      await axios.post(`/api/sweets/${sweet.id}/purchase`);
      if (onPurchase) {
        onPurchase();
      }
    } catch (error: any) {
      alert(error.response?.data?.error || 'Purchase failed');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div
        className="h-32 w-full"
        style={{ backgroundColor: sweet.color }}
      ></div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {sweet.name}
        </h3>
        <p className="text-xs text-gray-500 mb-1">Category: {sweet.category}</p>
        {sweet.description && (
          <p className="text-sm text-gray-600 mb-2">{sweet.description}</p>
        )}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xl font-bold text-indigo-600">
            ${sweet.price.toFixed(2)}
          </span>
          <span className="text-sm text-gray-500">
            Stock: {sweet.stock}
          </span>
        </div>
        {isLowStock && !isOutOfStock && (
          <div className="mb-2 text-orange-600 text-sm font-medium">
            Only {sweet.stock} left!
          </div>
        )}
        {isOutOfStock && (
          <div className="mb-2 text-red-600 text-sm font-medium">
            Out of stock
          </div>
        )}
        <button
          onClick={handlePurchase}
          disabled={!user || isOutOfStock}
          className={`w-full py-2 px-4 rounded font-medium transition-colors ${
            !user || isOutOfStock
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {!user
            ? 'Login to Purchase'
            : isOutOfStock
            ? 'Out of Stock'
            : 'Purchase'}
        </button>
      </div>
    </div>
  );
}

