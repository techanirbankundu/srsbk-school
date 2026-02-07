import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#0f172a] text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-[#facc15] rounded-lg flex items-center justify-center text-[#0f172a]">
                                <img src="/assets/images/logo.jpeg" alt="Logo" className="w-full h-full object-contain" />
                            </div>
                            <h3 className="text-xl font-bold">SRSBK <span className="text-[#facc15]">SCHOOL</span></h3>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Determined to provide a nurturing environment that fosters curiosity, inclusivity, and academic excellence since 2010.
                        </p>
                        <div className="mt-6 flex gap-3">
                            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#facc15] hover:text-[#0f172a] transition-all"><i className="fab fa-facebook-f text-sm"></i></a>
                            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#facc15] hover:text-[#0f172a] transition-all"><i className="fab fa-twitter text-sm"></i></a>
                            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#facc15] hover:text-[#0f172a] transition-all"><i className="fab fa-instagram text-sm"></i></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-[#facc15] border-l-4 border-[#facc15] pl-3">QUICK LINKS</h4>
                        <ul className="space-y-3 text-slate-400 text-sm">
                            <li><Link to="/about-legacy" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> About School</Link></li>
                            <li><Link to="/admission-procedure" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> Admissions</Link></li>
                            <li><Link to="/gallery" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> Gallery</Link></li>
                            <li><Link to="/important-notices" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> Important Notices</Link></li>
                            <li><Link to="/online-payment" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> Online Payment</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-[#facc15] border-l-4 border-[#facc15] pl-3">ACADEMICS</h4>
                        <ul className="space-y-3 text-slate-400 text-sm">
                            <li><Link to="/academics-curriculum" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> Curriculum</Link></li>
                            <li><Link to="/academic-calendar" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> Academic Calendar</Link></li>
                            <li><Link to="/school-diary" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> School Diary</Link></li>
                            <li><Link to="/examinations" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> Examinations</Link></li>
                            <li><Link to="/student-council" className="hover:text-white transition-colors flex items-center"><i className="fas fa-chevron-right text-[10px] mr-2"></i> Student Council</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-[#facc15] border-l-4 border-[#facc15] pl-3">GET IN TOUCH</h4>
                        <ul className="space-y-4 text-slate-400 text-sm">
                            <li className="flex items-start gap-3">
                                <i className="fas fa-map-marker-alt text-[#facc15] mt-1"></i>
                                <span>Vill - Sundarpur, Post - Santipur, PS - GOGHAT, Dist - Hooghly, CLRC - BADANGANJ</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <i className="fas fa-phone-alt text-[#facc15]"></i>
                                <span>03211 270 230 / 8001552363</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <i className="fas fa-envelope text-[#facc15]"></i>
                                <span>sundarpur.rsbk@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
                    <p>&copy; 2026 SRSBK SCHOOL. All Rights Reserved. Managed with excellence.</p>
                    <p>Designed & Developed by <a href="https://www.eletminal.in" target="_blank" rel="noopener noreferrer">ELETMINAL</a></p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
