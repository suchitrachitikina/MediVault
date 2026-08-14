import React, { useState } from 'react';
import { MedicalRecord, Medication, VisitPrepData } from '../types';

interface VisitPrepViewProps {
  records: MedicalRecord[];
  medications: Medication[];
  visitPrep: VisitPrepData;
  onUpdateVisitPrep: (data: VisitPrepData) => void;
}

export const VisitPrepView: React.FC<VisitPrepViewProps> = ({
  records,
  medications,
  visitPrep,
  onUpdateVisitPrep,
}) => {
  const [selectedRecordIds, setSelectedRecordIds] = useState<string[]>(
    visitPrep.selectedRecordIds || ['rec-1', 'rec-4']
  );
  const [selectedMedicationIds, setSelectedMedicationIds] = useState<string[]>(
    visitPrep.selectedMedicationIds || ['med-1', 'med-3']
  );
  const [questionText, setQuestionText] = useState<string>(
    visitPrep.patientQuestions ||
      'Experiencing slight dizziness in the mornings. Could it be related to the new medication dosage (Lisinopril)?'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [doctorName, setDoctorName] = useState('Dr. Smith');
  const [specialty, setSpecialty] = useState('Cardiology Dept');

  const toggleRecordSelection = (id: string) => {
    setSelectedRecordIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleMedicationSelection = (id: string) => {
    setSelectedMedicationIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    try {
      const selectedRecs = records.filter((r) => selectedRecordIds.includes(r.id));
      const selectedMeds = medications.filter((m) => selectedMedicationIds.includes(m.id));

      const res = await fetch('/api/generate-visit-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorName,
          specialty,
          selectedRecords: selectedRecs.map((r) => ({
            title: r.title,
            date: r.date,
            summary: r.summary,
            metrics: r.metrics,
          })),
          selectedMedications: selectedMeds.map((m) => ({
            name: m.name,
            dosage: m.dosage,
            frequency: m.frequency,
          })),
          patientQuestions: questionText,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        onUpdateVisitPrep({
          consultationWith: doctorName,
          specialty,
          selectedRecordIds,
          selectedMedicationIds,
          patientQuestions: questionText,
          executiveSummary: json.data.executiveSummary,
          keyMetrics: json.data.keyMetrics || [
            { label: 'Glucose', value: '92', unit: 'mg/dL', status: 'normal' },
            { label: 'LDL Chol', value: '145', unit: 'mg/dL', status: 'high' },
            { label: 'A1C', value: '5.4', unit: '%', status: 'normal' },
            { label: 'BP Avg', value: '118/78', status: 'controlled' },
          ],
          patientQuestionsList: json.data.patientQuestions || [questionText],
        });
      }
    } catch (err) {
      console.error('Error generating summary:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrintOrExport = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-16 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[28px] md:text-[32px] font-bold text-[#191c1e] tracking-tight">
            Visit Prep
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#434654] mt-0.5">
            Prepare for your next consultation with{' '}
            <strong className="text-[#191c1e]">{doctorName}</strong> ({specialty})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrintOrExport}
            className="flex items-center gap-2 px-3.5 py-2 bg-white border border-[#c3c6d6] hover:bg-[#edeef0] text-[#191c1e] rounded-lg font-semibold text-[13px] shadow-xs transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Data Selection Interface (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Appointment Target Card */}
          <div className="bg-white rounded-xl border border-[#c3c6d6] p-4 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">stethoscope</span>
              </div>
              <div>
                <h4 className="text-[14px] font-bold text-[#191c1e]">Target Consultation</h4>
                <p className="text-[12px] text-[#737685]">Oct 24, 10:30 AM</p>
              </div>
            </div>
            <span className="text-[12px] font-semibold text-[#003d9b] bg-[#0052cc]/10 px-2.5 py-1 rounded">
              Cardiology
            </span>
          </div>

          {/* Test Results Selection */}
          <div className="bg-white rounded-xl border border-[#c3c6d6] p-5 shadow-xs space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-[15px] font-bold text-[#191c1e]">Recent Test Results</h3>
              <span className="text-[11px] font-semibold text-[#737685]">
                {selectedRecordIds.length} selected
              </span>
            </div>
            <div className="space-y-2">
              {records.map((rec) => {
                const isSelected = selectedRecordIds.includes(rec.id);
                return (
                  <label
                    key={rec.id}
                    className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#0052cc]/5 border-[#003d9b]/40 text-[#191c1e]'
                        : 'bg-[#f8f9fb] border-[#c3c6d6]/60 text-[#434654] hover:bg-[#edeef0]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleRecordSelection(rec.id)}
                        className="w-4 h-4 rounded text-[#003d9b] focus:ring-[#003d9b] border-[#c3c6d6]"
                      />
                      <div>
                        <p className="text-[13px] font-semibold">{rec.title}</p>
                        <p className="text-[11px] text-[#737685]">{rec.date}</p>
                      </div>
                    </div>
                    {rec.statusBadge && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#edeef0] text-[#434654]">
                        {rec.statusBadge}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>

          {/* Current Medications Selection */}
          <div className="bg-white rounded-xl border border-[#c3c6d6] p-5 shadow-xs space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-[15px] font-bold text-[#191c1e]">Current Medications</h3>
              <span className="text-[11px] font-semibold text-[#737685]">
                {selectedMedicationIds.length} selected
              </span>
            </div>
            <div className="space-y-2">
              {medications
                .filter((m) => m.status === 'Active' || m.status === 'Short-term')
                .map((med) => {
                  const isSelected = selectedMedicationIds.includes(med.id);
                  return (
                    <label
                      key={med.id}
                      className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#0052cc]/5 border-[#003d9b]/40 text-[#191c1e]'
                          : 'bg-[#f8f9fb] border-[#c3c6d6]/60 text-[#434654] hover:bg-[#edeef0]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleMedicationSelection(med.id)}
                          className="w-4 h-4 rounded text-[#003d9b] focus:ring-[#003d9b] border-[#c3c6d6]"
                        />
                        <div>
                          <p className="text-[13px] font-semibold">
                            {med.name} {med.dosage}
                          </p>
                          <p className="text-[11px] text-[#737685]">{med.frequency}</p>
                        </div>
                      </div>
                      <span className="text-[11px] text-[#737685]">{med.prescribedBy}</span>
                    </label>
                  );
                })}
            </div>
          </div>

          {/* My Questions Box */}
          <div className="bg-white rounded-xl border border-[#c3c6d6] p-5 shadow-xs space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-[#003d9b]">
                help_outline
              </span>
              <h3 className="text-[15px] font-bold text-[#191c1e]">My Questions for Doctor</h3>
            </div>
            <textarea
              rows={3}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="What questions or new symptoms do you want to ask your doctor about?"
              className="w-full p-3 bg-[#f8f9fb] border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] placeholder-[#737685] focus:bg-white focus:outline-none focus:border-[#003d9b]"
            />
          </div>

          {/* Primary Action Button */}
          <button
            onClick={handleGenerateSummary}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2.5 bg-[#003d9b] hover:bg-[#002d75] active:scale-[0.99] text-white py-3.5 px-6 rounded-xl font-bold text-[14px] shadow-sm transition-all disabled:opacity-75"
          >
            {isGenerating ? (
              <>
                <span className="material-symbols-outlined animate-spin text-[20px]">sync</span>
                <span>Synthesizing Medical Data...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                <span>Generate AI Summary</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: Live Visit Report Preview (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-[#c3c6d6] overflow-hidden shadow-xs ai-glow-card print:border-none print:shadow-none">
          {/* Preview Header */}
          <div className="p-5 border-b border-[#c3c6d6]/70 flex items-center justify-between bg-[#f8f9fb]">
            <div className="flex items-center gap-3">
              <h3 className="text-[18px] font-bold text-[#191c1e]">Visit Report Preview</h3>
              <span className="bg-[#6ae1ff]/20 text-[#00687a] border border-[#00687a]/20 px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                AI Assisted
              </span>
            </div>
            <button
              onClick={handlePrintOrExport}
              className="p-1.5 text-[#434654] hover:text-[#003d9b] hover:bg-[#edeef0] rounded"
              title="Download as PDF"
            >
              <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
            </button>
          </div>

          {/* Preview Body */}
          <div className="p-6 space-y-6">
            {/* Patient & Provider Meta Header */}
            <div className="flex justify-between items-start pb-4 border-b border-[#edeef0]">
              <div>
                <h4 className="text-[18px] font-bold text-[#191c1e]">Sarah Jenkins</h4>
                <p className="text-[12px] text-[#434654]">
                  DOB: Apr 12, 1984 (Age 40) • Blood Type: O+
                </p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-semibold text-[#191c1e]">{doctorName}</p>
                <p className="text-[12px] text-[#737685]">{specialty} • City General Hospital</p>
              </div>
            </div>

            {/* Executive Summary Section */}
            <div className="space-y-2">
              <h4 className="text-[14px] font-bold text-[#191c1e] uppercase tracking-wider flex items-center gap-1.5 text-[#003d9b]">
                <span className="material-symbols-outlined text-[18px]">summarize</span>
                Executive Summary
              </h4>
              <div className="p-4 bg-[#f8f9fb] rounded-xl border border-[#c3c6d6]/60 text-[13px] text-[#191c1e] leading-relaxed">
                {visitPrep.executiveSummary}
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="space-y-2.5">
              <h4 className="text-[14px] font-bold text-[#191c1e] uppercase tracking-wider flex items-center gap-1.5 text-[#003d9b]">
                <span className="material-symbols-outlined text-[18px]">monitoring</span>
                Key Metrics (Oct 12)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {visitPrep.keyMetrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#f8f9fb] rounded-lg border border-[#c3c6d6]/60 text-center"
                  >
                    <p className="text-[11px] font-semibold text-[#737685] uppercase">
                      {metric.label}
                    </p>
                    <p className="text-[18px] font-bold text-[#191c1e] mt-0.5">
                      {metric.value}{' '}
                      {metric.unit && (
                        <span className="text-[11px] font-normal text-[#737685]">
                          {metric.unit}
                        </span>
                      )}
                    </p>
                    <span
                      className={`inline-block mt-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        metric.status === 'high'
                          ? 'bg-[#ffdad6] text-[#ba1a1a]'
                          : metric.status === 'controlled'
                          ? 'bg-[#d1f2e8] text-[#00684a]'
                          : 'bg-[#6ae1ff]/20 text-[#00687a]'
                      }`}
                    >
                      {metric.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Patient Questions */}
            <div className="space-y-2">
              <h4 className="text-[14px] font-bold text-[#191c1e] uppercase tracking-wider flex items-center gap-1.5 text-[#003d9b]">
                <span className="material-symbols-outlined text-[18px]">help_center</span>
                Patient Questions
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-[13px] text-[#191c1e]">
                {visitPrep.patientQuestionsList.map((q, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {q}
                  </li>
                ))}
              </ul>
            </div>

            {/* Medical Safety Notice */}
            <div className="bg-[#ffdad6]/40 border border-[#ba1a1a]/30 rounded-lg p-3 flex items-start gap-2.5 text-[#ba1a1a]">
              <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5">
                warning
              </span>
              <p className="text-[11px] text-[#191c1e] leading-snug">
                <strong className="text-[#ba1a1a]">Medical Safety Notice:</strong> This summary is
                generated to facilitate clinical communication. It does not replace a medical
                consultation or doctor's diagnosis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
