import { useState, useEffect } from 'react';
import axios from 'axios';
import SweetCard from '../components/SweetCard';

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

export default function Admin() {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    color: ''
  });
  const [restockData, setRestockData] = useState<{ id: number; quantity: string } | null>(null);

  const colors = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink'];

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get<Sweet[]>('/api/sweets');
      setSweets(response.data);
    } catch (error) {
      console.error('Error fetching sweets:', error);
      alert('Failed to fetch sweets');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/sweets', {
        name: formData.name,
        description: formData.description || null,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock) || 0,
        color: formData.color
      });
      setShowCreateForm(false);
      setFormData({ name: '', description: '', category: '', price: '', stock: '', color: '' });
      fetchSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to create sweet');
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSweet) return;

    try {
      await axios.put(`/api/sweets/${editingSweet.id}`, {
        name: formData.name,
        description: formData.description || null,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        color: formData.color
      });
      setEditingSweet(null);
      setFormData({ name: '', description: '', category: '', price: '', stock: '', color: '' });
      fetchSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to update sweet');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this sweet?')) return;

    try {
      await axios.delete(`/api/sweets/${id}`);
      fetchSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to delete sweet');
    }
  };

  const handleRestock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!restockData) return;

    try {
      await axios.post(`/api/sweets/${restockData.id}/restock`, {
        quantity: parseInt(restockData.quantity)
      });
      setRestockData(null);
      fetchSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to restock sweet');
    }
  };

  const handleFeature = async (id: number) => {
    try {
      await axios.post(`/api/sweets/${id}/feature`);
      fetchSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to feature sweet');
    }
  };

  const startEdit = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      description: sweet.description || '',
      category: sweet.category,
      price: sweet.price.toString(),
      stock: sweet.stock.toString(),
      color: sweet.color
    });
  };

  const startCreate = () => {
    setShowCreateForm(true);
    setFormData({ name: '', description: '', category: '', price: '', stock: '', color: '' });
  };

  const cancelForm = () => {
    setShowCreateForm(false);
    setEditingSweet(null);
    setFormData({ name: '', description: '', category: '', price: '', stock: '', color: '' });
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <button
          onClick={startCreate}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
        >
          Create New Sweet
        </button>
      </div>

      {/* Create/Edit Form */}
      {(showCreateForm || editingSweet) && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">
            {editingSweet ? 'Edit Sweet' : 'Create New Sweet'}
          </h2>
          <form onSubmit={editingSweet ? handleUpdate : handleCreate}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  required
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="e.g., Gummies, Chocolate, Lollipops"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Color
                </label>
                <select
                  required
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({ ...formData, color: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select a color</option>
                  {colors.map((color) => (
                    <option key={color} value={color}>
                      {color.charAt(0).toUpperCase() + color.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Stock
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({ ...formData, stock: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  rows={3}
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
              >
                {editingSweet ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={cancelForm}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Restock Form */}
      {restockData && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Restock Sweet</h2>
          <form onSubmit={handleRestock}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity to Add
              </label>
              <input
                type="number"
                min="1"
                required
                value={restockData.quantity}
                onChange={(e) =>
                  setRestockData({ ...restockData, quantity: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md mb-4"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                Restock
              </button>
              <button
                type="button"
                onClick={() => setRestockData(null)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Sweets Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sweet
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Color
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Featured
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sweets.map((sweet) => (
              <tr key={sweet.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {sweet.name}
                    </div>
                    {sweet.description && (
                      <div className="text-sm text-gray-500">
                        {sweet.description}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {sweet.category}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ${sweet.price.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {sweet.stock}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div
                    className="w-8 h-8 rounded"
                    style={{ backgroundColor: sweet.color }}
                    title={sweet.color}
                  ></div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {sweet.isFeatured ? (
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Featured
                    </span>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => startEdit(sweet)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() =>
                        setRestockData({ id: sweet.id, quantity: '10' })
                      }
                      className="text-green-600 hover:text-green-900"
                    >
                      Restock
                    </button>
                    <button
                      onClick={() => handleFeature(sweet.id)}
                      className="text-yellow-600 hover:text-yellow-900"
                      disabled={sweet.isFeatured}
                    >
                      {sweet.isFeatured ? 'Featured' : 'Feature'}
                    </button>
                    <button
                      onClick={() => handleDelete(sweet.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

