import React from 'react';

const stats = [
    { value: '25+', label: 'Years Legacy' },
    { value: '1500+', label: 'Happy Students' },
    { value: '80+', label: 'Expert Faculty' },
    { value: '100%', label: 'Board Result' },
];

const StatsBar: React.FC = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 mb-12">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center border-r border-slate-100 last:border-0 pr-4 md:px-4">
                            <h4 className="text-4xl font-extrabold text-[#0f172a]">{stat.value}</h4>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsBar;
