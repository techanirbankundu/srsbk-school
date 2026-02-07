import React from 'react';

const Contact: React.FC = () => {
    return (
        <main>
            <section className="bg-[#0f172a] py-12 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#facc15] tracking-tight uppercase">CONTACT US</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Details */}
                    <div className="lg:col-span-1 space-y-8">
                        <div>
                            <h3 className="text-xl font-bold text-[#0f172a] mb-6 uppercase border-l-4 border-[#1e40af] pl-4">Reach Details</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex shrink-0 items-center justify-center"><i className="fas fa-map-marker-alt"></i></div>
                                    <div>
                                        <p className="font-bold text-[#0f172a] text-sm uppercase">Campus Address</p>
                                        <p className="text-slate-500 text-sm mt-1">Vill - Sundarpur, Post - Santipur, PS - GOGHAT, Dist - Hooghly, CLRC - BADANGANJ, West Bengal</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex shrink-0 items-center justify-center"><i className="fas fa-phone-alt"></i></div>
                                    <div>
                                        <p className="font-bold text-[#0f172a] text-sm uppercase">Phone Numbers</p>
                                        <p className="text-slate-500 text-sm mt-1">03211 270 230<br />+91 8001552363</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex shrink-0 items-center justify-center"><i className="fas fa-envelope"></i></div>
                                    <div>
                                        <p className="font-bold text-[#0f172a] text-sm uppercase">Email Address</p>
                                        <p className="text-slate-500 text-sm mt-1">sundarpur.rsbk@gmail.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-[#0f172a] mb-6 uppercase border-l-4 border-[#1e40af] pl-4">Our Location</h3>
                            <div className="h-64 rounded-3xl overflow-hidden border border-slate-200">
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

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
                        <h3 className="text-2xl font-bold text-[#0f172a] mb-8 uppercase tracking-tighter">Send us a Message</h3>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Your Full Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-500 text-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
                                    <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-500 text-sm" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                                    <input type="text" placeholder="+91 00000 00000" className="w-full bg-slate-50 border border-slate-200 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-500 text-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Subject</label>
                                    <select className="w-full bg-slate-50 border border-slate-200 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-500 text-sm appearance-none">
                                        <option>General Inquiry</option>
                                        <option>Admission Related</option>
                                        <option>Fee Related</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Your Message</label>
                                <textarea rows={5} placeholder="How can we help you?" className="w-full bg-slate-50 border border-slate-200 px-5 py-3 rounded-xl focus:outline-none focus:border-blue-500 text-sm"></textarea>
                            </div>
                            <button className="bg-[#1e40af] text-white font-bold px-10 py-4 rounded-xl hover:bg-[#0f172a] transition-all uppercase tracking-widest text-sm shadow-lg shadow-blue-200">Submit Message</button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contact;
