import React from 'react';

const Laboratories: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">OUR LABORATORIES</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Lab 1 */}
                    <div className="bg-white rounded-3xl overflow-hidden shadow-lg group">
                        <div className="h-64 relative">
                            <img src="/assets/images/computer-lab.jpg" alt="Computer Lab" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-[#1e40af]/20 group-hover:bg-[#1e40af]/0 transition-colors"></div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-bold text-[#0f172a] mb-4 uppercase">Computer Laboratory</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                The school has computers for teaching and learning purposes and all are functional. The school is having a computer aided learning lab.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Laboratories;
