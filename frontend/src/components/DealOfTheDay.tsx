import SweetCard from './SweetCard';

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

interface DealOfTheDayProps {
  sweet: Sweet | null;
  onPurchase?: () => void;
}

export default function DealOfTheDay({ sweet, onPurchase }: DealOfTheDayProps) {
  if (!sweet) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-bold text-white">Deal of the Day</h2>
        <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
          Featured
        </span>
      </div>
      <div className="max-w-md">
        <SweetCard sweet={sweet} onPurchase={onPurchase} />
      </div>
    </div>
  );
}

