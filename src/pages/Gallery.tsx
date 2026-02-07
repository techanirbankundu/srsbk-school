import React, { useState } from 'react';

const images = [
    { src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1", alt: "Campus", category: "Campus" },
    { src: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d", alt: "Student Life", category: "Cultural" },
    { src: "https://images.unsplash.com/photo-1509062522246-37359ec31146", alt: "Classroom", category: "Campus" },
    { src: "https://images.unsplash.com/photo-1577412647305-991150c7d163", alt: "Lab", category: "Campus" },
    { src: "https://images.unsplash.com/photo-1562774053-701939374585", alt: "Sports", category: "Sports" },
    { src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6", alt: "Library", category: "Campus" },
    { src: "https://images.unsplash.com/photo-1544377193-33dcf4d68fb5", alt: "Event", category: "Cultural" },
    { src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70", alt: "Students", category: "Sports" },
];

const Gallery: React.FC = () => {
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Campus', 'Sports', 'Cultural'];
    const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">SCHOOL GALLERY</h1>
                </div>
            </section>

            {/* Filter Tabs */}
            <div className="bg-white border-b border-slate-100 py-4 mb-2 sticky top-20 z-30">
                <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-4">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-colors ${filter === cat ? 'bg-[#1e40af] text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                        >
                            {cat === 'All' ? 'All Photos' : cat}
                        </button>
                    ))}
                </div>
            </div>

            <section className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredImages.map((img, index) => (
                        <div key={index} className="aspect-square rounded-2xl overflow-hidden shadow-sm group cursor-pointer relative">
                            <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white">
                                <i className="fas fa-search-plus text-3xl"></i>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Gallery;
