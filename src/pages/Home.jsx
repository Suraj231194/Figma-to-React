import React from 'react';
import { useNavigate } from 'react-router-dom';
import QuoteWidget from '../components/quote/QuoteWidget';

const Home = () => {
    return (
        <div className="min-h-screen">
            <section className="relative min-h-[800px] bg-[#eef2f6] pt-[60px] flex flex-col bg-cover bg-center" style={{ backgroundImage: "url('/images/world-travel.jpg')" }}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="container-custom relative z-10 flex flex-col items-center">
                    <div className="text-center mb-10 max-w-3xl">
                        <span className="block text-sm tracking-[1px] uppercase text-gray-800 mb-3 font-bold font-sans">BREAKING THE LIMITS OF TRADITIONAL TRAVEL INSURANCE</span>
                        <h1 className="text-[42px] font-heading font-bold text-navy-900 m-0 leading-tight">Find the Right Plan for You</h1>
                    </div>

                    <div className="w-full max-w-[500px]">
                        <QuoteWidget />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
