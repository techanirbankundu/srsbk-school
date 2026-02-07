import React from 'react';

const Prospectus: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">SCHOOL PROSPECTUS</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <div className="md:w-1/2">
                        <div className="relative group cursor-pointer">
                            <img src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5" alt="Prospectus" className="w-full h-auto rounded-3xl shadow-2xl transition-transform group-hover:scale-[1.02]" />
                            <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-3xl">
                                <i className="fas fa-file-pdf text-6xl text-white"></i>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="section-title text-2xl mb-6 uppercase">INSIDE THE PROSPECTUS</h2>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Our school prospectus provides a comprehensive overview of the academic programs, co-curricular opportunities, and the vibrant campus life at SRSBK. Learn about our philosophy, facilities, and the success stories of our alumni.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {[
                                'Detailed Subject Overviews',
                                'Campus Map & Virtual Tour Info',
                                'Rules and Regulations',
                                'Alumni Testimonials',
                            ].map((text, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-slate-500 font-medium">
                                    <i className="fas fa-check text-blue-600"></i> {text}
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="bg-[#1e40af] text-white font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-[#0f172a] transition-all">
                                <i className="fas fa-eye"></i> READ ONLINE
                            </button>
                            <button className="bg-[#facc15] text-[#0f172a] font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:shadow-xl transition-all">
                                <i className="fas fa-download"></i> DOWNLOAD PDF
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Prospectus;
