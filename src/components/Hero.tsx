import React, { useState, useEffect } from 'react';

const slides = [
    {
        image: '/assets/images/school-students.jpg',
        badge: 'Admissions Open 2026-27',
        title: 'Empowering Minds,',
        highlight: 'Enriching Futures',
        description: 'Experience excellence in education with state-of-the-art facilities and a legacy of 25 years.',
    },
    {
        image: '/assets/images/campus-images.jpg',
        title: 'Holistic Growth through',
        highlight: 'Extracurriculars',
        description: "We believe in nurturing every aspect of a child's development from sports to arts.",
    },
    {
        image: '/assets/images/studnets-images.jpg',
        title: 'Holistic Growth through',
        highlight: 'Extracurriculars',
        description: "We believe in nurturing every aspect of a child's development from sports to arts.",
    },
];

const Hero: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="carousel-container aspect-[16/8] lg:aspect-auto lg:h-[420px]">
            <div
                className="carousel-slides h-full"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {slides.map((slide, index) => (
                    <div key={index} className="carousel-slide h-full">
                        <img src={slide.image} className="w-full h-full object-cover" alt="Campus" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/80 to-transparent"></div>
                        <div className="absolute inset-0 flex flex-col justify-center px-12 text-white">
                            {slide.badge && (
                                <span className="bg-[#facc15] text-[#0f172a] px-3 py-1 rounded text-xs font-bold w-fit mb-4 uppercase tracking-widest">
                                    {slide.badge}
                                </span>
                            )}
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                                {slide.title}<br />
                                <span className="text-[#facc15]">{slide.highlight}</span>
                            </h2>
                            <p className="text-slate-200 max-w-lg text-lg hidden md:block">
                                {slide.description}
                            </p>
                            <div className="mt-8 flex gap-4">
                                <button className="bg-[#facc15] text-[#0f172a] font-bold px-6 py-3 rounded-lg hover:shadow-xl transition-all">Enroll Now</button>
                                <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold px-6 py-3 rounded-lg hover:bg-white/20 transition-all">Explore Campus</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="carousel-btn prev" onClick={prevSlide}><i className="fas fa-chevron-left"></i></button>
            <button className="carousel-btn next" onClick={nextSlide}><i className="fas fa-chevron-right"></i></button>

            <div className="carousel-nav">
                {slides.map((_, index) => (
                    <div
                        key={index}
                        className={`carousel-dot ${currentSlide === index ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default Hero;
