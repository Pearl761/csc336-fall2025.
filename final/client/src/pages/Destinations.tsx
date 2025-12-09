import React, { useEffect, useState } from 'react';
import { getDestinations, deleteDestination } from '../services/api';
import { Destination } from '../types';
import DestinationCard from '../components/DestinationCard';
import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const Destinations: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getDestinations();
        setDestinations(data);
      } catch (error) {
        console.error("Failed to load destinations", error);
        toast.error("Failed to load your destinations");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await deleteDestination(id);
      setDestinations(prev => prev.filter(d => d.id !== id));
      toast.success("Destination removed successfully");
    } catch (error) {
      console.error("Failed to delete", error);
      toast.error("Failed to remove destination");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-slate-400">
        <Loader2 size={40} className="animate-spin mb-4 text-emerald-500" />
        <p>Loading your adventure list...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} />
      
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Your Wishlist</h2>
          <p className="text-slate-500 mt-1">Places to go before you kick the bucket.</p>
        </div>
        <div className="text-sm text-slate-400 font-medium">
          {destinations.length} {destinations.length === 1 ? 'Place' : 'Places'} Found
        </div>
      </div>

      {destinations.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
          <h3 className="text-xl font-semibold text-slate-700 mb-2">No destinations yet</h3>
          <p className="text-slate-500 mb-6">Start adding places to your dream list.</p>
          <Link to="/add" className="text-emerald-600 font-medium hover:underline">
            + Add your first destination
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <DestinationCard 
              key={dest.id} 
              destination={dest} 
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Destinations;