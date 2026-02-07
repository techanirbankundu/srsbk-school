import { Link } from 'react-router-dom';

const events = [
    {
        id: 1,
        date: '15',
        month: 'FEB',
        year: '2026',
        title: 'Annual Sports Meet 2026',
        time: '09:00 AM - 04:00 PM',
        location: 'School Ground',
        image: '/assets/images/school-events-1.jpg',
        category: 'Sports',
        description: 'Join us for a day of athletic excellence and school spirit as students compete in various track and field events.'
    },
    {
        id: 2,
        date: '22',
        month: 'FEB',
        year: '2026',
        title: 'Science & Art Exhibition',
        time: '10:00 AM - 02:00 PM',
        location: 'Main Auditorium',
        image: '/assets/images/school-event-2.jpg',
        category: 'Cultural',
        description: 'Explore the creative and scientific minds of our students at our annual exhibition showcasing experimental projects and artistic creations.'
    },
    {
        id: 3,
        date: '05',
        month: 'MAR',
        year: '2026',
        title: 'International Music Fest',
        time: '04:30 PM - 08:30 PM',
        location: 'Open Air Theater',
        image: '/assets/images/school-event-3.jpg',
        category: 'Cultural',
        description: 'A grand celebration of global music and dance, featuring performances by our talented students and guest artists.'
    }
];

export default function HomeEvent() {
    return (
        <section className="py-24 bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <span className="text-[#1e40af] font-bold text-sm uppercase tracking-widest mb-3 block">Calendars</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] tracking-tight uppercase">UPCOMING EVENTS</h2>
                    </div>
                    <Link
                        to="/academic-calendar"
                        className="group flex items-center gap-2 text-[#1e40af] font-bold text-sm hover:underline transition-all"
                    >
                        VIEW EVENT CALENDAR
                        <i className="fas fa-calendar-alt transform group-hover:rotate-12 transition-transform"></i>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {events.map((event) => (
                        <div
                            key={event.id}
                            className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 group"
                        >
                            {/* Image Part */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-6 left-6">
                                    <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl text-center min-w-[65px]">
                                        <span className="block text-2xl font-black text-[#0f172a] leading-none">{event.date}</span>
                                        <span className="block text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">{event.month}</span>
                                    </div>
                                </div>
                                <div className="absolute top-6 right-6">
                                    <span className="bg-[#facc15] text-[#0f172a] text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                                        {event.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content Part */}
                            <div className="p-8">
                                <div className="flex flex-col gap-4 mb-6">
                                    <div className="flex items-center gap-3 text-slate-500 text-xs font-semibold">
                                        <i className="far fa-clock text-[#facc15]"></i>
                                        <span>{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500 text-xs font-semibold">
                                        <i className="fas fa-map-marker-alt text-[#facc15]"></i>
                                        <span>{event.location}</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-[#0f172a] mb-4 group-hover:text-blue-700 transition-colors">
                                    {event.title}
                                </h3>

                                <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-8 lowercase first-letter:uppercase">
                                    {event.description}
                                </p>

                                <button className="w-full py-4 border border-slate-200 rounded-2xl text-xs font-bold text-[#0f172a] uppercase tracking-widest hover:bg-[#0f172a] hover:text-white hover:border-[#0f172a] transition-all duration-300">
                                    Event Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
