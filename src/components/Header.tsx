import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
    onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <>
            <header className="bg-[#0f172a] text-white py-2 px-6 hidden md:block">
                <div className="max-w-7xl mx-auto flex justify-between items-center text-[13px] font-medium">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2 text-slate-300">
                            <i className="fas fa-phone-alt text-[#facc15]"></i> 03211 270 230 / 8001552363
                        </span>
                        <span className="flex items-center gap-2 text-slate-300 border-l border-slate-700 pl-6">
                            <i className="fas fa-envelope text-[#facc15]"></i> sundarpur.rsbk@gmail.com
                        </span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-400">
                        <span className="text-[11px] uppercase tracking-widest font-bold mr-2 text-slate-500">Social</span>
                        <a href="#" className="hover:text-[#facc15] transition-colors"><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className="hover:text-[#facc15] transition-colors"><i className="fab fa-twitter"></i></a>
                        <a href="#" className="hover:text-[#facc15] transition-colors"><i className="fab fa-instagram"></i></a>
                    </div>
                </div>
            </header>

            <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-40 border-b border-slate-100 py-3" id="mainNav">
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <button
                            className="md:hidden text-[#0f172a] hover:text-[#1e40af] transition-colors"
                            onClick={onMenuClick}
                        >
                            <i className="fas fa-bars text-2xl"></i>
                        </button>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#fff] rounded-lg flex items-center justify-center text-[#facc15]">
                                <img src="/assets/images/logo.jpeg" alt="Logo" className="w-full h-full object-contain" />
                            </div>
                            <div>
                                <Link to="/">
                                    <h1 className="text-xl font-bold text-[#0f172a] leading-none tracking-tight">SRSBK</h1>
                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">SUNDARPUR RABINDRA SISHU BIKASH KENDRA</p>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <ul className="hidden md:flex gap-7 font-semibold text-[14px] text-slate-600">
                        <li>
                            <Link to="/" className={`nav-link ${isActive('/') ? 'text-[#1e40af]' : ''}`}>HOME</Link>
                        </li>
                        <li className="dropdown group">
                            <div className="hover:text-[#1e40af] cursor-pointer flex items-center gap-1 uppercase">
                                About <i className="fas fa-chevron-down text-[10px] opacity-50 group-hover:rotate-180 transition-transform"></i>
                            </div>
                            <div className="dropdown-content flex flex-col gap-2">
                                <Link to="/about-legacy"><i className="fas fa-history mr-2 opacity-50"></i> Our Legacy</Link>
                                <Link to="/about-vision"><i className="fas fa-bullseye mr-2 opacity-50"></i> Vision & Mission</Link>
                                <Link to="/principal-desk"><i className="fas fa-user-tie mr-2 opacity-50"></i> Principal's Desk</Link>
                                <Link to="/management"><i className="fas fa-users mr-2 opacity-50"></i> Management</Link>
                            </div>
                        </li>
                        <li className="dropdown group">
                            <div className="hover:text-[#1e40af] cursor-pointer flex items-center gap-1 uppercase">
                                Academics <i className="fas fa-chevron-down text-[10px] opacity-50 group-hover:rotate-180 transition-transform"></i>
                            </div>
                            <div className="dropdown-content flex flex-col gap-2">
                                <Link to="/academics-curriculum"><i className="fas fa-book mr-2 opacity-50"></i> Curriculum</Link>
                                <Link to="/academic-calendar"><i className="fas fa-calendar-alt mr-2 opacity-50"></i> Academic Calendar</Link>
                                <Link to="/faculty"><i className="fas fa-chalkboard-teacher mr-2 opacity-50"></i> Faculty</Link>
                                <Link to="/laboratories"><i className="fas fa-flask mr-2 opacity-50"></i> Laboratories</Link>
                            </div>
                        </li>
                        <li className="dropdown group">
                            <div className="hover:text-[#1e40af] cursor-pointer flex items-center gap-1 uppercase">
                                Admissions <i className="fas fa-chevron-down text-[10px] opacity-50 group-hover:rotate-180 transition-transform"></i>
                            </div>
                            <div className="dropdown-content flex flex-col gap-2">
                                <Link to="/admission-procedure"><i className="fas fa-file-signature mr-2 opacity-50"></i> Procedure</Link>
                                <Link to="/fee-structure"><i className="fas fa-coins mr-2 opacity-50"></i> Fee Structure</Link>
                                <Link to="/prospectus"><i className="fas fa-download mr-2 opacity-50"></i> Prospectus</Link>
                            </div>
                        </li>
                        <li><Link to="/gallery" className={`nav-link ${isActive('/gallery') ? 'text-[#1e40af]' : ''}`}>GALLERY</Link></li>
                        <li><Link to="/contact" className={`nav-link ${isActive('/contact') ? 'text-[#1e40af]' : ''}`}>CONTACT</Link></li>
                    </ul>

                    <div className="flex items-center gap-4">
                        <button className="bg-[#facc15] hover:bg-[#eab308] text-[#0f172a] font-bold px-6 py-2 rounded-full text-xs shadow-lg shadow-amber-200/50 transition-all hover:scale-105 active:scale-95 hidden sm:block">
                            ADMISSION OPEN
                        </button>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Header;
