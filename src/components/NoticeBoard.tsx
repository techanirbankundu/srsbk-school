import React from 'react';

const notices = [
    { date: '05 Feb, 2026', color: 'blue', text: 'Annual Sports Meet 2026 registrations are now open for all grades.' },
    { date: '02 Feb, 2026', color: 'amber', text: 'Half-yearly examination results have been declared. Check portal.' },
    { date: '28 Jan, 2026', color: 'green', text: 'Workshop on Robotics and AI for Middle School students this Saturday.' },
    { date: '25 Jan, 2026', color: 'blue', text: 'Republic Day Celebration photos are now available in the gallery.' },
];

const NoticeBoard: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow-md h-full flex flex-col overflow-hidden border border-slate-100">
            <div className="bg-[#1e40af] text-white p-4 flex justify-between items-center">
                <h3 className="font-bold flex items-center gap-2">
                    <i className="fas fa-bullhorn text-[#facc15]"></i> LATEST NEWS
                </h3>
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded">LIVE</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {notices.map((notice, index) => (
                    <div key={index} className="border-b border-slate-100 pb-3 group cursor-pointer hover:bg-slate-50 transition-colors p-2 rounded">
                        <span className={`text-[10px] font-bold text-${notice.color}-600 bg-${notice.color}-50 px-2 py-0.5 rounded uppercase font-sans tracking-tighter`}>
                            {notice.date}
                        </span>
                        <p className="text-sm font-semibold text-slate-800 mt-1 line-clamp-2 transition-colors group-hover:text-blue-700">
                            {notice.text}
                        </p>
                    </div>
                ))}
            </div>
            <div className="p-3 bg-slate-50 text-center border-t border-slate-100">
                <a href="#" className="text-xs font-bold text-blue-800 hover:underline flex items-center justify-center gap-1">
                    VIEW ALL NOTICES <i className="fas fa-arrow-right text-[10px]"></i>
                </a>
            </div>
        </div>
    );
};

export default NoticeBoard;
