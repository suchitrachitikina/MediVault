import React from 'react';
import { EMERGENCY_DATA } from '../data/mockData';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border-2 border-[#ba1a1a] animate-in fade-in zoom-in-95 duration-150">
        {/* Emergency Header in Red */}
        <div className="bg-[#ba1a1a] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white text-[#ba1a1a] flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-[24px]">emergency</span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold tracking-tight">EMERGENCY MEDICAL ID</h3>
              <p className="text-[12px] text-[#ffdad6]">First Responder Critical Access</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Emergency Content */}
        <div className="p-6 space-y-5">
          {/* Patient Core Meta */}
          <div className="grid grid-cols-2 gap-3 p-3.5 bg-[#ffdad6]/20 rounded-xl border border-[#ba1a1a]/30">
            <div>
              <span className="text-[11px] font-bold text-[#737685] uppercase">Patient Name</span>
              <h4 className="text-[16px] font-bold text-[#191c1e]">{EMERGENCY_DATA.name}</h4>
              <span className="text-[12px] text-[#434654]">{EMERGENCY_DATA.dob}</span>
            </div>
            <div className="text-right">
              <span className="text-[11px] font-bold text-[#737685] uppercase">Blood Group</span>
              <h4 className="text-[20px] font-extrabold text-[#ba1a1a]">
                {EMERGENCY_DATA.bloodType}
              </h4>
              <span className="text-[11px] font-semibold text-[#00684a] bg-[#d1f2e8] px-2 py-0.5 rounded">
                Organ Donor: YES
              </span>
            </div>
          </div>

          {/* Critical Allergies */}
          <div className="space-y-2">
            <h4 className="text-[13px] font-bold text-[#ba1a1a] uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px]">warning</span>
              Severe Allergies
            </h4>
            <div className="space-y-1.5">
              {EMERGENCY_DATA.allergies.map((allg, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-[#ffdad6]/40 rounded-lg border border-[#ba1a1a]/30 flex justify-between items-center text-[13px]"
                >
                  <span className="font-bold text-[#ba1a1a]">{allg.allergen}</span>
                  <span className="text-[12px] text-[#191c1e]">
                    {allg.severity} ({allg.reaction})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="space-y-2">
            <h4 className="text-[13px] font-bold text-[#191c1e] uppercase tracking-wider flex items-center gap-1.5 text-[#003d9b]">
              <span className="material-symbols-outlined text-[18px]">contact_phone</span>
              Emergency Contacts
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {EMERGENCY_DATA.emergencyContacts.map((contact, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-[#f8f9fb] rounded-lg border border-[#c3c6d6] text-[12px]"
                >
                  <p className="font-bold text-[#191c1e]">
                    {contact.name} ({contact.relation})
                  </p>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-[#003d9b] font-semibold hover:underline block mt-0.5"
                  >
                    {contact.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Primary Physician */}
          <div className="p-3 bg-[#f8f9fb] rounded-lg border border-[#c3c6d6] text-[12px] flex justify-between items-center">
            <div>
              <span className="text-[#737685] block">Primary Physician</span>
              <strong className="text-[#191c1e] text-[13px]">
                {EMERGENCY_DATA.primaryDoctor.name}
              </strong>
              <p className="text-[#737685]">{EMERGENCY_DATA.primaryDoctor.clinic}</p>
            </div>
            <a
              href={`tel:${EMERGENCY_DATA.primaryDoctor.phone}`}
              className="px-3 py-1.5 bg-[#003d9b] text-white rounded-lg font-semibold text-[12px]"
            >
              Call Clinic
            </a>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-[#f8f9fb] border-t border-[#edeef0] flex justify-between items-center">
          <button
            onClick={() => window.print()}
            className="text-[13px] font-semibold text-[#003d9b] hover:underline flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            Print Emergency Card
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#ba1a1a] text-white rounded-lg font-semibold text-[13px]"
          >
            Close Emergency ID
          </button>
        </div>
      </div>
    </div>
  );
};
