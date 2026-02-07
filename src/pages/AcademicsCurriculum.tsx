import React from 'react';

const AcademicsCurriculum: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">OUR CURRICULUM</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <h2 className="section-title text-2xl mb-8 uppercase">A HOLISTIC APPROACH</h2>
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xl font-bold text-[#1e40af] mb-4 flex items-center gap-2">
                                    <i className="fas fa-child"></i> PRIMARY SCHOOL (Grades I - V)
                                </h3>
                                <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                                    Focus is on building strong foundations in literacy, numeracy, and social skills through activity-based learning.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {['English', 'Mathematics', 'EVS', 'Languages', 'Art & Music'].map(tag => (
                                        <span key={tag} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-[#1e40af] mb-4 flex items-center gap-2">
                                    <i className="fas fa-book-reader"></i> MIDDLE SCHOOL (Grades VI - VIII)
                                </h3>
                                <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                                    Transition to formal subjects with emphasis on conceptual clarity and critical thinking.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {['Sciences', 'Social Studies', 'Computer Apps', 'Coding'].map(tag => (
                                        <span key={tag} className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-[#1e40af] mb-4 flex items-center gap-2">
                                    <i className="fas fa-graduation-cap"></i> SECONDARY SCHOOL (Grades IX - XII)
                                </h3>
                                <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                                    Rigorous preparation for board examinations with specialized streams and career guidance.
                                </p>
                                <div className="flex flex-wrap gap-2 text-xs font-bold">
                                    {['Science', 'Commerce', 'Humanities'].map(tag => (
                                        <span key={tag} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full uppercase">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <div className="bg-[#eff6ff] p-8 rounded-3xl sticky top-24">
                            <h4 className="font-bold text-[#0f172a] mb-6 border-b border-blue-200 pb-4">CORE PEDAGOGY</h4>
                            <ul className="space-y-4">
                                {[
                                    'Experiential learning through projects and lab work.',
                                    'Integration of technology in everyday teaching.',
                                    'Continuous and Comprehensive Evaluation (CCE).',
                                ].map((text, idx) => (
                                    <li key={idx} className="flex items-start gap-4">
                                        <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex shrink-0 items-center justify-center"><i className="fas fa-check"></i></div>
                                        <p className="text-xs text-slate-600 font-medium">{text}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AcademicsCurriculum;
