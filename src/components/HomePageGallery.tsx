import { Link } from 'react-router-dom';

const galleryImages = [
  {
    src: '/assets/images/gallery-image-1.jpg',
    title: 'Annual Sports Day',
    caption: 'Fostering team spirit and physical excellence through competitive sports.',
  },
  {
    src: '/assets/images/gallery-image-2.jpg',
    title: 'Science Exhibition',
    caption: 'Students showcasing innovative projects and scientific discoveries.',
  },
  {
    src: '/assets/images/gallery-image-3.jpg',
    title: 'Cultural Festival',
    caption: 'Celebrating our rich heritage through dance, music, and art.',
  },
];

export default function HomePageGallery() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-[#1e40af] font-bold text-sm uppercase tracking-widest mb-3 block">Campus Spotlight</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] tracking-tight uppercase">OUR GALLERY</h2>
          </div>
          <Link
            to="/gallery"
            className="group flex items-center gap-2 text-[#1e40af] font-bold text-sm hover:underline transition-all"
          >
            VIEW FULL GALLERY
            <i className="fas fa-arrow-right transform group-hover:translate-x-1 transition-transform"></i>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative h-[400px] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-xl font-bold text-[#facc15] mb-2">{image.title}</h3>
                <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {image.caption}
                </p>
              </div>

              {/* Accent line on hover */}
              <div className="absolute bottom-0 left-0 h-1 bg-[#facc15] w-0 group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
