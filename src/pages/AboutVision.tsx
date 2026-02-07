import React from 'react';

const AboutVision: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">VISION & MISSION</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="bg-white p-10 rounded-3xl shadow-lg border-t-8 border-[#1e40af]">
                        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                            <i className="fas fa-eye text-3xl"></i>
                        </div>
                        <h2 className="text-2xl font-bold mb-4 text-[#0f172a]">OUR VISION</h2>
                        <p className="text-slate-600 leading-relaxed">
                            To be a center of excellence in education that nurtures curiosity, fosters inclusivity, and empowers every student to achieve their full potential in an ever-changing world.
                        </p>
                    </div>

                    <div className="bg-white p-10 rounded-3xl shadow-lg border-t-8 border-[#facc15]">
                        <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                            <i className="fas fa-rocket text-3xl"></i>
                        </div>
                        <h2 className="text-2xl font-bold mb-4 text-[#0f172a]">OUR MISSION</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Our mission is to provide a safe, nurturing, and challenging environment where diverse learners can acquire the knowledge, skills, and values necessary to be life-long learners and productive citizens.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AboutVision;
