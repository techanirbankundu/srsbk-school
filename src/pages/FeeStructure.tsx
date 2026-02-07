import React from 'react';

const fees = [
    { level: 'Pre-Primary (Nursery - KG)', monthly: '₹ 2,500', annual: '₹ 8,000' },
    { level: 'Primary (Grades I - V)', monthly: '₹ 3,200', annual: '₹ 10,000' },
    { level: 'Middle School (Grades VI - VIII)', monthly: '₹ 4,000', annual: '₹ 12,500' },
    { level: 'Secondary (Grades IX - X)', monthly: '₹ 5,500', annual: '₹ 15,000' },
    { level: 'Higher Secondary (Grades XI - XII)', monthly: '₹ 7,000', annual: '₹ 18,000' },
];

const FeeStructure: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">FEE STRUCTURE 2026-27</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 bg-[#1e40af] text-white p-6 font-bold uppercase text-xs tracking-widest text-center">
                        <div>Class Level</div>
                        <div className="hidden md:block">Monthly Tuition Fee</div>
                        <div className="hidden md:block">Annual Charges</div>
                    </div>

                    <div className="divide-y divide-slate-100">
                        {fees.map((fee, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-3 p-8 hover:bg-slate-50 transition-colors text-center md:text-left items-center">
                                <div className="font-bold text-[#0f172a]">{fee.level}</div>
                                <div className="text-slate-600 mt-2 md:mt-0"><span className="md:hidden font-bold">Monthly: </span>{fee.monthly}</div>
                                <div className="text-slate-600 mt-2 md:mt-0"><span className="md:hidden font-bold">Annual: </span>{fee.annual}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 bg-amber-50 p-8 rounded-2xl border-l-8 border-[#facc15] text-sm text-slate-700">
                    <h4 className="font-bold text-[#0f172a] mb-2 uppercase">Important Note:</h4>
                    <p>Laboratory fees for Science streams (XI & XII) and transport charges are separate. Books and uniforms are not included in the above structure.</p>
                </div>
            </section>
        </main>
    );
};

export default FeeStructure;
