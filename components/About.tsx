import React from 'react';
import { MapPin, ShieldCheck, Clock, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
          
          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
              Why Appliance Repair Ltd is Trusted in Kampala
            </h2>
            <div className="prose prose-blue text-slate-600">
              <p className="mb-4">
                Appliance Repair Ltd is a trusted, locally operated company providing professional, fast, and reliable services. We are a one-stop solution for residential and commercial repairs across Kampala and surrounding suburbs.
              </p>
              <p className="mb-6">
                Our advice is written and reviewed by working appliance technicians, not anonymous writers. We base our work on manufacturer service manuals (LG, Samsung, Hisense) and local usage conditions in Uganda.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
                    <Users size={24} />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-medium text-slate-900">Experienced Technicians</h3>
                  <p className="mt-2 text-base text-slate-500">
                    Our team has repaired hundreds of appliances, handling both local and international brands with precision.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
                    <ShieldCheck size={24} />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-medium text-slate-900">Authoritative Service</h3>
                  <p className="mt-2 text-base text-slate-500">
                    Registered local business offering transparent pricing and warranty on repairs. We explain faults clearly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
             <img 
               src="https://picsum.photos/id/1/800/500" 
               alt="Appliance Repair Ltd technician diagnosing a circuit board"
               className="w-full h-64 object-cover"
               loading="lazy"
             />
             <div className="p-8">
               <h3 className="text-xl font-bold text-slate-900 mb-4">Business Information</h3>
               <ul className="space-y-4">
                 <li className="flex items-center text-slate-600">
                   <MapPin className="text-blue-500 mr-3" size={20} />
                   <span><strong>Location:</strong> Kampala, Uganda</span>
                 </li>
                 <li className="flex items-center text-slate-600">
                   <Clock className="text-blue-500 mr-3" size={20} />
                   <span><strong>Availability:</strong> Same-day service available</span>
                 </li>
                 <li className="flex items-center text-slate-600">
                   <ShieldCheck className="text-blue-500 mr-3" size={20} />
                   <span><strong>Service Type:</strong> On-site & Workshop</span>
                 </li>
               </ul>
               <div className="mt-8 pt-6 border-t border-gray-100">
                 <p className="text-sm text-slate-500 italic">
                   "We reference manufacturer manuals (LG, Samsung, Bosch) and local utility safety guidelines to ensure every repair is safe and standard."
                 </p>
               </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;