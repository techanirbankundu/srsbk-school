import React from 'react';
import Hero from '../components/Hero';
import NoticeBoard from '../components/NoticeBoard';
import StatsBar from '../components/StatsBar';
import Features from '../components/Features';
import ContactSection from '../components/ContactSection';
import HomePageGallery from '../components/HomePageGallery';
import HomeEvent from '../components/HomeEvent';

const Home: React.FC = () => {
    return (
        <main>
            {/* Hero & Notice Section */}
            <section className="max-w-7xl mx-auto px-6 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-3">
                        <Hero />
                    </div>
                    <div className="lg:col-span-1">
                        <NoticeBoard />
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <StatsBar />

            {/* Event Section */}
            <HomeEvent />

            {/* Gallery Section */}
            <HomePageGallery />

            {/* Features Section */}
            <Features />

            {/* Contact & Map Section */}
            <ContactSection />
        </main>
    );
};

export default Home;
