import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';

const POPULAR_DESTINATIONS = [
    "Bali [Indonesia]",
    "New Zealand",
    "USA [United States]",
    "United Kingdom",
    "World Wide",
    "All of Europe",
    "All of Asia"
];

const DestinationSelect = ({ selected, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef(null);

    const filteredDestinations = POPULAR_DESTINATIONS.filter(dest =>
        dest.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (dest) => {
        if (!selected.includes(dest)) {
            onChange([...selected, dest]);
        }
        setSearchTerm('');
    };

    const handleRemove = (destToRemove) => {
        onChange(selected.filter(d => d !== destToRemove));
    };

    return (
        <div className="relative mb-5" ref={dropdownRef}>
            <label className="block text-sm font-bold text-navy-900 mb-2">Where are you travelling?</label>

            {/* Trigger / Input Area */}
            <div
                className={`flex items-center border rounded bg-white px-4 py-3 cursor-text transition-colors ${isOpen ? 'border-gray-400' : 'border-gray-300 hover:border-gray-400'}`}
                onClick={() => setIsOpen(true)}
            >
                <input
                    type="text"
                    placeholder={selected.length > 0 ? "Add another destination" : "Type or choose your destinations"}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 border-none outline-none text-sm text-gray-800 placeholder-gray-400"
                />
                <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* Selected Chips Area */}
            {selected.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                    {selected.map(dest => (
                        <div key={dest} className="bg-navy-900 text-white text-xs px-3 py-1.5 rounded flex items-center gap-2">
                            <span>{dest.split('[')[0]}</span>
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); handleRemove(dest); }}
                                className="opacity-80 hover:opacity-100 flex items-center"
                            >
                                <X size={12} className="text-white" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-gray-200 shadow-xl rounded z-50 max-h-[250px] overflow-y-auto py-2">
                    {filteredDestinations.length > 0 ? (
                        <>
                            {searchTerm === '' && (
                                <div className="text-[11px] uppercase text-gray-400 tracking-wider px-4 py-2 font-bold">Popular Destinations</div>
                            )}
                            <ul>
                                {filteredDestinations.map((dest, index) => (
                                    <li
                                        key={index}
                                        className={`px-4 py-2.5 text-sm text-gray-800 cursor-pointer transition-colors hover:bg-gray-50 ${selected.includes(dest) ? 'text-gray-400 cursor-default' : ''}`}
                                        onClick={() => handleSelect(dest)}
                                    >
                                        {dest}
                                    </li>
                                ))}
                            </ul>
                        </>
                    ) : (
                        <div className="p-4 text-center text-gray-500 text-sm">
                            Destination not found
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DestinationSelect;
