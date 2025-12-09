import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Heart, Compass } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-emerald-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-40"></div>
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Collect Moments, <br />
            Not Things.
          </h1>
          <p className="text-lg md:text-xl text-emerald-100 max-w-2xl mb-10">
            Build your ultimate travel wishlist. Track the places you dream of visiting and keep your inspiration alive.
          </p>
          <Link 
            to="/destinations" 
            className="group bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2 shadow-lg hover:shadow-emerald-500/30"
          >
            Explore List
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Globe size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Global Tracker</h3>
            <p className="text-slate-500">
              Keep track of destinations across every continent and country.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Compass size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Plan Your Adventure</h3>
            <p className="text-slate-500">
              Organize trips by type, from relaxing beaches to bustling cities.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Heart size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Curate Memories</h3>
            <p className="text-slate-500">
              Save the reasons why each place is special to you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;