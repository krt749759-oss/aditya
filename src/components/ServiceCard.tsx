import React from 'react';
import { 
  Sparkles, 
  Gem, 
  ShieldAlert, 
  Layers, 
  Activity, 
  Smile, 
  HeartHandshake, 
  Clock, 
  Coins, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { DentalService } from '../types';

interface ServiceCardProps {
  service: DentalService;
  onBook: (serviceId: string) => void;
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Sparkles: Sparkles,
  Gem: Gem,
  ShieldAlert: ShieldAlert,
  Layers: Layers,
  Activity: Activity,
  Smile: Smile,
  HeartHandshake: HeartHandshake
};

export default function ServiceCard({ service, onBook }: ServiceCardProps) {
  const IconComponent = iconMap[service.iconName] || Smile;

  return (
    <div className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 hover:shadow-md ${
      service.popular ? 'border-brand-500 ring-1 ring-brand-500/10' : 'border-slate-200'
    }`}>
      
      {/* Decorative Popular Banner */}
      {service.popular && (
        <span className="absolute top-0 right-0 rounded-bl-xl bg-brand-500 px-3 py-1 font-display text-4xs font-bold uppercase tracking-wider text-white">
          Popular
        </span>
      )}

      <div>
        {/* Icon & Category */}
        <div className="flex items-center justify-between mb-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            service.popular ? 'bg-brand-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
          }`}>
            <IconComponent className="h-5.5 w-5.5" />
          </div>
          <span className="text-3xs font-mono font-semibold tracking-wider text-slate-400 capitalize bg-slate-100 px-2.2 py-1 rounded-md">
            {service.category}
          </span>
        </div>

        {/* Title & Description */}
        <div className="mb-4">
          <h3 className="font-display text-base font-bold text-slate-900 mb-1.5 flex items-center gap-1.5 flex-wrap">
            {service.name}
            {service.hindiName && (
              <span className="text-2xs font-normal text-slate-400 font-sans">({service.hindiName})</span>
            )}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Benefits bullets */}
        <div className="space-y-2 mb-6">
          <p className="text-4xs font-mono font-bold tracking-widest text-[#94a3b8] uppercase">Clinical Highlights</p>
          <ul className="space-y-1.5">
            {service.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-2 text-2xs text-slate-600 leading-tight">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-500 shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Meta & Booking Trigger */}
      <div className="mt-auto pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1.2 font-mono text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span className="text-2xs">{service.duration}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-800 font-bold font-mono">
            <Coins className="h-3.8 w-3.8 text-brand-500 shrink-0" />
            <span className="text-[11px] sm:text-xs">{service.priceEstimate}</span>
          </div>
        </div>

        <button
          onClick={() => onBook(service.id)}
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all duration-150 ${
            service.popular 
              ? 'bg-brand-500 text-white hover:bg-brand-600 shadow-sm' 
              : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <span>Book Free Consult</span>
          <ArrowRight className="h-3.8 w-3.8" />
        </button>
      </div>

    </div>
  );
}
