import React from 'react';
import { useNavigate } from 'react-router-dom';

const MegaMenu = ({ isOpen, onClose }) => {
    const navigate = useNavigate();

    if (!isOpen) return null;

    return (
        <div className="absolute top-full left-0 w-full bg-black/40 min-h-[400px] z-[1000] border-t border-gray-100 hidden md:block" onClick={onClose}>
            <div className="bg-white py-10 shadow-lg" onClick={(e) => e.stopPropagation()}>
                <div className="container-custom grid grid-cols-[300px_1fr_200px] gap-16">
                    {/* Left Column: Image */}
                    <div>
                        <img
                            src="/images/family-beach.jpg"
                            alt="Family Travel"
                            className="w-full h-[200px] object-cover rounded shadow-md"
                        />
                    </div>

                    {/* Center Column: Text & CTA */}
                    <div className="pr-10">
                        <h3 className="text-2xl font-bold text-navy-900 mb-4 font-heading">Travel Insurance</h3>
                        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam gravida tincidunt mi, in bibendum sapien pellentesque vitae. Vestibulum quis purus neque. Nam condimentum in lorem id facilisis.
                        </p>
                        <button
                            onClick={() => {
                                onClose();
                                navigate('/quote-results');
                            }}
                            className="btn btn-primary"
                        >
                            Get A Quote
                        </button>
                    </div>

                    {/* Right Column: Links */}
                    <div>
                        <ul className="flex flex-col gap-4">
                            {['Plans', 'Upgrades', 'Traveller Type', 'Trip Type', 'Benefits'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="font-semibold text-navy-900 text-base hover:text-yellow-400 hover:underline">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MegaMenu;
