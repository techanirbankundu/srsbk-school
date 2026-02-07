import React from 'react';

const managers = [
    { name: "AMIT KUMAR DHUT", designation: "Head Master (HM)" },
    { name: "Prasanta Kumar Dhut", designation: "Teacher" },
    { name: "Dasarathi Ghosh", designation: "Teacher" },
    { name: "Santa Roy", designation: "Teacher" },
    { name: "Gourango Nemu", designation: "Teacher" },
    { name: "Debasish Mandal", designation: "Teacher" },
    { name: "Surojit Koley", designation: "Teacher" },
    { name: "Manasi Dhut", designation: "Teacher" },
    { name: "Tanusree Nandy", designation: "Teacher" },
    { name: "Silpa Dhut", designation: "Teacher" },
    { name: "Jhuma Ghosh", designation: "Teacher" },
    { name: "Soumen Kundu", designation: "Teacher" },
    { name: "Prabir Mandal", designation: "Teacher" },
    { name: "Pratima Das", designation: "Teacher" },
    { name: "Swagata Chakraborty", designation: "Teacher" },
    { name: "Tinku Khan", designation: "Teacher" },
    { name: "Manika Dhak", designation: "Teacher" },
    { name: "Asim Mandal", designation: "Teacher" },
];

const Management: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">OUR TEAM & MANAGEMENT</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {managers.map((manager, index) => (
                        <div key={index} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 text-center">
                            <div
                                className="w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center bg-slate-50 border-4"
                                style={{ borderColor: index % 2 === 0 ? '#1e40af' : '#facc15' }}
                            >
                                <i className="fas fa-chalkboard-teacher text-4xl text-slate-400"></i>
                            </div>
                            <h3 className="text-xl font-bold text-[#0f172a]">{manager.name}</h3>
                            <p className="text-[#1e40af] font-bold text-sm mb-2 uppercase">{manager.designation}</p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Management;
