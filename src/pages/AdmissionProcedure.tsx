import React from 'react';

const AdmissionProcedure: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">ADMISSION PROCEDURE</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="section-title text-2xl mb-8 uppercase">HOW TO APPLY</h2>
                        <div className="space-y-6">
                            {[
                                { step: 1, title: 'Registration', desc: 'Collect the registration form from the school office or download it from our website.' },
                                { step: 2, title: 'Documentation', desc: 'Submit the completed form along with required documents (Birth certificate, Aadhaar card, previous school TC).' },
                                { step: 3, title: 'Interview/Test', desc: 'Qualified applicants will be called for an interactive session or entrance assessment.' },
                                { step: 4, title: 'Verification', desc: 'Once selected, parents must complete the fee payment and final document verification.' },
                            ].map(item => (
                                <div key={item.step} className="flex gap-6">
                                    <div className="w-12 h-12 bg-[#1e40af] text-white rounded-full flex shrink-0 items-center justify-center font-bold text-xl shadow-lg shadow-blue-200">{item.step}</div>
                                    <div>
                                        <h4 className="font-bold text-[#0f172a] mb-2 uppercase">{item.title}</h4>
                                        <p className="text-slate-600 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-slate-50 p-10 rounded-3xl border border-slate-200">
                        <h3 className="text-xl font-bold text-[#0f172a] mb-6 uppercase flex items-center gap-2">
                            <i className="fas fa-file-alt text-blue-600"></i> DOCUMENT CHECKLIST
                        </h3>
                        <ul className="space-y-4 text-sm text-slate-600">
                            {[
                                '4 Recent Passport size photographs',
                                'Attested Copy of Birth Certificate',
                                'Original Transfer Certificate',
                                'Copy of Aadhaar Card of child & parents',
                                "Previous year's progress report",
                            ].map((text, idx) => (
                                <li key={idx} className="flex items-center gap-3"><i className="fas fa-check-circle text-green-500"></i> {text}</li>
                            ))}
                        </ul>
                        <button className="w-full bg-[#facc15] text-[#0f172a] font-bold py-4 rounded-xl mt-10 hover:shadow-xl transition-all uppercase tracking-widest">Inquire Now</button>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AdmissionProcedure;
