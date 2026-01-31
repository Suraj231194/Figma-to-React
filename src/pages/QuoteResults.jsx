import React, { useState } from 'react';
import { Check, Plane, ChevronDown, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuoteResults = () => {
    const navigate = useNavigate();
    const [selectedPlanMobile, setSelectedPlanMobile] = useState('plus'); // 'basic' | 'plus'

    return (
        <div className="bg-white min-h-screen pb-20">
            {/* HEADER EXTENSION FOR MOBILE (Back Button) */}
            <div className="md:hidden bg-navy-900 text-white p-4 flex items-center gap-2">
                <button onClick={() => navigate('/')} className="flex items-center gap-1 text-sm font-medium">
                    <ArrowLeft size={16} /> Back
                </button>
            </div>

            {/* 1. Stepper Bar */}
            <div className="py-6 border-b border-gray-100">
                <div className="container-custom flex items-center justify-center max-w-[800px]">
                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="w-6 h-6 rounded-full border border-navy-900 bg-navy-900 text-white flex items-center justify-center">
                            <Check size={14} />
                        </div>
                        <span className="text-[11px] uppercase font-medium text-gray-600 hidden md:inline">Get Quote</span>
                        <span className="text-[9px] uppercase font-medium text-gray-600 md:hidden">Quote</span>
                    </div>

                    <div className="flex-1 h-[2px] bg-navy-900 mx-2 -mt-5"></div>

                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="w-6 h-6 rounded-full border-2 border-blue-400 text-blue-400 bg-white flex items-center justify-center">
                            <Plane size={14} />
                        </div>
                        <span className="text-[11px] uppercase font-medium text-gray-600 hidden md:inline">Plan Option</span>
                        <span className="text-[9px] uppercase font-medium text-gray-600 md:hidden">Plan</span>
                    </div>

                    <div className="flex-1 h-[2px] bg-gray-200 mx-2 -mt-5"></div>

                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="w-6 h-6 rounded-full border-2 border-gray-300 bg-white"></div>
                        <span className="text-[11px] uppercase font-medium text-gray-600 hidden md:inline">Travellers</span>
                        <span className="text-[9px] uppercase font-medium text-gray-600 md:hidden">Travellers</span>
                    </div>

                    <div className="flex-1 h-[2px] bg-gray-200 mx-2 -mt-5"></div>

                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="w-6 h-6 rounded-full border-2 border-gray-300 bg-white"></div>
                        <span className="text-[11px] uppercase font-medium text-gray-600 hidden md:inline">Payment</span>
                        <span className="text-[9px] uppercase font-medium text-gray-600 md:hidden">Payment</span>
                    </div>
                </div>
            </div>

            {/* ================= MOBILE VIEW ================= */}
            <div className="md:hidden px-4 py-6 space-y-6">
                {/* Trip Details Card */}
                <div className="bg-white rounded p-0">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-navy-900 font-bold text-lg">Trip Details</h2>
                        <button className="text-xs border border-gray-300 rounded px-2 py-1 text-gray-500">Edit</button>
                    </div>
                    <div className="space-y-3 text-sm text-gray-800">
                        <div>
                            <div className="font-bold">Destination(s):</div>
                            <div className="text-gray-600">Australia</div>
                        </div>
                        <div>
                            <div className="font-bold">Dates:</div>
                            <div className="text-gray-600">04/11/2025 - 13/11/2025</div>
                        </div>
                        <div>
                            <div className="font-bold">Traveller Ages:</div>
                            <div className="text-gray-600">23</div>
                        </div>
                    </div>
                </div>

                {/* Plan Selector List */}
                <div className="border border-gray-200 rounded overflow-hidden">
                    <div
                        className={`flex items-center justify-between p-4 cursor-pointer ${selectedPlanMobile === 'basic' ? 'bg-gray-50' : 'bg-white'}`}
                        onClick={() => setSelectedPlanMobile('basic')}
                    >
                        <span className="font-bold text-navy-900 uppercase">VOYAGER</span>
                        <span className="font-bold text-navy-900">$15.98</span>
                    </div>
                    <div className="h-[1px] bg-gray-100"></div>
                    <div
                        className={`flex items-center justify-between p-4 cursor-pointer ${selectedPlanMobile === 'plus' ? 'bg-gray-50' : 'bg-white'}`}
                        onClick={() => setSelectedPlanMobile('plus')}
                    >
                        <span className="font-bold text-gray-500 uppercase">VOYAGER PLUS</span>
                        <span className="font-bold text-yellow-400">$41.34</span>
                    </div>
                </div>

                {/* Selected Plan Detail Card */}
                <div className="border border-gray-200 rounded p-6 text-center shadow-sm">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold font-heading
             ${selectedPlanMobile === 'plus' ? 'bg-yellow-400' : 'bg-navy-900'}`
                    }>D</div>

                    <h3 className="text-xl font-bold text-navy-900 uppercase mb-2">
                        {selectedPlanMobile === 'plus' ? 'VOYAGER PLUS' : 'VOYAGER'}
                    </h3>

                    <div className="text-gray-400 text-sm mb-1">
                        From {selectedPlanMobile === 'plus' ? '$44.94' : '$17.37'}
                    </div>

                    <div className={`text-3xl font-bold mb-1 ${selectedPlanMobile === 'plus' ? 'text-yellow-400' : 'text-navy-900'}`}>
                        {selectedPlanMobile === 'plus' ? '$41.34' : '$15.98'}
                    </div>

                    <div className="text-xs text-gray-400 uppercase mb-6">Total Cost</div>

                    <div className="text-[10px] text-gray-400 mb-6">Policy benefits listed below, per traveller limits apply</div>

                    {/* Benefits List (Mobile) */}
                    <div className="border-t border-gray-100">
                        <BenefitRowMobile label="Cancellation or trip interruption" value={selectedPlanMobile === 'plus' ? '$4,000' : '$1,000'} />
                        <BenefitRowMobile label="Luggage and personal effects" value={selectedPlanMobile === 'plus' ? '$1,000' : '$500'} />
                        <BenefitRowMobile label="Travel Delay" value={selectedPlanMobile === 'plus' ? '$1,000' : 'Not available'} />
                        <BenefitRowMobile label="Personal Liability" value={selectedPlanMobile === 'plus' ? '$2,500,000' : 'Not available'} />
                    </div>

                    {/* Mobile Optional Cover */}
                    <div className="mt-6 text-left">
                        <div className="font-bold text-navy-900 mb-3">Optional Cover</div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 w-1/2">Rental Vehicle Excess</span>
                            {selectedPlanMobile === 'plus' ? (
                                <select className="border border-gray-300 rounded px-2 py-1 text-xs outline-none">
                                    <option>Not Selected</option>
                                </select>
                            ) : (
                                <span className="text-gray-400 italic text-xs">Not available</span>
                            )}
                        </div>
                    </div>

                    {/* Mobile CTA */}
                    <div className="mt-8">
                        <button
                            onClick={() => navigate('/payment')}
                            className={`w-full py-3 text-white font-bold rounded uppercase 
               ${selectedPlanMobile === 'plus' ? 'bg-yellow-400' : 'bg-navy-900'}`}>
                            CHOOSE PLAN
                        </button>
                        <div className="mt-3">
                            <a href="#" className="text-xs text-navy-900 underline block mb-2">View Policy Information</a>
                            <a href="#" className="text-xs text-blue-500 underline block">Show all benefits</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= DESKTOP VIEW ================= */}
            {/* 2. Summary details (Desktop Only) */}
            <div className="hidden md:block py-6 border-b border-gray-50">
                <div className="container-custom flex items-center justify-center gap-16">
                    <div className="text-sm text-gray-800">
                        <strong>Destination(s):</strong> Australia
                    </div>
                    <div className="text-sm text-gray-800">
                        <strong>Dates:</strong> 04/11/2025 - 13/11/2025
                    </div>
                    <div className="text-sm text-gray-800">
                        <strong>Traveller Ages:</strong> 23
                    </div>
                    <button className="border border-gray-300 px-3 py-1 text-xs rounded hover:border-gray-400">Edit</button>
                </div>
            </div>

            {/* 3. Comparison Table (Desktop Only) */}
            <div className="hidden md:block max-w-[1320px] mx-auto px-5 mt-10">
                <div className="grid grid-cols-[350px_1fr_1fr] border border-gray-200">

                    <div className="col-start-2 bg-gray-100 p-10 text-center border-l border-white">
                        <div className="w-12 h-12 bg-navy-900 text-white rounded-full mx-auto mb-4 flex items-center justify-center font-bold text-xl">D</div>
                        <h3 className="text-xl font-bold uppercase text-navy-900 mb-3 font-heading">VOYAGER</h3>
                        <div className="mb-4">
                            <span className="block text-[13px] text-gray-400">From $17.37</span>
                            <div className="text-[32px] font-bold text-navy-900">$15<small className="text-xl">.98</small></div>
                            <span className="block text-[11px] text-gray-400 uppercase mt-1">Total Cost</span>
                        </div>
                        <p className="text-[11px] text-gray-400 mt-4 max-w-[200px] mx-auto">Policy benefits listed below, per traveller limits apply</p>
                    </div>

                    <div className="col-start-3 bg-white p-10 text-center border-l border-gray-200 relative z-10 shadow-sm">
                        <div className="w-12 h-12 bg-yellow-400 text-white rounded-full mx-auto mb-4 flex items-center justify-center font-bold text-xl">D</div>
                        <h3 className="text-xl font-bold uppercase text-navy-900 mb-3 font-heading">VOYAGER PLUS</h3>
                        <div className="mb-4">
                            <span className="block text-[13px] text-gray-400">From $44.94</span>
                            <div className="text-[32px] font-bold text-yellow-400">$41<small className="text-xl">.34</small></div>
                            <span className="block text-[11px] text-gray-400 uppercase mt-1">Total Cost</span>
                        </div>
                        <p className="text-[11px] text-gray-400 mt-4 max-w-[200px] mx-auto">Policy benefits listed below, per traveller limits apply</p>
                    </div>

                    {/* Benefits Rows (Desktop) */}
                    <div className="contents">
                        <div className="p-6 border-t border-gray-100 flex items-center gap-2 text-sm font-medium text-gray-800">
                            Cancellation or trip interruption <span className="w-4 h-4 rounded-full border border-gray-300 text-gray-400 text-[10px] flex items-center justify-center cursor-help">i</span>
                        </div>
                        <div className="p-6 border-t border-gray-100 border-l border-white bg-gray-100 text-center text-sm font-bold text-navy-900">$1,000</div>
                        <div className="p-6 border-t border-gray-200 border-l border-gray-200 bg-white text-center text-sm font-bold text-navy-900 flex items-center justify-center gap-2">
                            $4,000 <ChevronDown size={14} className="text-gray-400" />
                        </div>
                    </div>

                    <div className="contents">
                        <div className="p-6 border-t border-gray-100 flex items-center gap-2 text-sm font-medium text-gray-800">
                            Luggage and personal effects <span className="w-4 h-4 rounded-full border border-gray-300 text-gray-400 text-[10px] flex items-center justify-center cursor-help">i</span>
                        </div>
                        <div className="p-6 border-t border-gray-100 border-l border-white bg-gray-100 text-center text-sm font-bold text-navy-900">$500</div>
                        <div className="p-6 border-t border-gray-200 border-l border-gray-200 bg-white text-center text-sm font-bold text-navy-900 flex items-center justify-center gap-2">
                            $1,000 <ChevronDown size={14} className="text-gray-400" />
                        </div>
                    </div>

                    <div className="contents">
                        <div className="p-6 border-t border-gray-100 flex items-center gap-2 text-sm font-medium text-gray-800">
                            Travel Delay
                        </div>
                        <div className="p-6 border-t border-gray-100 border-l border-white bg-gray-100 text-center text-sm text-gray-400 italic">not available</div>
                        <div className="p-6 border-t border-gray-200 border-l border-gray-200 bg-white text-center text-sm font-bold text-navy-900">$1,000</div>
                    </div>

                    <div className="contents">
                        <div className="p-6 border-t border-gray-100 flex items-center gap-2 text-sm font-medium text-gray-800">
                            Personal Liability
                        </div>
                        <div className="p-6 border-t border-gray-100 border-l border-white bg-gray-100 text-center text-sm text-gray-400 italic">not available</div>
                        <div className="p-6 border-t border-gray-200 border-l border-gray-200 bg-white text-center text-sm font-bold text-navy-900">$2,500,000</div>
                    </div>

                    {/* Optional Cover Section (Desktop) */}
                    <div className="col-span-3 p-6 font-bold text-navy-900 bg-white mt-5 border-t border-gray-100">Optional Cover</div>

                    <div className="contents">
                        <div className="p-6 border-t border-gray-100 flex items-center gap-2 text-sm font-medium text-gray-800">
                            Rental Vehicle Excess
                        </div>
                        <div className="p-6 border-t border-gray-100 border-l border-white bg-gray-100 text-center text-sm text-gray-400 italic">not available</div>
                        <div className="p-6 border-t border-gray-200 border-l border-gray-200 bg-white text-center text-sm">
                            <select className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-600 outline-none">
                                <option>Not Selected</option>
                            </select>
                        </div>
                    </div>

                    {/* Footer Actions (Desktop) */}
                    <div className="contents">
                        <div className="p-10 text-center">
                            <a href="#" className="text-blue-500 font-medium text-sm hover:underline">Show All Benefits</a>
                        </div>
                        <div className="p-10 bg-gray-100 border-l border-white text-center">
                            <button onClick={() => navigate('/payment')} className="btn bg-navy-900 text-white hover:bg-navy-800 w-full mb-3">CHOOSE PLAN</button>
                            <a href="#" className="text-xs text-gray-500 underline">View Policy Information</a>
                        </div>
                        <div className="p-10 bg-white border-l border-gray-200 text-center font-bold">
                            <button onClick={() => navigate('/payment')} className="btn bg-yellow-400 text-white hover:bg-yellow-500 w-full mb-3">CHOOSE PLAN</button>
                            <a href="#" className="text-xs text-gray-500 underline font-normal">View Policy Information</a>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

// Helper for mobile logic
const BenefitRowMobile = ({ label, value }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
        <span className="text-xs text-gray-600 text-left w-1/2">{label}</span>
        <span className="text-sm font-bold text-navy-900 text-right">{value}</span>
    </div>
);

export default QuoteResults;
