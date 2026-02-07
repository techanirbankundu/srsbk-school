import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
    const location = useLocation();

    const toggleSubmenu = (name: string) => {
        setActiveSubmenu(activeSubmenu === name ? null : name);
    };

    const menuItems = [
        { name: 'HOME', icon: 'fas fa-home', path: '/' },
        {
            name: 'ABOUT US',
            icon: 'fas fa-info-circle',
            submenu: 'about',
            items: [
                { name: 'Our Legacy', path: '/about-legacy', icon: 'fas fa-history' },
                { name: 'Vision & Mission', path: '/about-vision', icon: 'fas fa-bullseye' },
                { name: "Principal's Desk", path: '/principal-desk', icon: 'fas fa-user-tie' },
                { name: 'Management', path: '/management', icon: 'fas fa-users' },
            ],
        },
        {
            name: 'ACADEMICS',
            icon: 'fas fa-graduation-cap',
            submenu: 'academics',
            items: [
                { name: 'Curriculum', path: '/academics-curriculum', icon: 'fas fa-book' },
                { name: 'Academic Calendar', path: '/academic-calendar', icon: 'fas fa-calendar-alt' },
                { name: 'Faculty', path: '/faculty', icon: 'fas fa-chalkboard-teacher' },
                { name: 'Laboratories', path: '/laboratories', icon: 'fas fa-flask' },
            ],
        },
        {
            name: 'ADMISSIONS',
            icon: 'fas fa-user-plus',
            submenu: 'admissions',
            items: [
                { name: 'Procedure', path: '/admission-procedure', icon: 'fas fa-file-signature' },
                { name: 'Fee Structure', path: '/fee-structure', icon: 'fas fa-coins' },
                { name: 'Prospectus', path: '/prospectus', icon: 'fas fa-download' },
            ],
        },
        { name: 'GALLERY', icon: 'fas fa-images', path: '/gallery' },
        { name: 'CONTACT', icon: 'fas fa-phone-alt', path: '/contact' },
    ];

    return (
        <>
            <div
                className={`sidebar-overlay md:hidden ${isOpen ? 'active' : ''}`}
                onClick={onClose}
            ></div>
            <aside className={`nav-sidebar md:hidden ${isOpen ? 'active' : ''}`}>
                <div className="flex justify-between items-center mb-10 pl-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#facc15] rounded flex items-center justify-center text-[#0f172a]">
                            <img src="/assets/images/logo.jpeg" alt="Logo" className="w-full h-full object-contain" />
                        </div>
                        <h2 className="font-bold tracking-tight">SRSBK MENU</h2>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <i className="fas fa-times text-xl"></i>
                    </button>
                </div>

                <nav className="flex flex-col gap-2">
                    {menuItems.map((item) => (
                        <React.Fragment key={item.name}>
                            {item.submenu ? (
                                <>
                                    <div
                                        className={`sidebar-link ${activeSubmenu === item.submenu ? 'active' : ''}`}
                                        onClick={() => toggleSubmenu(item.submenu!)}
                                    >
                                        <i className={item.icon}></i> {item.name}
                                        <i className={`fas fa-chevron-right ml-auto text-[10px] opacity-40 transition-transform ${activeSubmenu === item.submenu ? 'rotate-90' : ''}`}></i>
                                    </div>
                                    <div className={`sidebar-submenu ${activeSubmenu === item.submenu ? 'active' : ''}`}>
                                        <h3 className="text-xs font-bold text-slate-400 mb-2 px-4 uppercase tracking-widest">
                                            {item.name === 'ABOUT US' ? 'About School' : item.name === 'ACADEMICS' ? 'Academic Hub' : 'Admission Info'}
                                        </h3>
                                        {item.items?.map((subItem) => (
                                            <Link
                                                key={subItem.path}
                                                to={subItem.path}
                                                onClick={onClose}
                                                className={location.pathname === subItem.path ? 'text-[#facc15]' : ''}
                                            >
                                                <i className={`${subItem.icon} mr-2 opacity-50`}></i> {subItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <Link
                                    to={item.path!}
                                    className={`sidebar-link ${location.pathname === item.path || (item.path === '/index.php' && location.pathname === '/') ? 'active' : ''}`}
                                    onClick={onClose}
                                >
                                    <i className={item.icon}></i> {item.name}
                                </Link>
                            )}
                        </React.Fragment>
                    ))}
                </nav>

                <div className="mt-auto p-4 bg-white/5 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-3">Quick Actions</p>
                    <button className="w-full bg-[#facc15] text-[#0f172a] font-bold py-3 rounded-lg text-sm mb-3">GET ADMISSION</button>
                    <div className="flex gap-4 justify-center">
                        <a href="#" className="text-slate-400 hover:text-white"><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className="text-slate-400 hover:text-white"><i className="fab fa-instagram"></i></a>
                        <a href="#" className="text-slate-400 hover:text-white"><i className="fab fa-youtube"></i></a>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
