import React from 'react';

const teachers = [
    { name: "AMIT KUMAR DHUT", designation: "Head Master (HM)", subject: "Management" },
    { name: "Prasanta Kumar Dhut", designation: "Teacher", subject: "General" },
    { name: "Dasarathi Ghosh", designation: "Teacher", subject: "General" },
    { name: "Santa Roy", designation: "Teacher", subject: "General" },
    { name: "Gourango Nemu", designation: "Teacher", subject: "General" },
    { name: "Debasish Mandal", designation: "Teacher", subject: "General" },
    { name: "Surojit Koley", designation: "Teacher", subject: "General" },
    { name: "Manasi Dhut", designation: "Teacher", subject: "General" },
    { name: "Tanusree Nandy", designation: "Teacher", subject: "General" },
    { name: "Silpa Dhut", designation: "Teacher", subject: "General" },
    { name: "Jhuma Ghosh", designation: "Teacher", subject: "General" },
    { name: "Soumen Kundu", designation: "Teacher", subject: "General" },
    { name: "Prabir Mandal", designation: "Teacher", subject: "General" },
    { name: "Pratima Das", designation: "Teacher", subject: "General" },
    { name: "Swagata Chakraborty", designation: "Teacher", subject: "General" },
    { name: "Tinku Khan", designation: "Teacher", subject: "General" },
    { name: "Manika Dhak", designation: "Teacher", subject: "General" },
    { name: "Asim Mandal", designation: "Teacher", subject: "General" },
];

const Faculty: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">OUR FACULTY</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teachers.map((teacher, index) => (
                        <div key={index} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100">
                            <div className="h-64 overflow-hidden relative bg-slate-50 flex items-center justify-center">
                                <i className="fas fa-chalkboard-teacher text-7xl text-slate-300 group-hover:scale-110 transition-transform duration-500"></i>
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                                    <span className="text-white font-bold text-xs px-3 py-1 bg-blue-600 rounded-full">{teacher.subject}</span>
                                </div>
                            </div>
                            <div className="p-6 text-center">
                                <h4 className="font-bold text-[#0f172a]">{teacher.name}</h4>
                                <p className="text-slate-500 text-xs font-semibold uppercase">{teacher.designation}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Faculty;
