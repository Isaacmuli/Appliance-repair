import React from 'react';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import Button from './Button';
import { CONTACT_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-32 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              Fast Response in Kampala
            </div>
            
            {/* H1 Aligned with Search Query */}
            <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl lg:leading-tight">
              Professional Appliance Repair Services
            </h1>
            
            <p className="mt-4 text-lg text-slate-600 sm:mt-5 sm:max-w-xl sm:mx-auto md:mt-5 lg:mx-0">
              Expert repairs for <span className="font-bold text-slate-800">washing machines, fridges, cookers, and TVs</span>. 
              Certified technicians, same-day service, and honest pricing.
            </p>
            
            <div className="mt-8 sm:mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
              <Button href={CONTACT_INFO.telUrl} className="w-full sm:w-auto shadow-blue-200 shadow-xl">
                <PhoneCall size={20} />
                Call +256 781 636 31
              </Button>
              <Button href="#services" variant="secondary" className="mt-3 sm:mt-0 w-full sm:w-auto">
                View Services
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-600 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>Trusted</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>Local</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
              <div className="relative block w-full bg-white rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 aspect-[4/3]">
                <img
                  className="w-full h-full object-cover"
                  src="https://picsum.photos/id/20/800/600"
                  alt="Professional African appliance repair technician working on a washing machine"
                  loading="eager"
                  width={800}
                  height={600}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                
                {/* Float Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-white/20">
                  <p className="text-sm font-bold text-slate-900">"They fixed my fridge in under 2 hours!"</p>
                  <div className="flex items-center mt-1">
                     <span className="text-yellow-500 text-xs">★★★★★</span>
                     <span className="text-xs text-slate-500 ml-2">- Sarah K, Ntinda</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;