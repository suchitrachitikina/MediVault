import React from 'react';
import { MedicalRecord, TimelineEvent, Medication } from '../types';

interface DashboardViewProps {
  records: MedicalRecord[];
  timelineEvents: TimelineEvent[];
  medications: Medication[];
  onNavigateTab: (tab: string) => void;
  onSelectRecord: (record: MedicalRecord) => void;
  onToggleMedication: (medId: string) => void;
  onOpenQuickUpload: () => void;
  onOpenAddMedication: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  records,
  medications,
  onNavigateTab,
  onSelectRecord,
  onToggleMedication,
  onOpenAddMedication,
}) => {
  const activeMeds = medications.filter((m) => m.status === 'Active' || m.status === 'Short-term');

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome & High-level Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-[32px] md:text-[40px] font-bold text-[#191c1e] tracking-tight">
            Hello, Sarah
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#434654] mt-1">
            Here is your medical overview for today.
          </p>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Total Records Card (4 cols) */}
        <div
          onClick={() => onNavigateTab('records')}
          className="md:col-span-4 bg-white rounded-xl border border-[#c3c6d6] p-6 flex flex-col justify-between hover:border-[#003d9b]/50 transition-all shadow-xs cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-[#6ae1ff]/20 rounded-lg text-[#00687a]">
              <span className="material-symbols-outlined text-[24px]" data-weight="fill">
                folder_open
              </span>
            </div>
            <span className="bg-[#e7e8ea] text-[#434654] px-2.5 py-1 rounded-md text-[12px] font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-[#00687a]">trending_up</span>
              +2 this month
            </span>
          </div>
          <div>
            <h3 className="text-[36px] md:text-[40px] font-bold text-[#191c1e] leading-none">
              {records.length > 0 ? records.length : 24}
            </h3>
            <p className="text-[12px] font-semibold text-[#434654] mt-2 uppercase tracking-wider">
              Total Documents
            </p>
          </div>
        </div>

        {/* Next Appointment Card (4 cols) */}
        <div
          onClick={() => onNavigateTab('visit-prep')}
          className="md:col-span-4 bg-[#003d9b] text-white rounded-xl p-6 flex flex-col justify-between shadow-xs relative overflow-hidden cursor-pointer hover:bg-[#003380] transition-all"
        >
          <div className="absolute -right-6 -top-6 text-white/10 pointer-events-none">
            <span className="material-symbols-outlined text-[140px]" data-weight="fill">
              calendar_month
            </span>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-[18px]">event</span>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#dae2ff]">
                Next Appointment
              </span>
            </div>
            <h3 className="text-[30px] font-bold mb-1 tracking-tight">Oct 24</h3>
            <p className="text-[16px] text-[#dae2ff]">10:30 AM</p>
          </div>
          <div className="relative z-10 mt-6 pt-3 border-t border-[#dae2ff]/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">stethoscope</span>
              <span className="text-[14px] font-medium">Dr. Smith • Cardiologist</span>
            </div>
            <span className="text-[11px] font-semibold bg-white/20 px-2 py-0.5 rounded text-white">
              Prep Ready
            </span>
          </div>
        </div>

        {/* Active Medications Widget (4 cols) */}
        <div className="md:col-span-4 bg-white rounded-xl border border-[#c3c6d6] p-6 hover:border-[#003d9b]/50 transition-all shadow-xs flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[18px] font-semibold text-[#191c1e]">Active Medications</h3>
            <button
              onClick={onOpenAddMedication}
              className="text-[#003d9b] hover:text-[#002d75] p-1 rounded-md transition-colors"
              title="Add Medication"
            >
              <span className="material-symbols-outlined text-[22px]">add_circle</span>
            </button>
          </div>
          <div className="flex-1 space-y-3">
            {activeMeds.slice(0, 3).map((med) => (
              <div
                key={med.id}
                onClick={() => onToggleMedication(med.id)}
                className="flex items-center justify-between p-2.5 bg-[#f8f9fb] rounded-lg border border-[#c3c6d6]/60 cursor-pointer hover:bg-[#edeef0] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#00687a]/10 flex items-center justify-center text-[#00687a]">
                    <span className="material-symbols-outlined text-[18px]">medication</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#191c1e] leading-snug">
                      {med.name}
                    </p>
                    <p className="text-[12px] text-[#434654]">
                      {med.dosage} • {med.frequency}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="text-[#003d9b] hover:scale-110 transition-transform"
                >
                  {med.takenToday ? (
                    <span className="material-symbols-outlined text-[#00687a] text-[22px]" data-weight="fill">
                      check_circle
                    </span>
                  ) : (
                    <span className="material-symbols-outlined text-[#737685] text-[22px]">
                      radio_button_unchecked
                    </span>
                  )}
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => onNavigateTab('medicines')}
            className="w-full mt-3 pt-2 text-center text-[12px] font-semibold text-[#003d9b] hover:underline"
          >
            Manage all medications ({medications.length}) →
          </button>
        </div>

        {/* AI Insights / Health Timeline Preview (8 cols) */}
        <div className="md:col-span-8 bg-white rounded-xl border border-[#c3c6d6] overflow-hidden flex flex-col shadow-xs ai-glow">
          <div className="p-5 md:p-6 border-b border-[#c3c6d6]/60 flex justify-between items-center bg-[#f3f4f6]/60">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#00687a] text-[22px]">
                auto_awesome
              </span>
              <h3 className="text-[18px] font-semibold text-[#191c1e]">
                Health Timeline Insights
              </h3>
            </div>
            <button
              onClick={() => onNavigateTab('timeline')}
              className="text-[12px] font-semibold text-[#003d9b] hover:underline flex items-center gap-1"
            >
              View Full Timeline
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </button>
          </div>
          <div className="p-6 flex-1 relative">
            {/* Vertical Line */}
            <div className="absolute left-[43px] top-6 bottom-6 w-0.5 bg-[#c3c6d6]/40" />
            <div className="space-y-6">
              {/* Timeline Item 1 */}
              <div
                onClick={() => {
                  const rec = records.find((r) => r.id === 'rec-1') || records[0];
                  if (rec) onSelectRecord(rec);
                }}
                className="flex gap-4 relative z-10 cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-full bg-white border-2 border-[#003d9b] flex items-center justify-center text-[#003d9b] shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[20px]">science</span>
                </div>
                <div className="bg-[#f8f9fb] p-4 rounded-xl border border-[#c3c6d6]/60 flex-1 hover:border-[#003d9b]/40 hover:bg-white transition-all shadow-xs">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-[15px] font-semibold text-[#191c1e] group-hover:text-[#003d9b] transition-colors">
                      Comprehensive Metabolic Panel
                    </h4>
                    <span className="text-[12px] font-medium text-[#434654]">Oct 12, 2023</span>
                  </div>
                  <p className="text-[13px] text-[#434654] mb-2.5">
                    Routine blood work. Fasting blood glucose optimal, mild LDL elevation.
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-[#6ae1ff]/20 text-[#00687a]">
                      All normal
                    </span>
                    <span className="text-[11px] text-[#737685]">Dr. Sarah Jenkins</span>
                  </div>
                </div>
              </div>

              {/* Timeline Item 2 */}
              <div
                onClick={() => onNavigateTab('timeline')}
                className="flex gap-4 relative z-10 cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-full bg-white border-2 border-[#c3c6d6] flex items-center justify-center text-[#434654] shrink-0 group-hover:border-[#003d9b] transition-colors">
                  <span className="material-symbols-outlined text-[20px]">vaccines</span>
                </div>
                <div className="bg-[#f8f9fb] p-4 rounded-xl border border-[#c3c6d6]/60 flex-1 opacity-80 hover:opacity-100 hover:bg-white transition-all">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-[15px] font-semibold text-[#191c1e]">Flu Vaccination</h4>
                    <span className="text-[12px] font-medium text-[#434654]">Sep 05, 2023</span>
                  </div>
                  <p className="text-[13px] text-[#434654]">Administered at Main St Clinic.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Uploads (4 cols) */}
        <div className="md:col-span-4 bg-white rounded-xl border border-[#c3c6d6] p-6 flex flex-col shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[18px] font-semibold text-[#191c1e]">Recent Uploads</h3>
            <button
              onClick={() => onNavigateTab('records')}
              className="text-[#434654] hover:text-[#003d9b] p-1"
            >
              <span className="material-symbols-outlined text-[20px]">more_horiz</span>
            </button>
          </div>
          <div className="flex-1 space-y-2.5">
            {records.slice(0, 3).map((rec) => {
              const isPdf = rec.fileName?.endsWith('.pdf') || rec.category === 'Lab Report';
              return (
                <div
                  key={rec.id}
                  onClick={() => onSelectRecord(rec)}
                  className="flex items-start gap-3 p-2.5 hover:bg-[#f3f4f6] rounded-lg transition-colors group cursor-pointer border border-transparent hover:border-[#c3c6d6]/60"
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isPdf ? 'bg-[#ffdad6]/40 text-[#ba1a1a]' : 'bg-[#0052cc]/10 text-[#003d9b]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {isPdf ? 'picture_as_pdf' : 'image'}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[13px] font-semibold text-[#191c1e] group-hover:text-[#003d9b] transition-colors truncate">
                      {rec.fileName || `${rec.title}.pdf`}
                    </h4>
                    <p className="text-[12px] text-[#434654]">
                      {rec.date} • {rec.fileSize || '1.8 MB'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <button
            onClick={() => onNavigateTab('records')}
            className="w-full mt-4 py-2 text-[12px] font-semibold text-[#003d9b] border border-[#c3c6d6] rounded-lg hover:bg-[#f3f4f6] active:bg-[#edeef0] transition-colors"
          >
            View All Documents
          </button>
        </div>
      </div>

      {/* Fixed Footer Medical Safety Notice */}
      <div className="bg-[#e1e2e4]/80 border border-[#c3c6d6] rounded-lg p-3.5 flex items-start gap-2.5 text-[#434654]">
        <span className="material-symbols-outlined text-[18px] text-[#737685] shrink-0 mt-0.5">
          info
        </span>
        <p className="text-[12px] leading-relaxed">
          <strong className="text-[#191c1e]">Medical Safety Notice:</strong> AI-generated summaries
          are provided only to help users understand their medical records. They are not medical
          advice. Consult a professional healthcare provider.
        </p>
      </div>
    </div>
  );
};
