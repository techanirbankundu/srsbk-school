import React from 'react';

const ContactSection: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="section-title text-3xl mb-6 uppercase tracking-tighter text-left">VISIT OUR CAMPUS</h2>
                        <p className="text-slate-500 mb-10 text-sm leading-relaxed">Located in the heart of Hooghly, our campus provides a serene and focused environment for learning and growth. Reach out to us for any queries or to schedule a visit.</p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                                    <i className="fas fa-map-marked-alt text-xl"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0f172a] mb-1">Administrative Office</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">Vill - Sundarpur, Post - Santipur,<br />PS - GOGHAT, Dist - Hooghly,<br />CLRC - BADANGANJ, West Bengal</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 flex-shrink-0">
                                    <i className="fas fa-phone-volume text-xl"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0f172a] mb-1">Call Us Anywhere</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">
                                        Landline: 03211 270 230<br />
                                        Mobile: 8001552363 / 7908636224 / 7908013159
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 flex-shrink-0">
                                    <i className="fas fa-envelope-open-text text-xl"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0f172a] mb-1">Email Correspondence</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">sundarpur.rsbk@gmail.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-[450px] rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-50">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14713.84048704207!2d87.73278275!3d22.86872585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f803c73f555555%3A0x1d3d3d3d3d3d3d3d!2sSundarpur%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1707245041000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Google Maps"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
