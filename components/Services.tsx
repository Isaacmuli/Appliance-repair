import React from 'react';
import { Zap, Snowflake, Flame, Wind, Tv, Gauge } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 'washing-machine',
    title: 'Washing Machine Repair',
    description: 'Expert repair for automatic and semi-automatic washers. Drum issues, drainage faults, and electrical errors.',
    icon: Gauge
  },
  {
    id: 'fridge',
    title: 'Refrigerator & Freezer',
    description: 'Fixing cooling issues, compressor faults, and gas refills. We service all major brands including LG and Samsung.',
    icon: Snowflake
  },
  {
    id: 'cooker',
    title: 'Gas Cooker & Oven',
    description: 'Safe installation and repair of gas leaks, burner issues, and ignition faults. Certified gas safety checks.',
    icon: Flame
  },
  {
    id: 'ac',
    title: 'Air Conditioner (AC)',
    description: 'AC maintenance, servicing, and repair. Filter cleaning, gas topping, and electrical diagnostics.',
    icon: Wind
  },
  {
    id: 'tv',
    title: 'TV Repair',
    description: 'Diagnostics and repair for LED, LCD, and Smart TVs. Screen backlight issues, power boards, and sound.',
    icon: Tv
  },
  {
    id: 'electrical',
    title: 'General Electrical',
    description: 'Servicing household electrical appliances with safety-first procedures and genuine spare parts.',
    icon: Zap
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Our Services</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Complete Appliance Care
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            We understand that broken appliances disrupt your life. Our team provides fast, accurate diagnostics and long-term fixes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="relative group bg-slate-50 p-8 rounded-2xl hover:bg-blue-50 transition-colors duration-300 border border-slate-100 hover:border-blue-100">
              <div className="absolute top-8 right-8 text-blue-100 group-hover:text-blue-200 transition-colors">
                <service.icon size={64} strokeWidth={1} />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;