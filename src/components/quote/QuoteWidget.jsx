import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DestinationSelect from './DestinationSelect';
import { Plus, X } from 'lucide-react';

const QuoteWidget = () => {
    const navigate = useNavigate();
    const [tripType, setTripType] = useState('single');
    const [destinations, setDestinations] = useState([]);
    const [dates, setDates] = useState({ depart: '', return: '' });
    const [currentAgeInput, setCurrentAgeInput] = useState('');
    const [travellerAges, setTravellerAges] = useState([]);

    const handleAddAge = () => {
        if (currentAgeInput && !isNaN(currentAgeInput)) {
            setTravellerAges([...travellerAges, currentAgeInput]);
            setCurrentAgeInput('');
        }
    };

    const removeAge = (indexToRemove) => {
        setTravellerAges(travellerAges.filter((_, index) => index !== indexToRemove));
    };

    const handleQuote = () => {
        navigate('/quote-results');
    };

    return (
        <div className="bg-white rounded-lg overflow-hidden shadow-2xl font-sans">
            {/* Tabs */}
            <div className="flex">
                <button
                    className={`flex-1 py-4 font-semibold text-sm transition-colors ${tripType === 'single' ? 'bg-white text-navy-900 border-b-2 border-yellow-400' : 'bg-gray-100 text-gray-500'}`}
                    onClick={() => setTripType('single')}
                >
                    Single Trip
                </button>
                <button
                    className={`flex-1 py-4 font-semibold text-sm transition-colors ${tripType === 'multi' ? 'bg-yellow-400 text-navy-900 theme-active' : 'bg-gray-100 text-gray-500'}`}
                    onClick={() => setTripType('multi')}
                >
                    Multi Trip
                </button>
            </div>

            {/* Form Content */}
            <div className="p-6">
                <DestinationSelect
                    selected={destinations}
                    onChange={setDestinations}
                />

                {/* Date Inputs */}
                <div className="mb-5">
                    <label className="block text-sm font-bold text-navy-900 mb-2">When do you leave?</label>
                    <input
                        type="date"
                        value={dates.depart}
                        onChange={(e) => setDates({ ...dates, depart: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded text-sm focus:border-gray-400 outline-none text-gray-600"
                    />
                </div>

                <div className="mb-5">
                    <label className="block text-sm font-bold text-navy-900 mb-2">When do you return?</label>
                    <input
                        type="date"
                        value={dates.return}
                        onChange={(e) => setDates({ ...dates, return: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded text-sm focus:border-gray-400 outline-none text-gray-600"
                    />
                </div>

                {/* Age Input */}
                <div className="mb-5">
                    <label className="block text-sm font-bold text-navy-900 mb-2">Current age of all Travellers?</label>

                    {/* Added Ages List */}
                    {travellerAges.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-2">
                            {travellerAges.map((age, idx) => (
                                <div key={idx} className="bg-gray-100 text-navy-900 text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                                    {age}
                                    <button onClick={() => removeAge(idx)} className="text-gray-400 hover:text-red-500"><X size={12} /></button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="flex gap-3 mb-3">
                        <input
                            type="number"
                            className="w-[60px] p-2.5 text-center border border-gray-300 rounded focus:border-gray-400 outline-none"
                            placeholder="Age"
                            value={currentAgeInput}
                            onChange={(e) => setCurrentAgeInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddAge()}
                        />
                        <button
                            className="w-11 h-11 bg-yellow-400 text-navy-900 flex items-center justify-center rounded hover:bg-yellow-500 transition-colors"
                            onClick={handleAddAge}
                        >
                            <Plus size={20} />
                        </button>
                    </div>

                    <div className="mt-3">
                        <input type="text" placeholder="Promo Code" className="w-full p-3 border border-gray-300 rounded text-sm focus:border-gray-400 outline-none" />
                    </div>
                </div>

                {/* Action */}
                <button onClick={handleQuote} className="btn btn-primary w-full py-4 text-base">GET A QUOTE</button>
            </div>
        </div>
    );
};

export default QuoteWidget;
