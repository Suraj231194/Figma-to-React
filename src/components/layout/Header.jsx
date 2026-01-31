import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MegaMenu from './MegaMenu';

const Header = () => {
    const [activeMenu, setActiveMenu] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    const toggleMenu = (menuName) => {
        setActiveMenu(activeMenu === menuName ? null : menuName);
    };

    const handleMobileLinkClick = (path) => {
        if (path) navigate(path);
        setMobileMenuOpen(false);
        setActiveMenu(null);
    };

    return (
        <header className="bg-navy-900 text-white h-[80px] relative z-50">
            <div className="container-custom h-full flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2 font-heading font-bold text-xl cursor-pointer" onClick={() => navigate('/')}>
                    <span className="bg-white text-navy-900 w-6 h-6 rounded-full flex items-center justify-center text-xs">V</span>
                    <span>logoipsum</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:block">
                    <ul className="flex items-center gap-8">
                        <li className="relative">
                            <button
                                className={`flex items-center gap-1 text-sm font-medium transition-colors ${activeMenu === 'insurance' ? 'text-white' : 'text-white/90 hover:text-white'}`}
                                onClick={() => toggleMenu('insurance')}
                            >
                                Travel Insurance
                                <ChevronDown size={14} className={`transition-transform duration-200 ${activeMenu === 'insurance' ? 'rotate-180' : ''}`} />
                            </button>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-1 text-sm font-medium text-white/90 hover:text-white transition-colors">Emergency Assistance</a>
                        </li>
                        <li>
                            <button className="flex items-center gap-1 text-sm font-medium text-white/90 hover:text-white transition-colors">
                                Customer Service <ChevronDown size={14} />
                            </button>
                        </li>
                    </ul>
                </nav>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mega Menu Container (Desktop) */}
            <MegaMenu
                isOpen={activeMenu === 'insurance'}
                onClose={() => setActiveMenu(null)}
            />

            {/* MOBILE MENU OVERLAY */}
            {mobileMenuOpen && (
                <div className="absolute top-[80px] left-0 w-full bg-white z-40 md:hidden h-[calc(100vh-80px)] overflow-y-auto border-t border-gray-100 animate-fadeIn">
                    <div className="p-6 flex flex-col gap-6">

                        {/* Travel Insurance Item */}
                        <div>
                            <button
                                className={`flex items-center justify-between w-full text-left font-bold text-lg py-2 ${activeMenu === 'mobile-insurance' ? 'text-[#c0392b]' : 'text-navy-900'}`}
                                onClick={() => toggleMenu('mobile-insurance')}
                            >
                                Travel Insurance
                                <ChevronDown size={20} className={`transition-transform duration-200 text-navy-900 ${activeMenu === 'mobile-insurance' ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Submenu */}
                            {activeMenu === 'mobile-insurance' && (
                                <div className="pl-4 py-2 flex flex-col gap-4 mt-2">
                                    {['Plans', 'Upgrades', 'Traveller Type', 'Trip Type', 'Benefits'].map(item => (
                                        <button
                                            key={item}
                                            onClick={() => handleMobileLinkClick(item === 'Plans' ? '/quote-results' : null)}
                                            className="text-base text-navy-900 font-medium block text-left"
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Other Items */}
                        <button className="flex items-center justify-between w-full text-left font-bold text-lg text-navy-900 py-2">
                            Emergency Assistance
                        </button>

                        <button
                            className="flex items-center justify-between w-full text-left font-bold text-lg text-navy-900 py-2"
                            onClick={() => toggleMenu('mobile-cs')}
                        >
                            Customer Service
                            <ChevronDown size={20} className={`transition-transform duration-200 ${activeMenu === 'mobile-cs' ? 'rotate-180' : ''}`} />
                        </button>

                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
