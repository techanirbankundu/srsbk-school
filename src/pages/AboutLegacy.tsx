import React from 'react';

const AboutLegacy: React.FC = () => {
    return (
        <main>
            {/* Page Header */}
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">OUR LEGACY</h1>
                    <p className="text-slate-400 mt-2">Established since 2010, Shaping Future Leaders</p>
                </div>
            </section>

            {/* Content Section */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="section-title text-2xl mb-6 uppercase">16 YEARS OF EXCELLENCE</h2>
                        <p className="text-slate-600 leading-relaxed mb-4">
                            SUNDARPUR RABINDRA SISHU BIKASH KENDRA was established in 2010 and it is managed by the Pvt. Unaided. It is located in Rural area. It is located in GOGHAT-II block of HUGLI district of West Bengal. The school consists of Grades from 1 to 4. The school is Co-educational and it have an attached pre-primary section. The school is Non-Ashram type (Govt.) in nature and is not using school building as a shift-school. Bengali is the medium of instructions in this school. This school is approachable by all weather road. In this school academic session starts in April.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            The school has Rented building. It has got 5 classrooms for instructional purposes. All the classrooms are in good condition. It has 2 other rooms for non-teaching activities. The school has a separate room for Head master/Teacher. The school has Others boundary wall. The school has have electric connection. The source of Drinking Water in the school is Tap Water and it is functional. The school has 1 boys toilet and it is functional. and 1 girls toilet and it is functional. The school has no playground. The school has no library and has 0 books in its library. The school does not need ramp for disabled children to access classrooms. The school has 1 computers for teaching and learning purposes and all are functional. The school is having a computer aided learning lab. The school is Not Provided providing mid-day meal.
                        </p>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-2xl rotate-2">
                        <img src="/assets/images/school-students.jpg" alt="Legacy" className="w-full h-full object-cover" />
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AboutLegacy;
