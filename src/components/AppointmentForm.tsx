import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  Ticket, 
  CheckCircle2, 
  Printer, 
  Trash2, 
  MapPin, 
  ChevronRight,
  Info
} from 'lucide-react';
import { Appointment, DentalService } from '../types';
import { CLINIC_META, SERVICES } from '../data';

interface AppointmentFormProps {
  initialServiceId?: string;
  appointments: Appointment[];
  onBookAppointment: (appointment: Omit<Appointment, 'id' | 'token' | 'createdAt' | 'status'>) => void;
  onCancelAppointment: (id: string) => void;
}

const AVAILABLE_SLOTS = [
  "10:15 AM", "11:00 AM", "11:45 AM", "12:30 PM", 
  "04:00 PM", "04:45 PM", "05:30 PM", "06:15 PM", "07:00 PM"
];

export default function AppointmentForm({ 
  initialServiceId = '', 
  appointments, 
  onBookAppointment, 
  onCancelAppointment 
}: AppointmentFormProps) {
  
  // Form states
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId || SERVICES[0].id);
  const [selectedDate, setSelectedDate] = useState(() => {
    // default to tomorrow's date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState(AVAILABLE_SLOTS[0]);
  const [symptoms, setSymptoms] = useState('');
  const [showSuccessSlip, setShowSuccessSlip] = useState<Appointment | null>(null);

  // Submit appointment
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) return;

    onBookAppointment({
      patientName,
      patientPhone,
      patientEmail: patientEmail || 'no-email@patna.dental',
      serviceId: selectedServiceId,
      date: selectedDate,
      timeSlot: selectedTime,
      notes: symptoms
    });

    // Reset inputs
    setPatientName('');
    setPatientPhone('');
    setPatientEmail('');
    setSymptoms('');
    
    // We can show the newly created appointment in a success slip!
    // Since the callback modifies root state, we'll fetch the latest appointment created
    // We will compute the simulated success slip locally to show immediately to the patient!
    const simulatedToken = 'KDP-' + Math.floor(1000 + Math.random() * 9000);
    const mockAppt: Appointment = {
      id: Math.random().toString(),
      token: simulatedToken,
      patientName,
      patientPhone,
      patientEmail: patientEmail || 'no-email@patna.dental',
      serviceId: selectedServiceId,
      date: selectedDate,
      timeSlot: selectedTime,
      notes: symptoms,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    setShowSuccessSlip(mockAppt);
  };

  const getServiceName = (id: string) => {
    return SERVICES.find(s => s.id === id)?.name || "General Consultation";
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Col Left: Appointment booking form (LGs: 7 columns) */}
      <div className="lg:col-span-7">
        
        {showSuccessSlip ? (
          /* Confirmation Slip Overlay */
          <div className="rounded-2xl border-2 border-brand-500 bg-white p-6 shadow-xl relative overflow-hidden animate-fade-in">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-400 to-brand-600"></div>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Ticket className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-gray-950 uppercase leading-none">Booking Receipt</h3>
                  <span className="text-4xs text-gray-400 font-mono">Krishna Dental Patna</span>
                </div>
              </div>
              
              <div className="text-right">
                <span className="text-2xs font-mono font-bold bg-brand-50 text-brand-700 px-3 py-1 rounded-lg">
                  {showSuccessSlip.token}
                </span>
                <p className="text-4xs text-gray-400 font-mono mt-1">Token ID</p>
              </div>
            </div>

            <div className="rounded-xl bg-brand-50/50 p-4 mb-6 border border-brand-100">
              <div className="flex items-center gap-2 mb-2 text-brand-800">
                <CheckCircle2 className="h-5 w-5 text-brand-600" />
                <span className="text-xs font-semibold">Appointment Provisionally Confirmed!</span>
              </div>
              <p className="text-2xs text-[#475569] leading-relaxed">
                Thank you, <strong>{showSuccessSlip.patientName}</strong>. Your checkup slot is secured. Present this digital ticket or SMS/Email code upon arrival at Kumhrar. No advance pay is required on this website.
              </p>
            </div>

            {/* Slip rows */}
            <div className="space-y-3.5 mb-6.5 font-sans">
              <div className="grid grid-cols-3 py-2 border-b border-gray-100">
                <span className="text-3xs font-mono font-bold uppercase tracking-wider text-gray-450">Patient name</span>
                <span className="col-span-2 text-2xs text-gray-800 font-medium">{showSuccessSlip.patientName}</span>
              </div>
              <div className="grid grid-cols-3 py-2 border-b border-gray-100">
                <span className="text-3xs font-mono font-bold uppercase tracking-wider text-gray-450">Contact</span>
                <span className="col-span-2 text-2xs text-gray-800 font-mono">{showSuccessSlip.patientPhone}</span>
              </div>
              <div className="grid grid-cols-3 py-2 border-b border-gray-100">
                <span className="text-3xs font-mono font-bold uppercase tracking-wider text-gray-450">Consult Service</span>
                <span className="col-span-2 text-2xs text-brand-800 font-semibold">{getServiceName(showSuccessSlip.serviceId)}</span>
              </div>
              <div className="grid grid-cols-3 py-2 border-b border-gray-100">
                <span className="text-3xs font-mono font-bold uppercase tracking-wider text-gray-450">Date & Time</span>
                <span className="col-span-2 text-2xs text-gray-800 font-semibold font-mono">
                  {showSuccessSlip.date} at {showSuccessSlip.timeSlot}
                </span>
              </div>
              {showSuccessSlip.notes && (
                <div className="grid grid-cols-3 py-2 border-b border-gray-100">
                  <span className="text-3xs font-mono font-bold uppercase tracking-wider text-gray-450">Symptoms/Notes</span>
                  <span className="col-span-2 text-2xs text-gray-600 italic">"{showSuccessSlip.notes}"</span>
                </div>
              )}
              <div className="grid grid-cols-3 py-2">
                <span className="text-3xs font-mono font-bold uppercase tracking-wider text-gray-450">Location</span>
                <span className="col-span-2 text-2xs text-gray-600 flex items-start gap-1">
                  <MapPin className="h-3.5 w-3.5 text-brand-600 shrink-0 mt-0.5" />
                  <span>Kriti Fuel, opposite H.P petrol pump, near Laddu Gopal Sweets, Kumhrar, Patna</span>
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="flex flex-1 items-center justify-center gap-1.8 rounded-xl border border-gray-200 py-2.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                <Printer className="h-4 w-4" />
                <span>Print Ticket</span>
              </button>
              <button
                onClick={() => setShowSuccessSlip(null)}
                className="flex flex-1 items-center justify-center rounded-xl bg-brand-600 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
              >
                <span>Book Another Consult</span>
              </button>
            </div>
          </div>
        ) : (
          /* The Form itself */
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
              Clinic Registration Portal
            </h3>
            <p className="text-3xs text-slate-400 mb-6 leading-relaxed">
              Book a guaranteed appointment with Dr. Rahul Kumar. No registration payment needed online; pay at receipt desk.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">
                    Patient Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-3.8 w-3.8 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g. Ramesh Chandra Pujari"
                      className="w-full rounded-xl border border-slate-200 bg-white pl-9.5 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">
                    Mobile Number (For Ticket SMS)
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-3.8 w-3.8 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="e.g. 082105 08110"
                      className="w-full rounded-xl border border-slate-200 bg-white pl-9.5 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">
                    Consult Type / Dental Service
                  </label>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">
                    Patient Email (Optional)
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-3.8 w-3.8 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      placeholder="e.g. name@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-white pl-9.5 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">
                    Appointment Date
                  </label>
                  <input
                    type="date"
                    required
                    value={selectedDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">
                    Preferred Booking Slot (Mon-Sat 10am-8:30pm)
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {AVAILABLE_SLOTS.slice(0, 6).map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`rounded-lg py-1.5 text-4xs font-mono font-semibold tracking-wider uppercase border transition-all ${
                          selectedTime === time 
                            ? 'bg-brand-500 text-white border-brand-500' 
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">
                  Describe symptoms, pain levels, or dental history
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-3.8 w-3.8 text-slate-400" />
                  <textarea
                    rows={3}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="e.g. Filling needed in molar, tooth aligner fitting check, teeth jewelry crystal placement check, or toothache severity..."
                    className="w-full rounded-xl border border-slate-200 bg-white pl-9.5 pr-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-1.8 rounded-xl bg-brand-500 py-3 text-xs font-semibold text-white shadow-md hover:bg-brand-600 transition-colors cursor-pointer"
              >
                <span>Confirm Patna Clinic Appointment slot</span>
                <ChevronRight className="h-4 w-4" />
              </button>

            </form>
          </div>
        )}

      </div>

      {/* Col Right: Active Slots & local list tracking (LGs: 5 columns) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Info panel */}
        <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-5">
          <div className="flex gap-2 text-brand-900 mb-2">
            <Info className="h-4.5 w-4.5 text-brand-600 shrink-0" />
            <h4 className="font-display font-bold text-xs uppercase">Important Notice</h4>
          </div>
          <ul className="space-y-1.5 text-3xs text-[#1e293b] leading-relaxed list-disc list-inside">
            <li>We adhere to supreme autoclave sterilization standards.</li>
            <li>Same-day emergency support is accommodated near Laddu Gopal Sweets.</li>
            <li>Consultations are absolutely free; treatment parameters are disclosed transparently before commencing.</li>
          </ul>
        </div>

        {/* Existing Booking Panel */}
        <div className="rounded-2xl border border-gray-150 bg-white p-5 shadow-2xs">
          <h3 className="font-display font-bold text-xs uppercase tracking-wider text-gray-450 mb-3 flex items-center justify-between">
            <span>My Active Registration Slips</span>
            <span className="font-mono text-3xs text-brand-600 lowercase">({appointments.length} active)</span>
          </h3>

          {appointments.length === 0 ? (
            <div className="text-center py-8 text-gray-450 border border-dashed border-gray-150 rounded-xl">
              <Ticket className="mx-auto h-8 w-8 text-gray-300 mb-1.5" />
              <p className="text-3xs font-mono uppercase tracking-wide">No local tickets active.</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Your bookings will appear here.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {appointments.map((appt) => (
                <div key={appt.id} className="rounded-xl border border-gray-150 p-4 transition-all hover:bg-gray-50/30">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-3xs font-mono font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                        {appt.token}
                      </span>
                      <h4 className="font-display font-bold text-2xs mt-1 text-gray-900 leading-tight">
                        {appt.patientName}
                      </h4>
                    </div>
                    <button
                      onClick={() => onCancelAppointment(appt.id)}
                      className="p-1 rounded-md text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                      title="Cancel Provision"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-1 text-3xs text-gray-550 leading-tight">
                    <p>
                      <strong>Service:</strong> <span className="text-brand-800">{getServiceName(appt.serviceId)}</span>
                    </p>
                    <p>
                      <strong>Schedule:</strong> {appt.date} at {appt.timeSlot}
                    </p>
                    <p>
                      <strong>Mobile:</strong> {appt.patientPhone}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-2.5 border-t border-gray-50 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-4xs font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Confirmed
                    </span>
                    <button
                      onClick={() => setShowSuccessSlip(appt)}
                      className="text-4xs text-brand-600 font-bold hover:underline"
                    >
                      View Ticket
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
