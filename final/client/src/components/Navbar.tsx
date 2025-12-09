import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Map, PlusCircle, Home } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) => `
    flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200
    ${isActive(path) 
      ? 'bg-emerald-100 text-emerald-700 font-semibold' 
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}
  `;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-slate-800">
            <span className="bg-emerald-500 text-white p-1.5 rounded-lg">
              <Map size={20} />
            </span>
            TravelWishlist
          </Link>

          <div className="flex space-x-2">
            <Link to="/" className={linkClass('/')}>
              <Home size={18} />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link to="/destinations" className={linkClass('/destinations')}>
              <Map size={18} />
              <span className="hidden sm:inline">Destinations</span>
            </Link>
            <Link to="/add" className={linkClass('/add')}>
              <PlusCircle size={18} />
              <span className="hidden sm:inline">Add New</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;