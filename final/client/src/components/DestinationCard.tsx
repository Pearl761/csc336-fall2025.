import React from 'react';
import { Destination } from '../types';
import { MapPin, Calendar, Trash2 } from 'lucide-react';

interface Props {
  destination: Destination;
  onDelete: (id: number) => void;
}

const DestinationCard: React.FC<Props> = ({ destination, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-slate-100 flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden bg-slate-200">
        <img 
          src={destination.imageUrl} 
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://picsum.photos/800/600';
          }}
        />
        {/* Type Badge - Moved to Left */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 shadow-sm">
          {destination.type}
        </div>

        {/* Delete Button - Top Right */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            if (window.confirm(`Are you sure you want to remove ${destination.name} from your wishlist?`)) {
              onDelete(destination.id);
            }
          }}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all shadow-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
          title="Remove destination"
        >
          <Trash2 size={16} />
        </button>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-800">{destination.name}</h3>
        </div>
        
        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin size={16} className="mr-1 text-emerald-500" />
          {destination.country}
        </div>

        <p className="text-slate-600 text-sm mb-6 flex-1 italic leading-relaxed">
          "{destination.reason}"
        </p>

        {destination.season && (
          <div className="pt-4 border-t border-slate-100 mt-auto flex items-center text-xs text-slate-400 uppercase tracking-wider font-medium">
            <Calendar size={14} className="mr-2" />
            Best in {destination.season}
          </div>
        )}
      </div>
    </div>
  );
};

export default DestinationCard;