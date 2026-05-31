import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Sparkles, 
  Award, 
  ShieldCheck, 
  Clock, 
  Star, 
  Calendar, 
  ArrowRight, 
  ExternalLink,
  CheckCircle2,
  ThumbsUp,
  X,
  Stethoscope,
  ChevronRight
} from 'lucide-react';
import { Appointment, CustomerReview } from './types';
import { CLINIC_META, SERVICES, REVIEWS, SHORT_HIGHLIGHTS } from './data';
import Navbar from './components/Navbar';
import ServiceCard from './components/ServiceCard';
import ReviewSection from './components/ReviewSection';
import AppointmentForm from './components/AppointmentForm';
import AiAssistant from './components/AiAssistant';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [localReviews, setLocalReviews] = useState<CustomerReview[]>(REVIEWS);
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load appointments from localStorage on start
  useEffect(() => {
    try {
      const stored = localStorage.getItem('krishna_appointments');
      if (stored) {
        setAppointments(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not read local bookings:", e);
    }
  }, []);

  // Save appointments to localStorage on change
  const saveAppointments = (newAppts: Appointment[]) => {
    setAppointments(newAppts);
    try {
      localStorage.setItem('krishna_appointments', JSON.stringify(newAppts));
    } catch (e) {
      console.warn("Could not write local bookings:", e);
    }
  };

  const handleBookAppointment = (apptData: Omit<Appointment, 'id' | 'token' | 'createdAt' | 'status'>) => {
    const generatedToken = 'KDP-' + Math.floor(1000 + Math.random() * 9000);
    const newAppt: Appointment = {
      ...apptData,
      id: Math.random().toString(),
      token: generatedToken,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    saveAppointments([...appointments, newAppt]);
  };

  const handleCancelAppointment = (id: string) => {
    const fresh = appointments.filter(a => a.id !== id);
    saveAppointments(fresh);
  };

  const handleAddReview = (newReview: Omit<CustomerReview, 'id' | 'timeAgo'>) => {
    const rev: CustomerReview = {
      ...newReview,
      id: Math.random().toString(),
      timeAgo: 'Just now'
    };
    setLocalReviews(prev => [rev, ...prev]);
  };

  const triggerBookFlow = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setActiveSection('book');
    
    // Scroll directly to dynamic registration board
    document.getElementById('booking-portal')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getServiceName = (id: string) => {
    return SERVICES.find(s => s.id === id)?.name || "General Consultation";
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 antialiased flex flex-col font-sans">
      
      {/* Dynamic Announcement Banner - Teeth Jewellery Alert  */}
      <div className="bg-brand-950 text-white py-2 px-4 text-center text-4xs sm:text-2xs font-medium font-sans border-b border-brand-850 flex items-center justify-center gap-1.5 flex-wrap">
        <span className="inline-flex items-center rounded bg-brand-500/20 px-1.5 py-0.5 text-4xs font-bold text-brand-300 tracking-wider uppercase">
          New May 2026 Treatment
        </span>
        <span>Elevate your smile with Teeth Jewellery 💫 Pain-free Swarovski placement now active!</span>
        <button 
          onClick={() => triggerBookFlow('teeth-jewellery')}
          className="text-brand-300 font-bold hover:underline inline-flex items-center gap-1 ml-1 cursor-pointer"
        >
          <span>Claim Slot</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Styled Dental Navbar */}
      <Navbar 
        onNavigate={handleNavigate}
        activeSection={activeSection}
        onOpenBookingHistory={() => setIsHistoryOpen(true)}
        bookingCount={appointments.length}
      />

      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-100/40 via-slate-100 to-slate-100 py-11 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Hero Left Info */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.2 py-1.2 text-3xs font-semibold text-slate-800 border border-slate-200">
                <ShieldCheck className="h-4 w-4 text-brand-500" />
                <span>Dr. Rahul Kumar • Patna's Premier Dental Hospital</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                A Complete Family <br className="hidden sm:block" />
                <span className="text-brand-500">
                  Dental Care Experience
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl font-sans">
                Krishna Dental Patna offers advanced clinical standards, painless root canals, orthodontic clear alignments, and dazzling teeth jewellery in Kumhrar, Patna. Empathic care engineered for the entire family's comfort.
              </p>

              {/* Quick Quote carousel summary representation */}
              <div className="border border-slate-200 rounded-2xl bg-white p-4.5 max-w-lg shadow-sm">
                <p className="text-4xs font-mono font-bold tracking-widest text-[#94a3b8] uppercase mb-2">Patient Feedback Verdict</p>
                <div className="space-y-2">
                  {SHORT_HIGHLIGHTS.slice(0, 2).map((highlight, index) => (
                    <div key={index} className="flex items-start gap-1.8 text-2xs text-slate-650 leading-tight">
                      <Star className="h-3.8 w-3.8 fill-amber-500 text-amber-500 shrink-0 mt-0.5" />
                      <p className="italic">"{highlight}"</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Rows */}
              <div className="flex flex-col xs:flex-row gap-3">
                <button
                  onClick={() => triggerBookFlow('smile-aligners')}
                  className="rounded-xl bg-brand-500 px-6 py-3.2 text-xs font-semibold text-white shadow-md transition-all hover:bg-brand-600 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book Free Consult / Checkup</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`tel:${CLINIC_META.phone.replace(/\s+/g, '')}`}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3.2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 inline-flex items-center justify-center gap-1.8"
                >
                  <Phone className="h-4 w-4 text-brand-500" />
                  <span>Call {CLINIC_META.phone}</span>
                </a>
              </div>

            </div>

            {/* Hero Right Bento Grid Highlights */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              
              {/* Google maps star card */}
              <div className="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-4xs font-mono text-slate-400 uppercase tracking-wider block mb-1">Clinic Reputation</span>
                  <div className="flex items-center gap-1">
                    <span className="font-display text-3xl font-extrabold text-slate-900">4.8</span>
                    <div className="flex text-amber-500">
                      {[1,2,3,4,5].map(s => <Star key={s} className="h-4 w-4 fill-current shrink-0" />)}
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-3xs text-slate-600 font-semibold leading-tight">581+ Patient Reviews</p>
                  <p className="text-4xs text-slate-400 font-mono leading-none mt-1">Kumhrar Google Verified</p>
                </div>
              </div>

              {/* Working hours quick bento card */}
              <div className="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-4xs font-mono text-slate-400 uppercase tracking-wider block mb-1">Appointment Hours</span>
                  <div className="flex items-center gap-1.5 text-slate-800">
                    <Clock className="h-5 w-5 shrink-0 text-brand-500" />
                    <span className="font-display font-bold text-xs uppercase">Open Daily</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-3xs text-slate-600 leading-tight">10:00 AM - 08:30 PM <br /><span className="text-4xs text-amber-600">(Monday to Saturday)</span></p>
                  <p className="text-4xs text-slate-500 font-mono leading-none mt-1">Sundays half day</p>
                </div>
              </div>

              {/* Clinic Address & Landmark Card */}
              <div className="col-span-2 rounded-2xl border border-slate-200 bg-slate-900 text-white p-5 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-15">
                  <MapPin className="h-20 w-20 text-white" />
                </div>
                <div className="relative z-10">
                  <span className="text-4xs font-mono text-slate-400 uppercase tracking-wider block mb-1">Clinic Address & Location</span>
                  <p className="text-2xs sm:text-xs font-semibold leading-relaxed max-w-sm">
                    Kriti Fuel, Kankarbagh Road, opposite H.P petrol pump, near Laddu Gopal Sweets, Kumhrar, Patna, Bihar 800026
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 pt-3 border-t border-slate-800">
                    <span className="text-4xs font-mono text-slate-400">{CLINIC_META.plusCode}</span>
                    <a
                      href="https://maps.google.com/?q=Krishna+Dental+Patna+near+Kumhrar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-4xs font-bold text-brand-300 hover:underline"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Floating AI Agent Promotion widget */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-1/2 flex justify-center z-20">
          <button 
            onClick={() => handleNavigate('ai-assistant')}
            className="flex items-center gap-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-3xs sm:text-2xs font-bold px-4 py-2 shadow-lg hover:-translate-y-0.5 transition-all outline-none ring-4 ring-white cursor-pointer"
          >
            <Sparkles className="h-4.5 w-4.5 text-brand-300 animate-pulse" />
            <span>Consult Dr. Rahul's Dental AI Checker First</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

      </section>

      {/* Main Services Module */}
      <section id="services" className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-4xs font-mono font-bold tracking-widest text-brand-500 uppercase block mb-1.5">Family Dental Solutions</span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Our Professional Treatments</h2>
            <div className="h-0.5 w-12 bg-brand-500 mx-auto mt-3 rounded-full"></div>
            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
              Equipped with modern electronic apex locators, painless rotary RCT, custom 3D aligner setup and safe diamond crystals. Each service maintains ultimate clinical hygiene.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv) => (
              <ServiceCard 
                key={srv.id} 
                service={srv} 
                onBook={triggerBookFlow} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* Meet the Dentist Section & Clinic Quality */}
      <section id="team" className="py-16 bg-slate-100 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Visual Column */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-slate-200 to-slate-300 opacity-20 blur-lg transition duration-500 group-hover:opacity-30"></div>
              
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4 mb-4.5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-850 font-display text-2xl font-bold">
                    DR
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-slate-900 leading-none">Dr. Rahul Kumar</h4>
                    <span className="text-3xs font-mono text-slate-400 mt-1 block">Lead Endodontist & Smile Specialist</span>
                  </div>
                </div>

                <p className="text-2xs text-slate-650 leading-relaxed mb-4">
                  "I was genuinely impressed by both the clinical standards and the patient-centric approach maintained there. Dr. Rahul sets an exemplary benchmark for comprehensive dental care delivered with absolute perfection."
                </p>
                <div className="flex items-center justify-between pt-4.5 border-t border-slate-150">
                  <div className="flex items-center gap-1">
                    <Award className="h-4 w-4 text-brand-500" />
                    <span className="text-3xs font-semibold text-slate-700">ISO Sterilized Practice</span>
                  </div>
                  <span className="text-3xs font-mono font-medium text-slate-400">Kumhrar Local Guide review</span>
                </div>
              </div>
              
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm flex gap-3 items-start">
                <CheckCircle2 className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-display text-3xs font-bold uppercase tracking-wider text-slate-800">Dr. Rahul's Clinical Autoclave Protocol</h5>
                  <p className="text-3xs text-slate-600 mt-1 leading-normal">
                    Every instrument undergoes a strict 4-step sterilization cycle: chemical disinfection, ultrasonic cleaning, pouching, and high-pressure steam vacuum autoclave serialization before touching any patient.
                  </p>
                </div>
              </div>
            </div>

            {/* Biography Left Column */}
            <div className="space-y-6">
              <span className="text-4xs font-mono font-bold tracking-widest text-brand-500 uppercase block mb-1">Our Leading Practitioner</span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Empathic, Patient-Centric & Precise Dental Surgery in Patna
              </h2>
              <div className="h-0.5 w-12 bg-brand-500 rounded-full"></div>
              
              <p className="text-xs text-slate-500 leading-relaxed">
                At Krishna Dental Patna, we believe dental treatments shouldn't be associated with anxiety or immense fear. Dr. Rahul Kumar and the medical support team follow a gentle, step-by-step explanatory communication style that calms our patients instantly.
              </p>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 font-bold font-mono text-3xs">1</div>
                  <div>
                    <h4 className="font-display font-semibold text-xs text-slate-800 leading-tight">Advanced Digital Diagnostics</h4>
                    <p className="text-3xs text-slate-500 leading-normal">Zero-radiation specialized dental cams and apex indicators clarify tooth structure with high fidelity before drilling.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 font-bold font-mono text-3xs">2</div>
                  <div>
                    <h4 className="font-display font-semibold text-xs text-slate-800 leading-tight">Comfortable local anesthesia</h4>
                    <p className="text-3xs text-slate-500 leading-normal">Highly precise localized target application so cavity fillings and rotaries are practically painless.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 font-bold font-mono text-3xs">3</div>
                  <div>
                    <h4 className="font-display font-semibold text-xs text-slate-800 leading-tight">Transparent Family Pricing</h4>
                    <p className="text-3xs text-slate-500 leading-normal">Honest pricing without hidden instrument charges or surprise consultations. True value for greater Patna families.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Patient Reviews Section */}
      <section id="reviews" className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-4xs font-mono font-bold tracking-widest text-brand-500 uppercase block mb-1.5">Map testimonials</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Verified Patient Experiences</h2>
            <div className="h-0.5 w-12 bg-brand-500 mx-auto mt-3 rounded-full"></div>
            <p className="text-xs text-slate-500 mt-3 leading-relaxed font-sans">
              We maintain an overall rating of 4.8 stars. Read actual feedback from people in Bihar who had fillings, custom aligners, or teeth gems.
            </p>
          </div>

          <ReviewSection 
            localReviews={localReviews} 
            onAddReview={handleAddReview} 
          />

        </div>
      </section>

      {/* Registration Section (Seat Booking) */}
      <section id="book" className="py-16 bg-slate-100 border-b border-slate-200">
        <div id="booking-portal" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-4xs font-mono font-bold tracking-widest text-brand-500 uppercase block mb-1.5">Guaranteed Slots</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Online Checkup Registration</h2>
            <div className="h-0.5 w-12 bg-brand-500 mx-auto mt-3 rounded-full"></div>
            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
              Verify your details, select a date, and download a ticket. Our reception coordinates on phone call within 30 minutes of booking.
            </p>
          </div>

          <AppointmentForm 
            initialServiceId={selectedServiceId}
            appointments={appointments}
            onBookAppointment={handleBookAppointment}
            onCancelAppointment={handleCancelAppointment}
          />

        </div>
      </section>

      {/* AI Assistant Consultation Section */}
      <section id="ai-assistant" className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-4xs font-mono font-bold tracking-widest text-brand-500 uppercase block mb-1.5">Smart Consultation</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Interactive AI Dental Consultant</h2>
            <div className="h-0.5 w-12 bg-brand-500 mx-auto mt-3 rounded-full"></div>
            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
              Have questions about teeth jewellery pricing, composite white filling durability, clear orthodontic aligner fitting times, or clinical hygiene norms? Chat with Dr. Rahul's smart AI chatbot today!
            </p>
          </div>

          <AiAssistant onQuickSelectService={triggerBookFlow} />

        </div>
      </section>

      {/* Operating Hours & Location Section */}
      <section id="about" className="py-16 bg-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Map visual card or outline */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-display text-base font-bold text-slate-900 mb-3 flex items-center gap-1.5">
                <MapPin className="h-4.5 w-4.5 text-slate-600 shrink-0" />
                <span>Our Patna Clinic Landmark Location</span>
              </h3>
              <p className="text-3xs text-slate-500 mb-4 font-sans leading-relaxed">
                We are situated right next to the landmark Kangkar Bagh / Kumhrar intersection, facing Kriti Fuel on the main Kangkar Bagh Road, opposite the H.P Petrol pump. Perfect parking options.
              </p>
              
              {/* High quality mock detailed maps card */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between h-64 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-50/10 flex items-center justify-center pointer-events-none">
                  {/* Subtle Grid Design Pattern representing map layout */}
                  <div className="w-full h-full opacity-10 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:16px_16px]"></div>
                </div>
                
                <div className="relative z-10">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2.2 py-0.5 text-4xs font-semibold text-slate-800 mb-2 border border-slate-200">
                    Kumhrar, Patna Coordinates
                  </span>
                  <p className="text-xs font-bold text-slate-900 leading-tight">J52J+9C Patna, Bihar</p>
                  <p className="text-3xs text-slate-500 leading-tight mt-1">Kriti Fuel Building, Main Road</p>
                </div>

                <div className="relative z-10 space-y-1 bg-white p-3.5 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-1.5 text-3xs font-medium text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-brand-500 shrink-0"></span>
                    <span>Opposite HP Petrol Pump</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-3xs font-medium text-slate-700">
                    <span className="h-2 w-2 rounded-full bg-brand-500 shrink-0"></span>
                    <span>Near Laddu Gopal Sweets</span>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=Kriti+Fuel+Kankarbagh+Patna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-500 py-2.2 text-3xs font-bold text-white transition-opacity hover:opacity-90 mt-2 cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Launch Google Navigation Client</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Operating timetable list card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-display text-base font-bold text-slate-900 mb-3 flex items-center gap-1.5">
                <Clock className="h-4.5 w-4.5 text-slate-600 shrink-0" />
                <span>Extended Weekly Consultation Hours</span>
              </h3>
              <p className="text-3xs text-slate-500 mb-4 leading-relaxed font-sans">
                Dr. Rahul Kumar is available for personal chairside consultations according to the schedule below. Please register beforehand to ensure zero queue waiting times.
              </p>

              <div className="space-y-2">
                {CLINIC_META.hours.weekly.map((dayRow, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-100 font-sans text-xs">
                    <span className="font-medium text-slate-800">{dayRow.day}</span>
                    <span className={`font-mono text-2xs ${dayRow.closed ? 'text-red-500 font-bold' : 'text-slate-600 font-semibold'}`}>
                      {dayRow.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Clinic Footer */}
      <footer className="mt-auto bg-brand-950 text-[#cbd5e1] border-t border-brand-900 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div>
              <div className="flex items-center space-x-2.5 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white font-display text-sm font-bold">
                  K
                </div>
                <span className="font-display text-sm font-bold tracking-tight text-white uppercase">
                  KRISHNA DENTAL PATNA
                </span>
              </div>
              <p className="text-3xs text-brand-300 leading-relaxed max-w-xs font-sans">
                A Complete Family Dental Clinic under Dr. Rahul Kumar. Dedicated to bringing exceptional, modern dental therapies, sterilization, and smiling aligners to the Bihar community.
              </p>
            </div>

            <div className="space-y-2 text-3xs font-sans">
              <h4 className="font-display text-2xs font-bold uppercase tracking-wider text-white">Contact & Quick Support</h4>
              <p className="flex items-start gap-1.5 leading-relaxed">
                <MapPin className="h-4 w-4 shrink-0 text-brand-400 mt-0.5" />
                <span>Kriti Fuel, Kankarbagh Road, opp. HP petrol pump, Kumhrar, Patna, Bihar 800026</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="h-3.8 w-3.8 text-brand-400 shrink-0" />
                <a href={`tel:${CLINIC_META.phone.replace(/\s+/g, '')}`} className="hover:underline">
                  {CLINIC_META.phone}
                </a>
              </p>
            </div>

            <div className="space-y-2 text-3xs font-mono text-brand-300 leading-normal">
              <h4 className="font-display text-2xs font-bold uppercase tracking-wider text-white">Portal Certification</h4>
              <p>© 2026 Krishna Dental Patna. All clinical privileges reserved under medical registrations.</p>
              <p className="text-[10px] italic">"Good environment, helpful staff & quality service @Justified Price."</p>
            </div>

          </div>
        </div>
      </footer>

      {/* Appointment History Modal / Slips drawer */}
      {isHistoryOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-gray-150 flex flex-col max-h-[90vh]">
            
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-1.8 text-gray-950">
                <Calendar className="h-5 w-5 text-brand-600" />
                <h3 className="font-display font-bold text-xs uppercase">My Registration History & Slips</h3>
              </div>
              <button 
                onClick={() => setIsHistoryOpen(false)}
                className="p-1 rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                title="Dismiss"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto flex-grow space-y-3 pr-1 py-1">
              {appointments.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Calendar className="h-10 w-10 mx-auto text-gray-300 mb-2" />
                  <p className="text-xs font-mono uppercase tracking-wide">No local slips found.</p>
                  <p className="text-[10px] text-gray-400 mt-1">Register a checkup slot to generate a receipt code.</p>
                </div>
              ) : (
                appointments.map((appt) => (
                  <div key={appt.id} className="rounded-xl border border-gray-150 p-4 bg-gray-50/55 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-4xs font-mono font-bold bg-brand-100 text-brand-800 px-2 py-0.5 rounded">
                          {appt.token}
                        </span>
                        <h4 className="font-display font-semibold text-2xs mt-1 text-gray-900">{appt.patientName}</h4>
                      </div>
                      <button
                        onClick={() => handleCancelAppointment(appt.id)}
                        className="text-red-500 hover:text-red-600 p-1 rounded hover:bg-red-50 text-4xs font-bold"
                      >
                        Cancel Booking
                      </button>
                    </div>

                    <div className="space-y-1 text-4xs font-mono text-gray-500 mt-2">
                      <p><strong>Service:</strong> {getServiceName(appt.serviceId)}</p>
                      <p><strong>Date & Time:</strong> {appt.date} at {appt.timeSlot}</p>
                      <p><strong>Contact phone:</strong> {appt.patientPhone}</p>
                    </div>

                    <div className="mt-3.5 pt-2 flex items-center justify-between border-t border-gray-100">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Provision Confirmed</span>
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end shrink-0">
              <button
                onClick={() => setIsHistoryOpen(false)}
                className="rounded-lg bg-gray-900 px-4 py-2 text-2xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                Close History
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
