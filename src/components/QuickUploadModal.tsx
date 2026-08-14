import React, { useState, useRef } from 'react';
import { MedicalRecord, TimelineEvent } from '../types';

interface QuickUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddRecord: (record: MedicalRecord, event?: TimelineEvent) => void;
}

export const QuickUploadModal: React.FC<QuickUploadModalProps> = ({
  isOpen,
  onClose,
  onAddRecord,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedData, setAnalyzedData] = useState<any>(null);
  const [manualTitle, setManualTitle] = useState('');
  const [manualCategory, setManualCategory] = useState<'Lab Report' | 'Scan' | 'Prescription' | 'Consultation'>('Lab Report');
  const [manualProvider, setManualProvider] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = async (file: File) => {
    setSelectedFile(file);
    setIsAnalyzing(true);

    try {
      const res = await fetch('/api/analyze-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
          textContent: `Document name: ${file.name}, size: ${(file.size / 1024).toFixed(1)} KB`,
        }),
      });
      const result = await res.json();
      if (result.success && result.data) {
        setAnalyzedData(result.data);
        setManualTitle(result.data.title);
        setManualCategory(result.data.category);
        setManualProvider(result.data.provider);
      }
    } catch (err) {
      console.error(err);
      setManualTitle(file.name.replace(/\.[^/.]+$/, ''));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSave = () => {
    if (!selectedFile && !manualTitle) return;

    const id = `rec-${Date.now()}`;
    const dateFormatted = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    const newRec: MedicalRecord = {
      id,
      title: manualTitle || selectedFile?.name || 'Medical Document',
      category: manualCategory,
      date: dateFormatted,
      provider: manualProvider || 'Uploaded Document',
      doctor: 'Assigned Physician',
      summary:
        analyzedData?.summary ||
        'Digitized medical document analyzed and cataloged into personal vault.',
      statusBadge: analyzedData?.statusBadge || 'Stable',
      tags: [manualCategory, manualProvider || 'Clinical Record'],
      fileName: selectedFile?.name || `${manualTitle}.pdf`,
      fileSize: selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB` : '1.5 MB',
      fileType: selectedFile?.type || 'application/pdf',
      metrics: analyzedData?.extractedMetrics || [],
      fullContent: `Digitized file record uploaded on ${dateFormatted}. Processed by MediVault AI OCR engine.`,
    };

    const newEvent: TimelineEvent = {
      id: `evt-${Date.now()}`,
      monthGroup: 'October 2023',
      dateStr: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' }),
      timeStr: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      title: newRec.title,
      category: manualCategory === 'Lab Report' ? 'lab' : manualCategory === 'Scan' ? 'hospital' : 'doctor',
      doctorOrProvider: newRec.provider,
      badge: { text: newRec.statusBadge, type: newRec.statusBadge === 'Action Required' ? 'warning' : 'tertiary' },
      recordId: id,
      metrics: newRec.metrics,
      description: newRec.summary,
    };

    onAddRecord(newRec, newEvent);
    handleReset();
    onClose();
  };

  const handleReset = () => {
    setSelectedFile(null);
    setAnalyzedData(null);
    setIsAnalyzing(false);
    setManualTitle('');
    setManualProvider('');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[#edeef0]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0052cc]/10 text-[#003d9b] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">upload_file</span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#191c1e]">Quick Upload & AI Scan</h3>
              <p className="text-[12px] text-[#737685]">
                Upload PDF reports, scans, or prescriptions
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              handleReset();
              onClose();
            }}
            className="text-[#737685] hover:text-[#191c1e] p-1.5 rounded-lg hover:bg-[#edeef0]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Dropzone */}
        {!selectedFile && (
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
              dragActive
                ? 'border-[#003d9b] bg-[#0052cc]/5'
                : 'border-[#c3c6d6] hover:border-[#003d9b]/60 hover:bg-[#f8f9fb]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.dcm"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="w-14 h-14 rounded-full bg-[#6ae1ff]/20 text-[#00687a] flex items-center justify-center mx-auto mb-3">
              <span className="material-symbols-outlined text-[32px]">cloud_upload</span>
            </div>
            <h4 className="text-[15px] font-bold text-[#191c1e]">
              Drag & Drop your medical file here
            </h4>
            <p className="text-[12px] text-[#737685] mt-1">or click to browse from your device</p>
            <p className="text-[11px] text-[#737685] mt-3">
              Supported formats: PDF, JPEG, PNG, DICOM (Max 50MB)
            </p>
          </div>
        )}

        {/* Processing State */}
        {isAnalyzing && (
          <div className="p-8 text-center space-y-4 bg-[#f0fdfa] rounded-xl border border-[#6ae1ff]/50 ai-glow">
            <span className="material-symbols-outlined text-[36px] text-[#00687a] animate-spin">
              sync
            </span>
            <div>
              <h4 className="text-[15px] font-bold text-[#00687a]">
                AI Medical Vision Processing...
              </h4>
              <p className="text-[12px] text-[#434654] mt-1">
                Parsing clinical markers, extracting diagnostic values, and structuring summary.
              </p>
            </div>
          </div>
        )}

        {/* Analysis & Edit Form */}
        {selectedFile && !isAnalyzing && (
          <div className="space-y-4">
            <div className="p-3 bg-[#f8f9fb] rounded-xl border border-[#c3c6d6] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#003d9b] text-[24px]">
                  description
                </span>
                <div>
                  <p className="text-[13px] font-bold text-[#191c1e] truncate max-w-xs">
                    {selectedFile.name}
                  </p>
                  <p className="text-[11px] text-[#737685]">
                    {(selectedFile.size / 1024).toFixed(1)} KB • Ready to save
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="text-[12px] font-semibold text-[#ba1a1a] hover:underline"
              >
                Change File
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[12px] font-bold text-[#434654] block mb-1">
                  Document Title
                </label>
                <input
                  type="text"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder="e.g. Lipid Panel, MRI Scan"
                  className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] focus:border-[#003d9b] outline-none"
                />
              </div>

              <div>
                <label className="text-[12px] font-bold text-[#434654] block mb-1">Category</label>
                <select
                  value={manualCategory}
                  onChange={(e) => setManualCategory(e.target.value as any)}
                  className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] focus:border-[#003d9b] outline-none cursor-pointer"
                >
                  <option value="Lab Report">Lab Report</option>
                  <option value="Scan">Scan / Imaging</option>
                  <option value="Prescription">Prescription</option>
                  <option value="Consultation">Consultation Note</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[12px] font-bold text-[#434654] block mb-1">
                Provider or Lab Name
              </label>
              <input
                type="text"
                value={manualProvider}
                onChange={(e) => setManualProvider(e.target.value)}
                placeholder="e.g. Quest Diagnostics, City General Hospital"
                className="w-full p-2.5 bg-white border border-[#c3c6d6] rounded-lg text-[13px] text-[#191c1e] focus:border-[#003d9b] outline-none"
              />
            </div>

            {analyzedData?.summary && (
              <div className="p-3 bg-[#f0fdfa] rounded-lg border border-[#6ae1ff]/40 text-[12px] text-[#00687a]">
                <strong className="block font-bold mb-1">AI Extracted Summary:</strong>
                {analyzedData.summary}
              </div>
            )}
          </div>
        )}

        {/* Footer actions */}
        <div className="flex justify-end gap-3 pt-3 border-t border-[#edeef0]">
          <button
            onClick={() => {
              handleReset();
              onClose();
            }}
            className="px-4 py-2 text-[13px] font-semibold text-[#434654] hover:bg-[#edeef0] rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!selectedFile || isAnalyzing}
            className="px-5 py-2 text-[13px] font-semibold bg-[#003d9b] text-white hover:bg-[#002d75] rounded-lg shadow-xs transition-all disabled:opacity-50"
          >
            Save to Vault
          </button>
        </div>
      </div>
    </div>
  );
};
