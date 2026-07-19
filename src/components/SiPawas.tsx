import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Plus, 
  Calendar, 
  Building2, 
  CheckCircle, 
  Award, 
  ClipboardCheck, 
  AlertCircle, 
  User, 
  FileSignature, 
  X,
  Gauge,
  HelpCircle,
  TrendingUp,
  BookmarkCheck
} from 'lucide-react';
import { InspectorActivity, SiPawasInstrument, SchoolLevel, UserSession } from '../types';
import { LALAN_SCHOOLS } from '../data/mockData';

interface SiPawasProps {
  session: UserSession;
  activities: InspectorActivity[];
  instruments: SiPawasInstrument[];
  onAddActivity: (act: InspectorActivity) => void;
  onAddInstrument: (ins: SiPawasInstrument) => void;
}

export default function SiPawas({ 
  session, 
  activities, 
  instruments, 
  onAddActivity, 
  onAddInstrument 
}: SiPawasProps) {

  const canEdit = session.role === 'Korwil' || session.role === 'Pengawas' || session.role === 'Admin Korwil';

  const [activeSubTab, setActiveSubTab] = useState<'log' | 'instrument'>('log');
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
  const [isInstrumentModalOpen, setIsInstrumentModalOpen] = useState(false);
  const [selectedInstrument, setSelectedInstrument] = useState<SiPawasInstrument | null>(null);

  // Form states for log kegiatan
  const [actTitle, setActTitle] = useState('');
  const [actDate, setActDate] = useState('2026-07-18');
  const [actSchool, setActSchool] = useState('SDN 1 Karang Agung');
  const [actType, setActType] = useState<'Academic' | 'Managerial' | 'Monitoring'>('Academic');
  const [actNotes, setActNotes] = useState('');
  const [actRecommendations, setActRecommendations] = useState('');

  // Form states for SI PAWAS instrument
  const [insDate, setInsDate] = useState('2026-07-18');
  const [insLevel, setInsLevel] = useState<SchoolLevel>('SD');
  const [insSchool, setInsSchool] = useState('SDN 1 Karang Agung');
  const [insHeadmaster, setInsHeadmaster] = useState('');
  const [insManagerial, setInsManagerial] = useState(80);
  const [insAcademic, setInsAcademic] = useState(80);
  const [insInspector, setInsInspector] = useState('Sigit Wibowo, S.Pd., M.Si.');
  const [insFindings, setInsFindings] = useState('');
  const [insRecommendations, setInsRecommendations] = useState('');
  
  // Checklist states
  const [chKurikulum, setChKurikulum] = useState(false);
  const [chRpp, setChRpp] = useState(false);
  const [chAbsensi, setChAbsensi] = useState(false);
  const [chBukuInduk, setChBukuInduk] = useState(false);
  const [chEvaluasi, setChEvaluasi] = useState(false);
  const [chSarpras, setChSarpras] = useState(false);

  const handleLevelChangeInInsForm = (lvl: SchoolLevel) => {
    setInsLevel(lvl);
    const schools = LALAN_SCHOOLS[lvl];
    if (schools && schools.length > 0) {
      setInsSchool(schools[0]);
    }
  };

  const handleLevelChangeInActForm = (lvl: SchoolLevel) => {
    const schools = LALAN_SCHOOLS[lvl];
    if (schools && schools.length > 0) {
      setActSchool(schools[0]);
    }
  };

  const handleAddActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actTitle.trim() || !actNotes.trim()) {
      alert('Judul kegiatan dan catatan wajib diisi!');
      return;
    }

    const payload: InspectorActivity = {
      id: 'AC' + Date.now(),
      title: actTitle,
      date: actDate,
      schoolVisited: actSchool,
      type: actType,
      notes: actNotes,
      recommendations: actRecommendations || 'Pertahankan kinerja baik.',
      reporterName: session.role === 'Korwil' ? 'Sigit Wibowo, S.Pd., M.Si. (Korwil)' : 'Tim Pengawas Lalan'
    };

    onAddActivity(payload);
    setIsActivityModalOpen(false);
    // reset
    setActTitle('');
    setActNotes('');
    setActRecommendations('');
  };

  const handleAddInstrumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!insHeadmaster.trim() || !insFindings.trim()) {
      alert('Nama Kepala Sekolah dan Temuan Supervisi wajib diisi!');
      return;
    }

    const payload: SiPawasInstrument = {
      id: 'INS' + Date.now(),
      visitDate: insDate,
      schoolName: insSchool,
      headmasterName: insHeadmaster,
      level: insLevel,
      managerialScore: insManagerial,
      academicScore: insAcademic,
      checklist: {
        hasKurikulum: chKurikulum,
        hasRpp: chRpp,
        hasAbsensi: chAbsensi,
        hasBukuInduk: chBukuInduk,
        hasEvaluasiBelajar: chEvaluasi,
        hasSarprasAdequate: chSarpras
      },
      findings: insFindings,
      recommendations: insRecommendations || 'Tingkatkan pengawasan internal.',
      inspectorName: insInspector
    };

    onAddInstrument(payload);
    setIsInstrumentModalOpen(false);
    // reset
    setInsHeadmaster('');
    setInsFindings('');
    setInsRecommendations('');
    setChKurikulum(false);
    setChRpp(false);
    setChAbsensi(false);
    setChBukuInduk(false);
    setChEvaluasi(false);
    setChSarpras(false);
  };

  return (
    <div className="space-y-6" id="sipawas-view">
      {/* SEKSI DAFTAR PENGAWAS (GEOMETRIC BALANCE THEME) */}
      <div className="bg-white p-6 rounded border border-slate-200 shadow-sm" id="inspectors-section">
        <div className="border-l-4 border-amber-500 pl-4 mb-6">
          <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider">Aplikasi SI PAWAS Pengawas Sekolah</h3>
          <p className="text-xs text-slate-500 mt-1">Silakan klik nama pengawas di bawah ini untuk mengakses dashboard aplikasi pengawas masing-masing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Pengawas 1: SIGIT NUGROHO */}
          <a 
            href="https://sistem-pengawas-sekolah-sd-sigit-nugroho.ai.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between p-5 bg-indigo-50 hover:bg-indigo-900 border-2 border-indigo-200 hover:border-indigo-900 rounded transition-all shadow-sm hover:shadow-md cursor-pointer text-indigo-950 hover:text-white"
          >
            <div>
              <div className="w-10 h-10 bg-indigo-600 group-hover:bg-amber-500 text-white group-hover:text-indigo-950 rounded flex items-center justify-center font-bold mb-4 transition-colors font-mono">
                01
              </div>
              <h4 className="font-extrabold text-sm tracking-tight uppercase leading-snug">SIGIT NUGROHO, SPd.SD., M.Si</h4>
              <p className="text-[11px] opacity-75 mt-1">Pengawas Sekolah Dasar (SD)</p>
            </div>
            <div className="mt-6 pt-3 border-t border-indigo-200/60 group-hover:border-indigo-800 text-[11px] font-bold tracking-wider uppercase text-indigo-600 group-hover:text-amber-400 flex items-center justify-between">
              <span>Buka Aplikasi</span>
              <span>→</span>
            </div>
          </a>

          {/* Pengawas 2: TUKIRIN */}
          <div 
            className="flex flex-col justify-between p-5 bg-slate-50 border border-slate-200 rounded shadow-sm opacity-80"
          >
            <div>
              <div className="w-10 h-10 bg-slate-200 text-slate-600 rounded flex items-center justify-center font-bold mb-4 font-mono">
                02
              </div>
              <h4 className="font-bold text-sm tracking-tight uppercase leading-snug text-slate-700">TUKIRIN, S.Pd.SD</h4>
              <p className="text-[11px] text-slate-500 mt-1">Pengawas Sekolah Dasar (SD)</p>
            </div>
            <div className="mt-6 pt-3 border-t border-slate-200 text-[11px] font-medium tracking-wider uppercase text-slate-400 flex items-center justify-between">
              <span>Belum Aktif</span>
              <span>•</span>
            </div>
          </div>

          {/* Pengawas 3: SARTIAH */}
          <div 
            className="flex flex-col justify-between p-5 bg-slate-50 border border-slate-200 rounded shadow-sm opacity-80"
          >
            <div>
              <div className="w-10 h-10 bg-slate-200 text-slate-600 rounded flex items-center justify-center font-bold mb-4 font-mono">
                03
              </div>
              <h4 className="font-bold text-sm tracking-tight uppercase leading-snug text-slate-700">SARTIAH, S.Pd</h4>
              <p className="text-[11px] text-slate-500 mt-1">Pengawas Sekolah Dasar (SD) / PAUD</p>
            </div>
            <div className="mt-6 pt-3 border-t border-slate-200 text-[11px] font-medium tracking-wider uppercase text-slate-400 flex items-center justify-between">
              <span>Belum Aktif</span>
              <span>•</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sub tabs */}
      <div className="flex border-b border-slate-200 justify-between items-center">
        <div className="flex">
          <button
            onClick={() => setActiveSubTab('log')}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeSubTab === 'log'
                ? 'border-indigo-600 text-indigo-600 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
            id="sipawas-subtab-log"
          >
            Log Kunjungan Pengawas
          </button>
          <button
            onClick={() => setActiveSubTab('instrument')}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
              activeSubTab === 'instrument'
                ? 'border-indigo-600 text-indigo-600 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
            id="sipawas-subtab-instrument"
          >
            Instrumen Supervisi SI PAWAS
          </button>
        </div>
      </div>

      {/* LOG KUNJUNGAN CONTENT */}
      {activeSubTab === 'log' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Agenda & Log Kegiatan Pengawas</h3>
            <p className="text-xs text-slate-500">Rekaman historis kunjungan dan pembinaan akademis/manajerial oleh pengawas sekolah di Kecamatan Lalan</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="activities-grid">
            {activities.map((act) => (
              <div key={act.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between" id={`activity-card-${act.id}`}>
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      act.type === 'Academic' 
                        ? 'bg-pink-100 text-pink-700' 
                        : act.type === 'Managerial' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-amber-100 text-amber-700'
                    }`}>
                      {act.type === 'Academic' ? 'Akademik' : act.type === 'Managerial' ? 'Manajerial' : 'Monev Sarpras'}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1" />
                      {act.date}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-950 text-base leading-snug">{act.title}</h4>
                  
                  <div className="flex items-center text-xs text-blue-700 font-semibold mt-2">
                    <Building2 className="w-4 h-4 mr-1.5 text-blue-500" />
                    {act.schoolVisited}
                  </div>

                  <p className="text-xs text-slate-600 mt-2.5 bg-slate-50 p-3 rounded-lg border border-slate-100/50 leading-relaxed">
                    {act.notes}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col gap-1 text-xs">
                  <div className="text-slate-600">
                    <span className="font-bold text-slate-700">Rekomendasi:</span> {act.recommendations}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1 text-right">
                    Dilaporkan oleh: {act.reporterName}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INSTRUMEN SI PAWAS CONTENT */}
      {activeSubTab === 'instrument' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">SI PAWAS - Hasil Evaluasi Standar Sekolah</h3>
              <p className="text-xs text-slate-500">Evaluasi formal delapan standar nasional pendidikan oleh pengawas dengan skor manajerial dan akademik</p>
            </div>
            <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-100 flex items-center space-x-2 text-xs font-mono font-bold text-blue-800">
              <Gauge className="w-4 h-4" />
              <span>Target Minimal Kelayakan: 75 / 100</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="instruments-grid">
            {instruments.map((ins) => {
              const checklistCount = Object.values(ins.checklist).filter(Boolean).length;
              const totalChecklist = Object.keys(ins.checklist).length;
              const averageScore = (ins.managerialScore + ins.academicScore) / 2;

              return (
                <div key={ins.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all flex flex-col justify-between" id={`instrument-card-${ins.id}`}>
                  {/* Card Header with Score Dial */}
                  <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm tracking-tight">{ins.schoolName}</h4>
                      <p className="text-[11px] text-slate-400 flex items-center mt-0.5 font-mono">
                        <Calendar className="w-3 h-3 mr-1 text-blue-400" />
                        Supervisi: {ins.visitDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className={`px-2.5 py-1 rounded text-xs font-bold font-mono ${
                        averageScore >= 85 
                          ? 'bg-green-600 text-white' 
                          : averageScore >= 75 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-amber-500 text-white'
                      }`}>
                        Skor Rerata: {averageScore}
                      </div>
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="p-4 space-y-3.5 text-xs text-slate-700">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span className="text-slate-500">Kepala Sekolah:</span>
                      <span className="font-bold text-slate-800">{ins.headmasterName}</span>
                    </div>

                    {/* Score Bar */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-slate-500 block mb-1">Skor Manajerial:</span>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="bg-blue-600 h-full" style={{ width: `${ins.managerialScore}%` }} />
                          </div>
                          <span className="font-bold font-mono">{ins.managerialScore}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-slate-500 block mb-1">Skor Akademik:</span>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="bg-purple-600 h-full" style={{ width: `${ins.academicScore}%` }} />
                          </div>
                          <span className="font-bold font-mono">{ins.academicScore}</span>
                        </div>
                      </div>
                    </div>

                    {/* Standard Checklist Indicators */}
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-slate-500">Pemenuhan Standar Mutu:</span>
                        <span className="font-bold text-slate-800 font-mono">{checklistCount}/{totalChecklist} Terpenuhi</span>
                      </div>
                      <div className="flex gap-1">
                        {Object.entries(ins.checklist).map(([key, value], idx) => (
                          <div 
                            key={idx}
                            title={`${key.replace('has', '')}: ${value ? 'Ya' : 'Tidak'}`}
                            className={`flex-1 h-2 rounded ${value ? 'bg-green-500' : 'bg-slate-200'}`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-3">
                      <span className="font-bold text-slate-800 block">Temuan Utama:</span>
                      <p className="text-slate-600 italic mt-0.5 line-clamp-2">{ins.findings}</p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="bg-slate-50 px-4 py-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Pengawas: {ins.inspectorName}</span>
                    <button 
                      onClick={() => setSelectedInstrument(ins)}
                      className="text-blue-600 hover:underline font-bold"
                    >
                      Buka Dokumen Penuh
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL CATAT KUNJUNGAN BARU */}
      <AnimatePresence>
        {isActivityModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col"
              id="activity-modal"
            >
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ClipboardCheck className="w-5 h-5 text-blue-400" />
                  <h4 className="font-bold text-sm tracking-tight">Catat Kunjungan / Kegiatan Pengawas</h4>
                </div>
                <button onClick={() => setIsActivityModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddActivitySubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Judul Agenda / Supervisi</label>
                  <input
                    type="text"
                    required
                    value={actTitle}
                    onChange={(e) => setActTitle(e.target.value)}
                    placeholder="Contoh: Pembinaan Administrasi & Silabus Merdeka"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Tanggal Kunjungan</label>
                    <input
                      type="date"
                      required
                      value={actDate}
                      onChange={(e) => setActDate(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Kategori Kegiatan</label>
                    <select
                      value={actType}
                      onChange={(e) => setActType(e.target.value as any)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      <option value="Academic">Supervisi Akademis</option>
                      <option value="Managerial">Supervisi Manajerial</option>
                      <option value="Monitoring">Monitoring & Monev Sarpras</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Jenjang Sekolah</label>
                    <select
                      onChange={(e) => handleLevelChangeInActForm(e.target.value as SchoolLevel)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      <option value="SD">SD (Sekolah Dasar)</option>
                      <option value="PAUD">PAUD (KB-TKK)</option>
                      <option value="SMP">SMP</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Sekolah Sasaran</label>
                    <select
                      value={actSchool}
                      onChange={(e) => setActSchool(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      {Object.values(LALAN_SCHOOLS).flat().map((sch) => (
                        <option key={sch} value={sch}>{sch}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Catatan Hasil Kunjungan</label>
                  <textarea
                    rows={3}
                    required
                    value={actNotes}
                    onChange={(e) => setActNotes(e.target.value)}
                    placeholder="Tulis ringkasan hasil pemantauan, proses supervisi, atau masalah yang dijumpai..."
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Saran / Rekomendasi Pengawas</label>
                  <textarea
                    rows={2}
                    value={actRecommendations}
                    onChange={(e) => setActRecommendations(e.target.value)}
                    placeholder="Langkah perbaikan konkret yang wajib dilakukan sekolah sasaran..."
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsActivityModalOpen(false)}
                    className="px-4 py-2 text-sm font-semibold text-slate-500 bg-slate-50 rounded-lg"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm"
                  >
                    Simpan Kegiatan
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL INSTRUMEN SUPERVISI BARU */}
      <AnimatePresence>
        {isInstrumentModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col"
              id="instrument-modal"
            >
              <div className="px-6 py-4 bg-blue-600 text-white flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileSignature className="w-5 h-5 text-white" />
                  <h4 className="font-bold text-sm tracking-tight">Formulir Instrumen Supervisi Kelayakan Sekolah</h4>
                </div>
                <button onClick={() => setIsInstrumentModalOpen(false)} className="text-white hover:text-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddInstrumentSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[80vh]">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Jenjang Sekolah</label>
                    <select
                      value={insLevel}
                      onChange={(e) => handleLevelChangeInInsForm(e.target.value as SchoolLevel)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      <option value="SD">SD (Sekolah Dasar)</option>
                      <option value="PAUD">PAUD (KB-TKK)</option>
                      <option value="SMP">SMP</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Sekolah Sasaran</label>
                    <select
                      value={insSchool}
                      onChange={(e) => setInsSchool(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      {LALAN_SCHOOLS[insLevel]?.map((sch) => (
                        <option key={sch} value={sch}>{sch}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Nama Kepala Sekolah</label>
                    <input
                      type="text"
                      required
                      value={insHeadmaster}
                      onChange={(e) => setInsHeadmaster(e.target.value)}
                      placeholder="Nama lengkap dan gelar"
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-sm text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Tanggal Visitasi</label>
                    <input
                      type="date"
                      required
                      value={insDate}
                      onChange={(e) => setInsDate(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono text-slate-800"
                    />
                  </div>
                </div>

                {/* Score Sliders */}
                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Skor Manajerial ({insManagerial})</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={insManagerial}
                      onChange={(e) => setInsManagerial(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <span className="text-[10px] text-slate-400 mt-1 block">Rencana Anggaran, Administrasi, Rapor Mutu</span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Skor Akademik ({insAcademic})</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={insAcademic}
                      onChange={(e) => setInsAcademic(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                    <span className="text-[10px] text-slate-400 mt-1 block">Silabus/RPP, Kualitas Mengajar, Penilaian Siswa</span>
                  </div>
                </div>

                {/* Administrative Checklist */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Checklist Pemenuhan Administrasi Standar</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <label className="flex items-center text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={chKurikulum}
                        onChange={(e) => setChKurikulum(e.target.checked)}
                        className="mr-2 rounded text-blue-600"
                      />
                      Memiliki Kurikulum (KOSP/KTSP)
                    </label>

                    <label className="flex items-center text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={chRpp}
                        onChange={(e) => setChRpp(e.target.checked)}
                        className="mr-2 rounded text-blue-600"
                      />
                      Memiliki RPP/Modul Ajar Guru
                    </label>

                    <label className="flex items-center text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={chAbsensi}
                        onChange={(e) => setChAbsensi(e.target.checked)}
                        className="mr-2 rounded text-blue-600"
                      />
                      Memiliki Buku Absensi Guru & Siswa
                    </label>

                    <label className="flex items-center text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={chBukuInduk}
                        onChange={(e) => setChBukuInduk(e.target.checked)}
                        className="mr-2 rounded text-blue-600"
                      />
                      Memiliki Buku Induk Siswa Lengkap
                    </label>

                    <label className="flex items-center text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={chEvaluasi}
                        onChange={(e) => setChEvaluasi(e.target.checked)}
                        className="mr-2 rounded text-blue-600"
                      />
                      Memiliki Program Evaluasi Belajar
                    </label>

                    <label className="flex items-center text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={chSarpras}
                        onChange={(e) => setChSarpras(e.target.checked)}
                        className="mr-2 rounded text-blue-600"
                      />
                      Ketersediaan Sarana & Prasarana Layak
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Temuan / Catatan Khusus Pengawas</label>
                  <textarea
                    rows={2}
                    required
                    value={insFindings}
                    onChange={(e) => setInsFindings(e.target.value)}
                    placeholder="Uraikan temuan/kondisi riil yang dijumpai di lapangan..."
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Rekomendasi / Solusi Pengawas</label>
                  <textarea
                    rows={2}
                    value={insRecommendations}
                    onChange={(e) => setInsRecommendations(e.target.value)}
                    placeholder="Rencana tindak lanjut dan perbaikan yang wajib dijalankan oleh kepala sekolah sasaran..."
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsInstrumentModalOpen(false)}
                    className="px-4 py-2 text-sm font-semibold text-slate-500 bg-slate-50 rounded-lg"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
                  >
                    Simpan Instrumen SI PAWAS
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* VIEW DETAILS OF AN INSTRUMENT */}
      <AnimatePresence>
        {selectedInstrument && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col"
              id="instrument-detail-modal"
            >
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BookmarkCheck className="w-5 h-5 text-blue-400" />
                  <h4 className="font-bold text-sm tracking-tight">Lembar Evaluasi Standar Pendidikan - SI PAWAS</h4>
                </div>
                <button onClick={() => setSelectedInstrument(null)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh] text-sm">
                <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                  <div>
                    <h5 className="text-lg font-bold text-slate-900">{selectedInstrument.schoolName}</h5>
                    <p className="text-xs text-slate-500 mt-1">Kepala Sekolah: <span className="font-bold text-slate-800">{selectedInstrument.headmasterName}</span></p>
                  </div>
                  <div className="text-right">
                    <span className="bg-slate-100 text-slate-800 px-2.5 py-1 rounded text-xs font-bold font-mono">
                      Visitasi: {selectedInstrument.visitDate}
                    </span>
                    <p className="text-[10px] text-slate-400 font-mono mt-1">Jenjang: {selectedInstrument.level}</p>
                  </div>
                </div>

                {/* Score Indicators */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Skor Kinerja Manajerial</span>
                    <span className="text-3xl font-bold font-mono text-blue-600 block mt-1">{selectedInstrument.managerialScore}</span>
                    <span className="text-[10px] text-slate-500 block mt-1">Kerapian Dokumen & RKAS</span>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Skor Supervisi Akademik</span>
                    <span className="text-3xl font-bold font-mono text-purple-600 block mt-1">{selectedInstrument.academicScore}</span>
                    <span className="text-[10px] text-slate-500 block mt-1">Kelayakan RPP & Mutu KBM</span>
                  </div>
                </div>

                {/* Administrative Checklist Detail */}
                <div>
                  <h6 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Kelengkapan Administrasi & Standar Nasional</h6>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <div className="flex items-center text-xs">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-white ${selectedInstrument.checklist.hasKurikulum ? 'bg-green-500' : 'bg-red-500'}`}>
                        {selectedInstrument.checklist.hasKurikulum ? '✓' : '✗'}
                      </span>
                      <span>Kurikulum Tingkat Satuan Pendidikan (KTSP/KOSP)</span>
                    </div>

                    <div className="flex items-center text-xs">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-white ${selectedInstrument.checklist.hasRpp ? 'bg-green-500' : 'bg-red-500'}`}>
                        {selectedInstrument.checklist.hasRpp ? '✓' : '✗'}
                      </span>
                      <span>RPP / Modul Ajar Terstruktur Guru</span>
                    </div>

                    <div className="flex items-center text-xs">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-white ${selectedInstrument.checklist.hasAbsensi ? 'bg-green-500' : 'bg-red-500'}`}>
                        {selectedInstrument.checklist.hasAbsensi ? '✓' : '✗'}
                      </span>
                      <span>Buku Absensi & Mutasi Guru/Siswa</span>
                    </div>

                    <div className="flex items-center text-xs">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-white ${selectedInstrument.checklist.hasBukuInduk ? 'bg-green-500' : 'bg-red-500'}`}>
                        {selectedInstrument.checklist.hasBukuInduk ? '✓' : '✗'}
                      </span>
                      <span>Buku Induk Register Siswa lengkap</span>
                    </div>

                    <div className="flex items-center text-xs">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-white ${selectedInstrument.checklist.hasEvaluasiBelajar ? 'bg-green-500' : 'bg-red-500'}`}>
                        {selectedInstrument.checklist.hasEvaluasiBelajar ? '✓' : '✗'}
                      </span>
                      <span>Program & Dokumen Evaluasi Belajar</span>
                    </div>

                    <div className="flex items-center text-xs">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-white ${selectedInstrument.checklist.hasSarprasAdequate ? 'bg-green-500' : 'bg-red-500'}`}>
                        {selectedInstrument.checklist.hasSarprasAdequate ? '✓' : '✗'}
                      </span>
                      <span>Ketersediaan Sarpras Kelas Layak</span>
                    </div>
                  </div>
                </div>

                {/* Findings & Recommendations */}
                <div className="space-y-4">
                  <div>
                    <h6 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1 text-blue-600" />
                      Temuan & Catatan Pengawas:
                    </h6>
                    <p className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-slate-700 text-sm whitespace-pre-line leading-relaxed">
                      {selectedInstrument.findings}
                    </p>
                  </div>

                  <div>
                    <h6 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center">
                      <FileSignature className="w-4 h-4 mr-1 text-purple-600" />
                      Rekomendasi Tindak Lanjut:
                    </h6>
                    <p className="bg-purple-50/20 p-3 rounded-lg border border-purple-100 text-slate-700 text-sm whitespace-pre-line leading-relaxed">
                      {selectedInstrument.recommendations}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-xs text-slate-400">
                  <span>Pemeriksa Lapangan: <span className="font-bold text-slate-600">{selectedInstrument.inspectorName}</span></span>
                  <button 
                    onClick={() => setSelectedInstrument(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2 rounded text-xs transition-colors"
                  >
                    Tutup Lembar Hasil
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
