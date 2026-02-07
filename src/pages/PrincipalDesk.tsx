import React from 'react';

const PrincipalDesk: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">PRINCIPAL'S DESK</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="lg:w-1/3">
                        <div className="sticky top-24">
                            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-[#facc15]">
                                <img src="https://images.unsplash.com/photo-1554126807-6b10f6f6692a" alt="Principal" className="w-full h-auto" />
                            </div>
                            <div className="mt-6 text-center">
                                <h3 className="text-xl font-bold text-[#0f172a]">AMIT KUMAR DHUT</h3>
                                <p className="text-slate-500 font-semibold italic text-sm">Principal, SRSBK School</p>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-2/3">
                        <h2 className="section-title text-2xl mb-8 uppercase">A MESSAGE TO OUR STUDENTS</h2>
                        <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
                            <p className="text-lg leading-relaxed italic">
                                "Education is not the learning of facts, but the training of the mind to think."
                            </p>
                            <p>
                                Welcome to SRSBK School. As we navigate through the challenges and opportunities of the 21st century, our focus remains steadfast on providing an education that goes beyond textbooks. We believe in nurturing the head, the heart, and the hands.
                            </p>
                            <p>
                                At SRSBK, we provide a vibrant environment where students are encouraged to ask questions, explore their passions, and develop a strong moral character. Our dedicated faculty works tirelessly to ensure that every student feels valued and supported.
                            </p>
                            <p>
                                Together with our supportive parent community, we strive to build a future where our students are not just successful professionals, but compassionate human beings.
                            </p>
                            <div className="pt-8 signature">
                                <p className="font-bold text-[#0f172a]">Warm Regards,</p>
                                <p className="font-bold text-[#0f172a] mt-2">Amit Kumar Dhut</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default PrincipalDesk;
