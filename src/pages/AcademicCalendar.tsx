import React from 'react';

const AcademicCalendar: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">ACADEMIC CALENDAR 2026-27</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="overflow-x-auto bg-white rounded-3xl shadow-xl">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#1e40af] text-white uppercase text-xs font-bold tracking-widest">
                                <th className="p-6">Month</th>
                                <th className="p-6">Important Events</th>
                                <th className="p-6">Holidays</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-slate-600">
                            {[
                                { month: 'April 2026', events: 'New Academic Session Starts, Investiture Ceremony', holidays: 'Good Friday, Eid-ul-Fitr' },
                                { month: 'May 2026', events: 'Unit Test I, Summer Camp', holidays: 'Buddha Purnima, Summer Vacation Starts' },
                                { month: 'August 2026', events: 'Independence Day Celebration, Inter-House Sports', holidays: 'Independence Day, Raksha Bandhan' },
                                { month: 'October 2026', events: 'Half Yearly Exams, Annual Cultural Fest', holidays: 'Gandhi Jayanti, Durga Puja, Diwali' },
                                { month: 'December 2026', events: 'Sports Meet, Christmas Carnival', holidays: 'Christmas Day, Winter Break' },
                            ].map((row, index) => (
                                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                    <td className="p-6 font-bold text-[#0f172a]">{row.month}</td>
                                    <td className="p-6">{row.events}</td>
                                    <td className="p-6">{row.holidays}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="mt-10 text-center">
                    <button className="bg-[#1e40af] text-white font-bold px-8 py-3 rounded-xl hover:bg-[#0f172a] transition-all flex items-center gap-2 mx-auto">
                        <i className="fas fa-download"></i> DOWNLOAD FULL CALENDAR (PDF)
                    </button>
                </div>
            </section>
        </main>
    );
};

export default AcademicCalendar;
