import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DestinationType } from '../types';
import { addDestination } from '../services/api';
import { ToastContainer, toast } from 'react-toastify';
import { AlertCircle, Save, ChevronDown } from 'lucide-react';

interface FormData {
  name: string;
  country: string;
  type: string;
  imageUrl: string;
  reason: string;
  season: string;
}

interface FormErrors {
  name?: string;
  country?: string;
  type?: string;
  imageUrl?: string;
  reason?: string;
}

const AddDestination: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    country: '',
    type: DestinationType.City,
    imageUrl: '',
    reason: '',
    season: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Destination name is required";
    if (!formData.country.trim()) newErrors.country = "Country is required";
    if (!formData.imageUrl.startsWith('http')) newErrors.imageUrl = "Must be a valid URL starting with http/https";
    if (formData.reason.length < 10) newErrors.reason = "Please provide a detailed reason (at least 10 chars)";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
        toast.error("Please fix the errors in the form.");
        return;
    }

    setLoading(true);
    try {
      await addDestination({
        ...formData,
        type: formData.type as DestinationType,
      });
      toast.success("Destination added to your wishlist!");
      // Delay navigation slightly to show success message
      setTimeout(() => {
        navigate('/destinations');
      }, 1500);
    } catch (error: any) {
      toast.error(error.message || "Failed to save destination");
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user types
    if (errors[e.target.name as keyof FormErrors]) {
      setErrors({
        ...errors,
        [e.target.name]: undefined
      });
    }
  };

  // Base input class with explicit text and background colors for visibility
  const inputClass = (hasError: boolean) => 
    `w-full px-4 py-2 border rounded-lg text-slate-900 bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
      hasError ? 'border-red-500 bg-red-50' : 'border-slate-200'
    }`;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} />
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Add New Destination</h2>
            <p className="text-slate-500">Where do you want to go next?</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Destination Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass(!!errors.name)}
              placeholder="e.g. Paris, Tokyo, Bali"
            />
            {errors.name && <p className="mt-1 text-sm text-red-500 flex items-center"><AlertCircle size={12} className="mr-1"/> {errors.name}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Country */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                className={inputClass(!!errors.country)}
                placeholder="e.g. France"
              />
              {errors.country && <p className="mt-1 text-sm text-red-500 flex items-center"><AlertCircle size={12} className="mr-1"/> {errors.country}</p>}
            </div>

            {/* Type - Custom styled select to match input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
              <div className="relative">
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={`${inputClass(!!errors.type)} appearance-none cursor-pointer`}
                >
                  {Object.values(DestinationType).map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                  <ChevronDown size={20} />
                </div>
              </div>
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className={inputClass(!!errors.imageUrl)}
              placeholder="https://example.com/image.jpg"
            />
            {errors.imageUrl && <p className="mt-1 text-sm text-red-500 flex items-center"><AlertCircle size={12} className="mr-1"/> {errors.imageUrl}</p>}
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Why do you want to go?</label>
            <textarea
              name="reason"
              rows={3}
              value={formData.reason}
              onChange={handleChange}
              className={inputClass(!!errors.reason)}
              placeholder="Tell us what makes this place special..."
            />
            {errors.reason && <p className="mt-1 text-sm text-red-500 flex items-center"><AlertCircle size={12} className="mr-1"/> {errors.reason}</p>}
          </div>

          {/* Season (Optional) */}
          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">Best Season (Optional)</label>
             <input
              type="text"
              name="season"
              value={formData.season}
              onChange={handleChange}
              className={inputClass(false)}
              placeholder="e.g. Spring, Late Autumn"
             />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-bold text-white shadow-lg transition-all flex justify-center items-center gap-2
              ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 hover:shadow-emerald-500/30'}
            `}
          >
            {loading ? 'Saving...' : <><Save size={20} /> Add to Wishlist</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDestination;