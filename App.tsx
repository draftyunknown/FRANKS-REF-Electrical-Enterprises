
import React, { useState, useEffect } from 'react';
import { EnergySavingsCalculator } from './components/Calculator';
import { AIChatAssistant } from './components/AIChatAssistant';

const Navbar: React.FC = () => (
  <nav className="fixed top-0 w-full z-50 glass">
    <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-sky-600 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-sky-200 ring-2 ring-sky-100">F</div>
        <div className="flex flex-col">
          <span className="font-extrabold text-xl leading-none tracking-tight text-slate-900">FRANKS <span className="text-sky-600">REF</span></span>
          <span className="text-[10px] font-bold text-slate-400 tracking-[0.25em] uppercase mt-0.5">Electrical Enterprises</span>
        </div>
      </div>
      <div className="hidden lg:flex items-center gap-10 font-semibold text-slate-600">
        <a href="#services" className="hover:text-sky-600 transition-all text-xs uppercase tracking-[0.2em]">Capabilities</a>
        <a href="#calculator" className="hover:text-sky-600 transition-all text-xs uppercase tracking-[0.2em]">Energy Tech</a>
        <a href="#gallery" className="hover:text-sky-600 transition-all text-xs uppercase tracking-[0.2em]">Portfolio</a>
        <a href="#contact" className="bg-slate-900 text-white px-8 py-3.5 rounded-xl hover:bg-sky-600 transition-all shadow-xl active:scale-95 text-xs uppercase tracking-widest font-black">Book Site Visit</a>
      </div>
      <button className="lg:hidden p-2 text-slate-600">
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 8h16M4 16h16"></path></svg>
      </button>
    </div>
  </nav>
);

const ServicePreview3D: React.FC<{ title: string; desc: string; icon: string }> = ({ title, desc, icon }) => (
  <div className="group relative p-10 rounded-[40px] bg-white border border-slate-100 overflow-hidden transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(14,165,233,0.15)] hover:-translate-y-4">
    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-sky-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    <div className="relative z-10">
      <div className="w-20 h-20 mb-8 rounded-3xl bg-slate-50 flex items-center justify-center text-4xl group-hover:bg-sky-600 group-hover:text-white transition-all duration-500 group-hover:rotate-[10deg]">
        {icon}
      </div>
      <h3 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-tighter">{title}</h3>
      <p className="text-slate-500 leading-relaxed font-light mb-8">{desc}</p>
      <div className="flex items-center gap-2 text-sky-600 font-bold text-sm group-hover:translate-x-2 transition-transform">
        EXPLORE MODULE <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
      </div>
    </div>
    {/* Animated background shape */}
    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sky-50 rounded-full blur-3xl group-hover:bg-sky-200 transition-colors"></div>
  </div>
);

const App: React.FC = () => {
  const [bookingStep, setBookingStep] = useState(1);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Futuristic Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-40 overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full hero-gradient pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 py-2 px-5 bg-white shadow-sm border border-slate-100 rounded-full text-xs font-black tracking-widest uppercase mb-10 text-slate-500">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              Engineering Nairobi's Infrastructure
            </div>
            <h1 className="text-6xl lg:text-[92px] font-black leading-[0.9] text-slate-900 tracking-tighter mb-10">
              Cooling <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-sky-400">Intelligent</span> <br/> Spaces.
            </h1>
            <p className="text-xl text-slate-500 max-w-xl mb-12 font-light leading-relaxed">
              We deploy advanced thermodynamic cycles and power stability engineering at Salama House and beyond.
            </p>
            <div className="flex flex-wrap gap-6">
              <a href="#contact" className="group bg-sky-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-sky-700 transition-all shadow-2xl shadow-sky-200 flex items-center gap-3">
                START PROJECT
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
              </a>
              <div className="flex items-center gap-4 px-6 border-l-2 border-slate-100">
                <div className="font-black text-2xl text-slate-900">0722 844915</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">24/7 Response</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-square rounded-[80px] overflow-hidden shadow-3xl animate-float">
              <img src="https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Engineering" />
              <div className="absolute inset-0 bg-sky-900/10 mix-blend-overlay"></div>
            </div>
            {/* Float Cards */}
            <div className="absolute -top-10 -right-10 glass p-6 rounded-3xl shadow-2xl border border-white/50 animate-pulse">
              <div className="text-sky-600 font-black text-3xl">4.9★</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase">Top Rated Nairobi</div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability Modules */}
      <section id="services" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-24">
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-8 tracking-tighter uppercase">Integrated <br/>Engineering Modules</h2>
            <div className="w-20 h-1.5 bg-sky-600"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <ServicePreview3D icon="🧊" title="Cryo-Systems" desc="Commercial grade cold rooms with remote thermal monitoring via IoT integration." />
            <ServicePreview3D icon="⚡" title="Power Integrity" desc="Phase-balanced electrical distributions and surge suppression for high-voltage industrial gear." />
            <ServicePreview3D icon="🌀" title="Airflow Logic" desc="VAV and precision HVAC systems for data centers and hospitality blocks." />
          </div>
        </div>
      </section>

      {/* Advanced Tech Calculator */}
      <section id="calculator" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-950 rounded-[64px] overflow-hidden relative shadow-3xl">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(14,165,233,0.15),transparent)]"></div>
            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center p-12 lg:p-24">
              <div>
                <span className="text-sky-400 font-black tracking-widest text-xs uppercase mb-6 block">Algorithm Driven Savings</span>
                <h2 className="text-5xl lg:text-7xl font-black text-white mb-10 tracking-tighter leading-none">Optimize Your <br/> Utility Flow.</h2>
                <p className="text-slate-400 text-xl font-light leading-relaxed mb-12">
                  Our energy audit tool estimates your KSh reduction based on thermodynamic efficiency gains from Franks servicing.
                </p>
                <div className="space-y-6">
                  {['Real-time Usage Tracking', 'Thermal Loss Prediction', 'Harmonic Distortion Filter'].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 text-white font-bold">
                      <div className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center text-[10px]">✓</div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <EnergySavingsCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio: The Grid */}
      <section id="gallery" className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-20">
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">Deployed Projects</h2>
          <div className="hidden md:block text-slate-400 font-bold uppercase text-xs tracking-widest">Nairobi CBD Area</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 group relative aspect-[21/9] rounded-[48px] overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" alt="Industrial" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 p-10 flex flex-col justify-end">
              <span className="text-sky-500 font-bold text-xs uppercase tracking-widest mb-4">Engineering Phase 4</span>
              <h4 className="text-white text-3xl font-black">Centralized Chiller Plant</h4>
            </div>
          </div>
          <div className="md:col-span-4 group relative rounded-[48px] overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1565515267651-75fb83ef7308?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" alt="Electrical" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 p-10 flex flex-col justify-end">
              <span className="text-amber-500 font-bold text-xs uppercase tracking-widest mb-4">Electrical Grid</span>
              <h4 className="text-white text-2xl font-black">Switchgear Installation</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Portal */}
      <section id="contact" className="py-32 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-12 lg:p-20 rounded-[64px] shadow-3xl border border-slate-100">
            <div className="flex gap-4 mb-16">
              {[1, 2, 3].map(step => (
                <div key={step} className={`h-2 flex-1 rounded-full transition-all duration-500 ${bookingStep >= step ? 'bg-sky-600' : 'bg-slate-100'}`}></div>
              ))}
            </div>
            
            {bookingStep === 1 && (
              <div className="animate-fade-in">
                <h3 className="text-3xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Choose Service Module</h3>
                <p className="text-slate-500 mb-10">Select the primary engineering category for your request.</p>
                <div className="grid grid-cols-2 gap-4">
                  {['Refrigeration', 'Electrical', 'AC / HVAC', 'Maintenance'].map(s => (
                    <button key={s} onClick={() => setBookingStep(2)} className="p-6 rounded-2xl border-2 border-slate-100 text-left hover:border-sky-600 hover:bg-sky-50 transition-all font-bold text-slate-800">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {bookingStep === 2 && (
              <div className="animate-fade-in">
                <h3 className="text-3xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Project Details</h3>
                <div className="space-y-6">
                  <input type="text" placeholder="Site Location (e.g. Upper Hill)" className="w-full bg-slate-50 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-sky-600 border border-slate-100" />
                  <textarea placeholder="Describe technical requirements..." className="w-full bg-slate-50 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-sky-600 border border-slate-100 h-32"></textarea>
                  <button onClick={() => setBookingStep(3)} className="w-full bg-sky-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-sky-700 transition-all">Proceed to Schedule</button>
                </div>
              </div>
            )}

            {bookingStep === 3 && (
              <div className="text-center animate-fade-in">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-8">✓</div>
                <h3 className="text-3xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Ready for Site Visit</h3>
                <p className="text-slate-500 mb-10">Our technician will verify your details and call within 15 minutes.</p>
                <button onClick={() => setBookingStep(1)} className="text-sky-600 font-bold hover:underline">Reset Form</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer: Industrial End */}
      <footer className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white font-black">F</div>
                <span className="font-black text-2xl tracking-tighter uppercase">Franks Enterprises LTD</span>
              </div>
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-md">
                Certified mechanical and electrical engineers specialized in industrial cooling systems and grid-stability solutions.
              </p>
            </div>
            <div>
              <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-8">Branch Office</h5>
              <p className="text-slate-500 text-sm leading-relaxed">
                Salama House, Junction <br/>
                Mama Ngina & Wabera St <br/>
                Nairobi, Kenya
              </p>
            </div>
            <div>
              <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-8">Contact Node</h5>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">info@franksaircons.com</p>
              <p className="text-sky-600 font-black text-lg">0722 844915</p>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <div>© {new Date().getFullYear()} Franks Refrigeration & Electrical. All Engineering Systems Protected.</div>
            <div className="flex gap-10">
              <a href="#" className="hover:text-sky-600">Compliance</a>
              <a href="#" className="hover:text-sky-600">Accessibility</a>
              <a href="#" className="hover:text-sky-600">KRA-Tax</a>
            </div>
          </div>
        </div>
      </footer>

      <AIChatAssistant />
    </div>
  );
};

export default App;
