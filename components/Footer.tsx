import React from 'react';
import { Wrench } from 'lucide-react';
import { COMPANY_INFO, CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-white py-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Wrench size={18} />
              </div>
              <span className="text-xl font-bold">{COMPANY_INFO.name}</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Professional appliance repair in Kampala. We bring expert service to your doorstep. Verified technicians, guaranteed results.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-100">Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Washing Machine Repair</li>
              <li>Refrigerator & Freezer Repair</li>
              <li>Gas Cooker Installation</li>
              <li>TV Diagnostics & Repair</li>
              <li>AC Maintenance</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-100">Contact Us</h3>
            <p className="text-slate-400 mb-2">Kampala, Uganda</p>
            <p className="text-2xl font-bold text-white mb-2">{CONTACT_INFO.phone}</p>
            <a 
              href={CONTACT_INFO.whatsappUrl} 
              className="text-green-400 hover:text-green-300 font-medium inline-flex items-center gap-2"
            >
              Chat on WhatsApp
            </a>
          </div>

        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Appliance Repair Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;