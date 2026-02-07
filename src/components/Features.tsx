import React from 'react';

const features = [
    {
        icon: 'fas fa-university',
        title: 'Modern Campus',
        description: 'Smart classrooms and modern science labs designed for a future-ready educational experience.',
        color: 'blue',
    },
    {
        icon: 'fas fa-running',
        title: 'Sports Focus',
        description: 'Professional coaching in diverse indoor and outdoor sports to ensure physical peak performance.',
        color: 'amber',
    },
    {
        icon: 'fas fa-microchip',
        title: 'STEM Learning',
        description: 'Integrated coding, robotics, and advanced tech workshops to build technical skills from early years.',
        color: 'emerald',
    },
];

const Features: React.FC = () => {
    return (
        <section className="py-20 bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="section-title text-3xl mb-4 uppercase tracking-tighter">OUR EXCELLENCE</h2>
                    <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">Providing a holistic environment where students thrive academically, physically, and emotionally.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all border border-slate-100 group relative overflow-hidden">
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-${feature.color}-50/50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110`}></div>
                            <div className={`w-16 h-16 bg-${feature.color}-50 text-${feature.color}-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-${feature.color}-600 group-hover:text-white transition-all transform group-hover:rotate-6`}>
                                <i className={`${feature.icon} text-2xl`}></i>
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-[#0f172a]">{feature.title}</h3>
                            <p className="text-slate-500 leading-relaxed text-[15px]">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
