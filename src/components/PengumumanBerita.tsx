import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Plus, 
  Search, 
  Calendar, 
  User, 
  Pin, 
  X, 
  FileText, 
  Megaphone,
  Check
} from 'lucide-react';
import { Announcement, AnnouncementType, UserSession } from '../types';

interface PengumumanBeritaProps {
  session: UserSession;
  announcements: Announcement[];
  onAddAnnouncement: (ann: Announcement) => void;
}

export default function PengumumanBerita({ 
  session, 
  announcements, 
  onAddAnnouncement 
}: PengumumanBeritaProps) {

  const canPost = session.role === 'Korwil' || session.role === 'Admin Korwil';

  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<AnnouncementType | 'All'>('All');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  // Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState<AnnouncementType>('Operational');
  const [formContent, setFormContent] = useState('');
  const [formIsPinned, setFormIsPinned] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) {
      alert('Judul dan isi pengumuman wajib diisi!');
      return;
    }

    const payload: Announcement = {
      id: 'A' + Date.now(),
      title: formTitle,
      content: formContent,
      type: formType,
      date: new Date().toISOString().split('T')[0],
      author: session.role === 'Korwil' 
        ? 'Sigit Nugroho, S.Pd.SD., M.Si (Korwil)' 
        : session.role === 'Admin Korwil'
          ? 'Admin Kantor Korwil'
          : 'Operator Dinas Lalan',
      isPinned: formIsPinned
    };

    onAddAnnouncement(payload);
    setIsModalOpen(false);
    // Reset
    setFormTitle('');
    setFormContent('');
    setFormIsPinned(false);
  };

  // Filter Logic
  const filteredAnnouncements = announcements.filter((ann) => {
    const matchesSearch = 
      ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ann.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'All' || ann.type === filterType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6" id="announcements-view">
      {/* Upper header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center">
            <Megaphone className="w-5 h-5 text-amber-500 mr-2" />
            Pusat Informasi & Pengumuman Operasional Lalan
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Media resmi penyebaran surat keputusan, petunjuk teknis, surat edaran, dan berita pendidikan Kecamatan Lalan</p>
        </div>

        {canPost && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-extrabold px-4 py-2.5 rounded transition-colors flex items-center shadow-md uppercase tracking-wider"
            id="btn-new-announcement"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Buat Pengumuman
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari judul atau isi pengumuman..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800"
            id="search-announcements"
          />
        </div>

        <div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as AnnouncementType | 'All')}
            className="w-full px-3 py-2.5 bg-white text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800"
            id="filter-announcement-type"
          >
            <option value="All">Semua Jenis Informasi</option>
            <option value="Circular">Surat Edaran (Circular)</option>
            <option value="Operational">Operasional Sekolah</option>
            <option value="News">Berita & Kegiatan Umum</option>
          </select>
        </div>
      </div>

      {/* Announcements List / Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="announcements-grid">
        <AnimatePresence mode="popLayout">
          {filteredAnnouncements.map((ann) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={ann.id}
              className={`p-5 rounded-xl border transition-all flex flex-col justify-between hover:shadow-md ${
                ann.isPinned 
                  ? 'bg-amber-50/40 border-amber-200/80 hover:bg-amber-50' 
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
              id={`announcement-card-${ann.id}`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    ann.type === 'Circular' 
                      ? 'bg-red-100 text-red-700' 
                      : ann.type === 'Operational' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                  }`}>
                    {ann.type === 'Circular' ? 'Surat Edaran' : ann.type === 'Operational' ? 'Operasional' : 'Berita'}
                  </span>
                  <div className="flex items-center space-x-2 text-slate-500">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1" />
                      {ann.date}
                    </span>
                    {ann.isPinned && (
                      <span className="flex items-center text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded text-[9px] font-bold">
                        <Pin className="w-2.5 h-2.5 mr-0.5 fill-amber-600" />
                        SEMATAN
                      </span>
                    )}
                  </div>
                </div>

                <h4 className="font-bold text-slate-900 text-base leading-snug line-clamp-1">{ann.title}</h4>
                <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed whitespace-pre-line">{ann.content}</p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>Penulis: {ann.author}</span>
                <button
                  onClick={() => setSelectedAnnouncement(ann)}
                  className="text-blue-600 hover:underline font-bold"
                >
                  Selengkapnya &rarr;
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {filteredAnnouncements.length === 0 && (
          <div className="col-span-full py-12 text-center bg-white border border-slate-200 rounded-xl">
            <p className="text-slate-500 text-sm">Tidak ada pengumuman atau berita yang terdaftar.</p>
          </div>
        )}
      </div>

      {/* BUAT PENGUMUMUMAN MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col"
              id="announcement-modal"
            >
              <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Megaphone className="w-5 h-5 text-blue-400" />
                  <h4 className="font-bold text-sm tracking-tight">Buat Pengumuman Baru</h4>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Judul Informasi</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Contoh: Petunjuk Pelaksanaan Asesmen Nasional 2026"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Kategori Informasi</label>
                    <select
                      value={formType}
                      onChange={(e) => setFormType(e.target.value as AnnouncementType)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800"
                    >
                      <option value="Operational">Operasional Sekolah</option>
                      <option value="Circular">Surat Edaran (Circular)</option>
                      <option value="News">Berita & Kegiatan Umum</option>
                    </select>
                  </div>

                  <div className="flex items-center pt-5">
                    <label className="flex items-center text-xs font-bold text-slate-700 uppercase tracking-wider cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formIsPinned}
                        onChange={(e) => setFormIsPinned(e.target.checked)}
                        className="mr-2 rounded text-blue-600 focus:ring-blue-500"
                      />
                      Sematkan di Atas (Pin)
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Isi Detail Informasi</label>
                  <textarea
                    rows={6}
                    required
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    placeholder="Tulis lengkap pengumuman, petunjuk teknis, atau isi berita di sini..."
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm text-slate-800"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-sm font-semibold text-slate-500 bg-slate-50 rounded-lg"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm"
                  >
                    Kirim Informasi
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* VIEW FULL DETAILS MODAL */}
      <AnimatePresence>
        {selectedAnnouncement && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col"
              id="announcement-detail-modal"
            >
              <div className="px-6 py-4 bg-indigo-900 text-white flex items-center justify-between border-b-2 border-amber-500">
                <div className="flex items-center space-x-2">
                  <Bell className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-sm">Baca Detail Pengumuman</span>
                </div>
                <button onClick={() => setSelectedAnnouncement(null)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 overflow-y-auto max-h-[75vh]">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    selectedAnnouncement.type === 'Circular' 
                      ? 'bg-red-100 text-red-700' 
                      : selectedAnnouncement.type === 'Operational' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                  }`}>
                    {selectedAnnouncement.type === 'Circular' ? 'Surat Edaran' : selectedAnnouncement.type === 'Operational' ? 'Operasional' : 'Berita'}
                  </span>
                  <span className="text-xs text-slate-500 font-mono flex items-center">
                    <Calendar className="w-4 h-4 mr-1 text-slate-400" />
                    Diterbitkan: {selectedAnnouncement.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 leading-snug">{selectedAnnouncement.title}</h3>
                
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {selectedAnnouncement.content}
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Ditandatangani oleh: <span className="font-bold text-slate-600">{selectedAnnouncement.author}</span></span>
                  <button
                    onClick={() => setSelectedAnnouncement(null)}
                    className="bg-indigo-900 hover:bg-indigo-950 text-white font-bold px-4 py-2 rounded text-xs transition-colors"
                  >
                    Selesai Membaca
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
