/**
 * VolumnBook — New Data Entry Form
 * Professional data entry with auto-generated Serial No, strict dd-MM-yyyy dates,
 * logical sequence verification, and keyboard shortcuts (Ctrl+S).
 */

import React, { useState, useEffect } from 'react';
import {
  PlusCircle,
  RotateCcw,
  Save,
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Calendar,
  Send,
  X,
  Loader2,
} from 'lucide-react';
import { DatePickerInput } from '../components/DatePickerInput';
import { db } from '../lib/database';
import { validateDateSequence, getTodayDbDate } from '../lib/dateUtils';
import { useToast } from '../components/Toast';
import { VolumeRecordInput, NavigationModule } from '../types';

const COMMON_REMARKS_PRESETS = [
  'Judgement delivered in open court',
  'Decree drawn & sealed',
  'Transmitted to administrative section',
  'Awaiting final signature of presiding judge',
  'Certified copy ready for delivery',
  'Disposed of with compliance report',
  'Record consigned to record room',
];

interface NewEntryViewProps {
  onNavigate: (module: NavigationModule) => void;
  onRecordSaved?: () => void;
}

export const NewEntryView: React.FC<NewEntryViewProps> = ({ onNavigate, onRecordSaved }) => {
  const { showToast } = useToast();
  const [nextSerialNo, setNextSerialNo] = useState<number>(1);
  const [caseNo, setCaseNo] = useState<string>('');
  const [justiceName, setJusticeName] = useState<string>('');
  const [judgementDate, setJudgementDate] = useState<string | null>(null);
  const [draftDate, setDraftDate] = useState<string | null>(null);
  const [finalDate, setFinalDate] = useState<string | null>(null);
  const [sendToSectionDate, setSendToSectionDate] = useState<string | null>(null);
  const [result, setResult] = useState<string>('');
  const [remarks, setRemarks] = useState<string>('');

  const [dateWarnings, setDateWarnings] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lastSavedSerial, setLastSavedSerial] = useState<number | null>(null);

  const fetchNextSerial = () => {
    const next = db.getNextSerialNo();
    setNextSerialNo(next);
  };

  useEffect(() => {
    fetchNextSerial();
  }, []);

  // Validate date logic
  useEffect(() => {
    const result = validateDateSequence({
      judgementDate,
      draftDate,
      finalDate,
      sendToSectionDate,
    });
    setDateWarnings(result.warnings);
  }, [judgementDate, draftDate, finalDate, sendToSectionDate]);

  // Keyboard shortcut Ctrl+S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [caseNo, justiceName, judgementDate, draftDate, finalDate, sendToSectionDate, result, remarks]);

  const handleResetForm = () => {
    setCaseNo('');
    setJusticeName('');
    setJudgementDate(null);
    setDraftDate(null);
    setFinalDate(null);
    setSendToSectionDate(null);
    setResult('');
    setRemarks('');
    setDateWarnings([]);
    fetchNextSerial();
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!caseNo || caseNo.trim() === '') {
      showToast('Please enter a Case No.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const input: VolumeRecordInput = {
        CaseNo: caseNo.trim(),
        JusticeName: justiceName.trim() ? justiceName.trim() : null,
        JudgementDate: judgementDate,
        DraftDate: draftDate,
        FinalDate: finalDate,
        SendToSectionDate: sendToSectionDate,
        Result: result.trim() ? result.trim() : null,
        Remarks: remarks.trim() ? remarks.trim() : null,
      };

      const saved = await db.addRecord(input);
      showToast(`Record saved successfully. Serial No: ${saved.SerialNo}`, 'success');
      setLastSavedSerial(saved.SerialNo);
      handleResetForm();
      if (onRecordSaved) onRecordSaved();
    } catch (err: any) {
      showToast(err?.message || 'Failed to save record.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="flex items-center justify-between pb-4 border-b border-[#dce6e0] dark:border-[#1f332a]">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-[#006a4e] dark:text-emerald-400" />
            New Volume Record Entry
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Add a new case record to the volume register. Serial No is automatically generated.
          </p>
        </div>

        <button
          onClick={() => onNavigate('all-records')}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#006a4e] dark:hover:text-emerald-300 bg-white dark:bg-[#111d18] border border-[#cbd5cf] dark:border-[#2a4237] hover:bg-[#e8f5ef] dark:hover:bg-[#1a2e25] rounded-lg transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Records</span>
        </button>
      </div>

      {/* Success Callout if just saved */}
      {lastSavedSerial && (
        <div className="p-3 bg-[#e8f5ef] dark:bg-emerald-950/60 border border-[#b7dccb] dark:border-emerald-800 rounded-xl flex items-center justify-between text-xs text-[#00523c] dark:text-emerald-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#006a4e] dark:text-emerald-400" />
            <span>
              Record with <strong>Serial No {lastSavedSerial}</strong> was saved successfully to SQLite database.
            </span>
          </div>
          <button
            onClick={() => onNavigate('all-records')}
            className="underline font-semibold hover:text-[#004130] dark:hover:text-emerald-300"
          >
            View in All Records
          </button>
        </div>
      )}

      {/* Main Entry Form Card */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#111d18] rounded-xl border border-[#dce6e0] dark:border-[#1f332a] shadow-[0_2px_12px_rgba(0,70,48,0.05)] overflow-visible">
        {/* Form Header */}
        <div className="px-6 py-3.5 bg-[#f8fbf9] dark:bg-[#0e1915] border-b border-[#dce6e0] dark:border-[#1f332a] flex items-center justify-between rounded-t-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            Case Volume Information
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">Assigned Serial No:</span>
            <span className="px-2.5 py-0.5 bg-[#e8f5ef] dark:bg-emerald-950/60 text-[#006a4e] dark:text-emerald-300 border border-[#cde6d8] dark:border-emerald-900 font-mono font-bold text-xs rounded-md">
              #{nextSerialNo}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Row 1: Serial No & Case No */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-1">
                <span>SERIAL NO</span>
                <span className="text-[10px] text-slate-400 font-normal">Auto-generated</span>
              </label>
              <input
                type="text"
                disabled
                value={`# ${nextSerialNo} (Automatic)`}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-[#f4f8f6] dark:bg-[#15241e] border border-[#cbd5cf] dark:border-[#2a4237] rounded-lg font-mono text-slate-500 dark:text-slate-400 cursor-not-allowed"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="caseNo" className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-1">
                <span>
                  CASE NO <span className="text-red-500">*</span>
                </span>
                <span className="text-[10px] text-slate-400 font-normal">Official Identifier</span>
              </label>
              <div className="relative">
                <input
                  id="caseNo"
                  type="text"
                  required
                  value={caseNo}
                  onChange={(e) => setCaseNo(e.target.value)}
                  placeholder="e.g. WP/2026/1042"
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-[#0e1915] border border-[#cbd5cf] dark:border-[#2a4237] rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#006a4e] focus:ring-2 focus:ring-[#006a4e]/20 font-medium"
                />
                {caseNo && (
                  <button
                    type="button"
                    onClick={() => setCaseNo('')}
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    title="Clear Case No"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Row 2: Four Sequential Dates: Judgement, Draft, Final, Sent to Section */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#006a4e] dark:text-emerald-400" />
                <span>Judicial Timeline Dates</span>
              </span>

              <button
                type="button"
                onClick={() => {
                  const today = getTodayDbDate();
                  setSendToSectionDate(today);
                  if (!finalDate) setFinalDate(today);
                  if (!draftDate) setDraftDate(today);
                  if (!judgementDate) setJudgementDate(today);
                  showToast('Marked as dispatched to section today.', 'success');
                }}
                className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#006a4e] dark:text-emerald-300 bg-[#e8f5ef] dark:bg-emerald-950/60 hover:bg-[#d3ece0] border border-[#b7dccb] dark:border-emerald-800 rounded-lg transition-colors cursor-pointer"
                title="Automatically sets Sent to Section Date to Today"
              >
                <Send className="w-3 h-3" />
                <span>Mark Dispatched Today</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <DatePickerInput
                id="judgementDate"
                label="3. JUDGEMENT DATE"
                value={judgementDate}
                onChange={setJudgementDate}
              />

              <DatePickerInput
                id="draftDate"
                label="4. DRAFT DATE"
                value={draftDate}
                onChange={setDraftDate}
              />

              <DatePickerInput
                id="finalDate"
                label="5. FINAL DATE"
                value={finalDate}
                onChange={setFinalDate}
                align="right"
              />

              <DatePickerInput
                id="sendToSectionDate"
                label="6. SENT TO SECTION"
                value={sendToSectionDate}
                onChange={setSendToSectionDate}
                align="right"
              />
            </div>
          </div>

          {/* Date Sequence Warnings */}
          {dateWarnings.length > 0 && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 rounded-md text-xs text-amber-800 dark:text-amber-300 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                <span>Notice on Chronological Sequence:</span>
              </div>
              <ul className="list-disc list-inside pl-1 text-[11px] space-y-0.5">
                {dateWarnings.map((warn, i) => (
                  <li key={i}>{warn}</li>
                ))}
              </ul>
              <span className="text-[10px] text-amber-700/80 dark:text-amber-400 block pt-1">
                (You may still proceed if this reflects exceptional administrative circumstances.)
              </span>
            </div>
          )}

          {/* Row 3: Result (Optional) */}
          <div className="space-y-1 pt-1">
            <label htmlFor="result" className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
              <span>7. RESULT</span>
              <span className="text-[10px] text-slate-400 font-normal">Case Outcome / Verdict (Optional)</span>
            </label>
            <div className="relative">
              <input
                id="result"
                type="text"
                value={result}
                onChange={(e) => setResult(e.target.value)}
                placeholder="e.g. Allowed, Dismissed, Disposed of, Rule Absolute"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-[#0e1915] border border-[#cbd5cf] dark:border-[#2a4237] rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#006a4e] focus:ring-2 focus:ring-[#006a4e]/20 font-medium"
              />
              {result && (
                <button
                  type="button"
                  onClick={() => setResult('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  title="Clear Result"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Row 4: Remarks (Optional) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="remarks" className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>8. REMARKS</span>
                <span className="text-[10px] text-slate-400 font-normal ml-2">Optional</span>
              </label>
              <span className="text-[10px] text-slate-400">
                {remarks.length} character{remarks.length === 1 ? '' : 's'}
              </span>
            </div>

            <textarea
              id="remarks"
              rows={3}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Enter any additional court volume remarks, bench information, or notes..."
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-[#0e1915] border border-[#cbd5cf] dark:border-[#2a4237] rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#006a4e] focus:ring-2 focus:ring-[#006a4e]/20"
            />

            {/* Clickable Quick Presets */}
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>Quick-insert preset notes:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {COMMON_REMARKS_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setRemarks((prev) => {
                        const trimmed = prev.trim();
                        if (!trimmed) return preset;
                        if (trimmed.includes(preset)) return prev;
                        return `${trimmed}; ${preset}`;
                      });
                    }}
                    className="px-2 py-0.5 text-[10px] bg-[#f4f8f6] dark:bg-[#15241e] hover:bg-[#e8f5ef] dark:hover:bg-emerald-950/50 text-slate-600 dark:text-slate-300 hover:text-[#006a4e] dark:hover:text-emerald-300 border border-[#dce6e0] dark:border-[#1f332a] rounded-md transition-colors"
                  >
                    + {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 5: Justice Name */}
          <div className="space-y-1 pt-1">
            <label htmlFor="justiceName" className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
              <span>9. JUSTICE NAME</span>
              <span className="text-[10px] text-slate-400 font-normal">Presiding Judge / Bench</span>
            </label>
            <div className="relative">
              <input
                id="justiceName"
                type="text"
                value={justiceName}
                onChange={(e) => setJusticeName(e.target.value)}
                placeholder="e.g. Hon. Justice M. Rahman, Bench II"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-[#0e1915] border border-[#cbd5cf] dark:border-[#2a4237] rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#006a4e] focus:ring-2 focus:ring-[#006a4e]/20 font-medium"
              />
              {justiceName && (
                <button
                  type="button"
                  onClick={() => setJusticeName('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  title="Clear Justice Name"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Form Actions Footer */}
        <div className="px-6 py-3.5 bg-[#f8fbf9] dark:bg-[#0e1915] border-t border-[#dce6e0] dark:border-[#1f332a] flex items-center justify-between rounded-b-xl">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Press <kbd className="px-1.5 py-0.5 bg-[#e8f5ef] dark:bg-[#1a2e25] text-[#006a4e] dark:text-emerald-300 rounded font-mono text-[10px]">Ctrl+S</kbd> to save immediately
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetForm}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-[#e8f5ef] dark:hover:bg-[#1a2e25] rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-lg shadow-xs transition-all ${
                isSubmitting
                  ? 'bg-gradient-to-r from-[#006a4e] to-emerald-600 text-white animate-pulse shadow-md cursor-wait'
                  : 'bg-[#006a4e] hover:bg-[#00523c] active:bg-[#004130] text-white cursor-pointer hover:shadow-md'
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                  <span>Writing to Database...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Record (Ctrl+S)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
