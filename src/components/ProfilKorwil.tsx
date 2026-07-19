import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Users, 
  Camera, 
  Upload, 
  RefreshCw, 
  Edit2, 
  Check, 
  BookOpen, 
  FileText, 
  ShieldCheck, 
  Award, 
  Info,
  ChevronRight,
  Briefcase,
  Trash2,
  Plus
} from 'lucide-react';
import { UserSession } from '../types';

interface Member {
  id: string;
  name: string;
  role: string;
  category: 'korwil' | 'fungsional' | 'bidang' | 'staf' | 'penunjang';
  isPlaceholder?: boolean;
}

const DEFAULT_MEMBERS: Member[] = [
  // Ka. Korwil
  { id: 'korwil_1', name: 'SIGIT NUGROHO, S.Pd.SD., M.Si', role: 'Ka. KORWIL', category: 'korwil' },
  
  // Kelompok Jabatan Fungsional
  { id: 'fung_1', name: 'SARTIAH, S.Pd.', role: 'PENGAWAS TK/SD WIL. 1', category: 'fungsional' },
  { id: 'fung_2', name: 'Dra. ACHIDANNAZWA, M.M.', role: 'PENGAWAS SMP', category: 'fungsional' },
  { id: 'fung_3', name: 'SUKARNI, S.Pd.SD', role: 'PENGAWAS TK/SD WIL. 2', category: 'fungsional' },
  { id: 'fung_4', name: 'RIFA\'I, S.Pd.SD., M.Si', role: 'PENILIK PAUD/PNF', category: 'fungsional' },
  { id: 'fung_5', name: 'SIGIT NUGROHO, S.Pd.SD., M.Si', role: 'PENGAWAS TK/SD WIL. 3', category: 'fungsional' },
  { id: 'fung_6', name: 'TUKIRIN, S.Pd.SD', role: 'PENGAWAS TK/SD WIL. 4', category: 'fungsional' },

  // Koordinator Bidang
  { id: 'bid_1', name: 'BANU LUKITA, S.Pd.SD', role: 'KEPEGAWAIAN/TU', category: 'bidang' },
  { id: 'bid_2', name: 'SUKNIYATUN KHASANAH, S.Pd.SD', role: 'BENDAHARA/KORUM', category: 'bidang' },
  { id: 'bid_3', name: '', role: 'SARANA DAN PRASARANA', category: 'bidang', isPlaceholder: true },
  { id: 'bid_4', name: '', role: 'PERENCANAAN', category: 'bidang', isPlaceholder: true },

  // Operator
  { id: 'staf_1', name: 'SYAIFUL MUSLIMIN, S.A.P', role: 'OPERATOR', category: 'staf' },
  { id: 'staf_2', name: 'SUGENG WAHYUDI, S.Kom', role: 'OPERATOR', category: 'staf' },
  { id: 'staf_3', name: 'TOMMY HURIYADI', role: 'OPERATOR', category: 'staf' },

  // Penunjang
  { id: 'pen_1', name: 'MARYANA', role: 'KEBERSIHAN', category: 'penunjang' },
  { id: 'pen_2', name: 'FAHRUR ROZI', role: 'PENJAGA', category: 'penunjang' },
];

const TUPOKSI_DATA = [
  {
    title: "Koordinator Wilayah (Korwil)",
    desc: "Memimpin, merencanakan, mengoordinasikan, membina, dan mengevaluasi seluruh kegiatan operasional pendidikan dasar, anak usia dini, dan non-formal di wilayah Kecamatan Lalan.",
    items: [
      "Mengoordinasikan pelaksanaan program pembinaan pendidik dan tenaga kependidikan.",
      "Melakukan koordinasi operasional pelayanan administrasi satuan pendidikan di Kecamatan Lalan.",
      "Membangun kemitraan dengan unsur pemerintah kecamatan, komite sekolah, dan masyarakat.",
      "Melaporkan berkala kondisi pendidikan, usulan guru, sarana, dan prasarana ke Dinas Pendidikan & Kebudayaan Kabupaten Musi Banyuasin.",
      "Membina disiplin, integritas, dan profesionalisme seluruh staf Korwil dan kepala sekolah se-Kecamatan Lalan."
    ]
  },
  {
    title: "Kelompok Jabatan Fungsional (Pengawas Sekolah & Penilik)",
    desc: "Melaksanakan pengawasan akademik dan manajerial pada sekolah, memberikan bimbingan, pembinaan, pemantauan standar nasional pendidikan, dan penilaian kinerja sekolah.",
    items: [
      "Menyusun program pengawasan akademik dan manajerial tahunan/semester.",
      "Melaksanakan supervisi klinis pembelajaran guru di kelas untuk menjamin kualitas pengajaran.",
      "Mengevaluasi kinerja kepala sekolah dalam tata kelola kelembagaan dan administrasi sekolah.",
      "Membina Kelompok Kerja Guru (KKG) dan Musyawarah Kerja Kepala Sekolah (MKKS).",
      "Memberikan rekomendasi peningkatan akreditasi dan mutu operasional satuan pendidikan binaan."
    ]
  },
  {
    title: "Urusan Kepegawaian & Tata Usaha (TU)",
    desc: "Mengelola administrasi persuratan, kearsipan, data kepegawaian staf dan guru, serta layanan umum kantor Korwil.",
    items: [
      "Mengelola registrasi surat masuk dan keluar secara tertib dan terorganisir.",
      "Memelihara database kepegawaian (nominatif guru, pangkat, golongan, berkala, mutasi, pensiun).",
      "Memproses pengusulan kenaikan pangkat, cuti, serta penilaian kinerja pegawai.",
      "Mempersiapkan kebutuhan logistik dan administrasi operasional harian kantor Korwil.",
      "Mengoordinasikan dokumentasi kegiatan resmi korwil."
    ]
  },
  {
    title: "Urusan Keuangan & Bendahara",
    desc: "Menyusun rencana anggaran belanja, mengelola pembukuan, pengeluaran keuangan kantor Korwil, dan laporan pertanggungjawaban.",
    items: [
      "Menyusun Rencana Kegiatan dan Anggaran Kantor (RKAK) Korwil.",
      "Mencatat seluruh transaksi penerimaan dan pengeluaran keuangan secara akuntabel.",
      "Mengurus pembayaran hak operasional, perjalanan dinas, dan tunjangan staf.",
      "Mempersiapkan Laporan Pertanggungjawaban (LPJ) keuangan bulanan dan tahunan.",
      "Mendampingi sekolah dalam administrasi kepatuhan dana BOS/operasional."
    ]
  },
  {
    title: "Staf Sarana & Prasarana",
    desc: "Melakukan inventarisasi aset, menghimpun usulan rehabilitasi fisik gedung sekolah, dan mengelola inventaris kantor.",
    items: [
      "Melakukan verifikasi fisik kondisi prasarana sekolah dasar dan menengah di Kecamatan Lalan.",
      "Menghimpun usulan renovasi/pembangunan ruang kelas baru (RKB) dan fasilitas sanitasi sekolah.",
      "Mengisi Kartu Inventaris Barang (KIB) aset bergerak dan tidak bergerak kantor Korwil.",
      "Melaporkan kerusakan infrastruktur sekolah darurat akibat bencana ke dinas kabupaten.",
      "Mendata bantuan alat peraga edukatif (APE), komputer, dan buku pelajaran."
    ]
  },
  {
    title: "Staf Perencanaan",
    desc: "Menyusun peta kebutuhan rombongan belajar, mendata proyeksi siswa, serta merancang program kerja strategis jangka pendek dan menengah.",
    items: [
      "Menganalisis proyeksi daya tampung siswa baru (PPDB) di wilayah Lalan.",
      "Menyusun rancangan program kerja strategis tahunan kantor Korwil Lalan.",
      "Mengoordinasikan sinkronisasi peta kebutuhan sebaran sekolah dasar dengan pertumbuhan penduduk.",
      "Mengumpulkan laporan evaluasi bulanan program kerja dari setiap seksi administrasi.",
      "Menghimpun data pokok perencanaan pendidikan tingkat kecamatan."
    ]
  },
  {
    title: "Operator Korwil",
    desc: "Mengelola sinkronisasi Data Pokok Pendidikan (Dapodik), melayani verval PTK dan PD di tingkat kecamatan.",
    items: [
      "Melakukan verifikasi dan validasi (verval) data pendidik, tenaga kependidikan (PTK), dan peserta didik (PD).",
      "Membantu pemecahan masalah (troubleshooting) sinkronisasi aplikasi Dapodik sekolah.",
      "Memvalidasi pengajuan akun belajar.id, kuota data, dan data spasial koordinat sekolah.",
      "Mengekstrak profil mutu pendidikan kecamatan berdasarkan rilis raport pendidikan nasional.",
      "Menyediakan data statistik pendidikan yang akurat untuk kebutuhan laporan kedinasan."
    ]
  },
  {
    title: "Urusan Kebersihan",
    desc: "Memelihara kebersihan, kerapian, keasrian gedung kantor dan halaman Korwil Lalan agar tercipta lingkungan kerja yang sehat.",
    items: [
      "Membersihkan ruang kerja korwil, ruang rapat, toilet, dan mushola setiap hari sebelum jam kerja dimulai.",
      "Memelihara keasrian halaman kantor, tanaman hias, dan pembuangan sampah berkala.",
      "Menyiapkan konsumsi ringan untuk rapat kedinasan atau kunjungan tamu dinas kabupaten.",
      "Menginventarisasi dan mengajukan kebutuhan alat-alat kebersihan kantor."
    ]
  },
  {
    title: "Urusan Penjaga Kantor",
    desc: "Melakukan pengamanan fisik gedung kantor Korwil Lalan, memantau keamanan lingkungan sekitar kantor 24 jam.",
    items: [
      "Membuka dan mengunci pintu gerbang serta pintu utama kantor sesuai jam kerja.",
      "Melakukan patroli pengamanan area kantor pada malam hari untuk mencegah tindak kriminalitas.",
      "Menjaga keselamatan fisik seluruh inventaris dinas, motor dinas, dan dokumen rahasia negara.",
      "Menerima tamu dinas di luar jam kerja resmi dan mencatatnya dalam buku jurnal penjagaan.",
      "Berkoordinasi dengan aparat kepolisian sektor Lalan jika terjadi situasi darurat."
    ]
  }
];

interface ProfilKorwilProps {
  session: UserSession;
}

export default function ProfilKorwil({ session }: ProfilKorwilProps) {
  const [activeTab, setActiveTab] = useState<'struktur' | 'tupoksi'>('struktur');
  const [members, setMembers] = useState<Member[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const [photos, setPhotos] = useState<Record<string, string>>({});
  
  // Add Member form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [addCategory, setAddCategory] = useState<'fungsional' | 'bidang' | 'staf' | 'penunjang'>('fungsional');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeUploadId, setActiveUploadId] = useState<string | null>(null);

  // Load state from localStorage on mount
  useEffect(() => {
    // Load members
    const savedMembers = localStorage.getItem('LALAN_MEMBERS');
    if (savedMembers) {
      setMembers(JSON.parse(savedMembers));
    } else {
      setMembers(DEFAULT_MEMBERS);
    }

    // Load member photos
    const loadedPhotos: Record<string, string> = {};
    DEFAULT_MEMBERS.forEach((m) => {
      const savedPhoto = localStorage.getItem(`LALAN_MEMBER_PHOTO_${m.id}`);
      if (savedPhoto) {
        loadedPhotos[m.id] = savedPhoto;
      }
    });
    setPhotos(loadedPhotos);
  }, []);

  // Handle member update
  const handleSaveMember = (id: string) => {
    const updated = members.map((m) => {
      if (m.id === id) {
        return { 
          ...m, 
          name: editName, 
          role: editRole,
          isPlaceholder: editName.trim() === ''
        };
      }
      return m;
    });
    setMembers(updated);
    localStorage.setItem('LALAN_MEMBERS', JSON.stringify(updated));
    setEditingId(null);
  };

  const startEditing = (member: Member) => {
    setEditingId(member.id);
    setEditName(member.name);
    setEditRole(member.role);
  };

  // Handle photo upload
  const triggerPhotoUpload = (memberId: string) => {
    setActiveUploadId(memberId);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeUploadId) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran file foto terlalu besar. Maksimal 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem(`LALAN_MEMBER_PHOTO_${activeUploadId}`, base64String);
        setPhotos((prev) => ({ ...prev, [activeUploadId]: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove photo
  const handleRemovePhoto = (memberId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus foto untuk jabatan ini?')) {
      localStorage.removeItem(`LALAN_MEMBER_PHOTO_${memberId}`);
      setPhotos((prev) => {
        const copy = { ...prev };
        delete copy[memberId];
        return copy;
      });
    }
  };

  // Delete Member
  const handleDeleteMember = (id: string, name: string, role: string) => {
    const displayName = name ? `"${name}" (${role})` : `"${role}"`;
    if (confirm(`Apakah Anda yakin ingin menghapus ${displayName} dari susunan organisasi?`)) {
      const updated = members.filter((m) => m.id !== id);
      setMembers(updated);
      localStorage.setItem('LALAN_MEMBERS', JSON.stringify(updated));
      localStorage.removeItem(`LALAN_MEMBER_PHOTO_${id}`);
      setPhotos((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  };

  // Add Member
  const handleAddMember = () => {
    if (!newRole.trim()) {
      alert('Jabatan harus diisi.');
      return;
    }
    const newMember: Member = {
      id: `member_${Date.now()}`,
      name: newName.trim(),
      role: newRole.trim().toUpperCase(),
      category: addCategory,
      isPlaceholder: newName.trim() === ''
    };
    const updated = [...members, newMember];
    setMembers(updated);
    localStorage.setItem('LALAN_MEMBERS', JSON.stringify(updated));
    
    // Reset state
    setNewName('');
    setNewRole('');
    setShowAddModal(false);
  };

  // Reset to default
  const handleResetToDefault = () => {
    if (confirm('Apakah Anda yakin ingin mengembalikan seluruh susunan organisasi dan foto ke default pabrik?')) {
      localStorage.setItem('LALAN_MEMBERS', JSON.stringify(DEFAULT_MEMBERS));
      setMembers(DEFAULT_MEMBERS);
      
      DEFAULT_MEMBERS.forEach((m) => {
        localStorage.removeItem(`LALAN_MEMBER_PHOTO_${m.id}`);
      });
      setPhotos({});
      setEditingId(null);
    }
  };

  // Helper to render member card
  const renderMemberCard = (member: Member) => {
    const hasPhoto = !!photos[member.id];
    const isEditing = editingId === member.id;
    const isKorwilUser = session.role === 'Korwil';

    return (
      <div 
        key={member.id} 
        id={`member-card-${member.id}`}
        className={`relative group bg-white p-4 rounded-xl shadow-sm border-t-4 hover:shadow-md transition-all flex flex-col items-center text-center ${
          member.category === 'korwil' 
            ? 'border-indigo-600 scale-105 ring-2 ring-indigo-100 z-10' 
            : member.category === 'fungsional'
              ? 'border-amber-500'
              : member.category === 'bidang'
                ? 'border-emerald-500'
                : 'border-slate-300'
        }`}
      >
        {/* Avatar/Photo Container */}
        <div className="relative w-20 h-20 rounded-full bg-slate-100 border-2 border-slate-200 overflow-hidden mb-3 shadow-inner group-hover:border-indigo-400 transition-colors">
          {hasPhoto ? (
            <img 
              src={photos[member.id]} 
              alt={member.name || member.role} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
              {member.category === 'korwil' ? (
                <Award className="w-8 h-8 text-indigo-500" />
              ) : member.category === 'fungsional' ? (
                <ShieldCheck className="w-8 h-8 text-amber-500" />
              ) : (
                <User className="w-8 h-8 text-slate-400" />
              )}
            </div>
          )}

          {/* Interactive Upload/Camera Overlay - Restricted to Korwil only */}
          {isKorwilUser && (
            <div 
              onClick={() => triggerPhotoUpload(member.id)}
              className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-opacity text-white text-[9px] font-bold uppercase tracking-wider"
              title="Klik untuk unggah foto baru"
            >
              <Camera className="w-4 h-4 mb-0.5 text-amber-400" />
              <span>Upload</span>
            </div>
          )}
        </div>

        {/* Delete Photo Button if photo exists - Restricted to Korwil only */}
        {hasPhoto && isKorwilUser && (
          <button
            onClick={() => handleRemovePhoto(member.id)}
            className="absolute top-2 right-2 p-1 bg-red-100 text-red-600 hover:bg-red-200 rounded-full transition-colors"
            title="Hapus Foto"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        )}

        {/* Text Content */}
        <div className="w-full mt-1">
          {isEditing ? (
            <div className="space-y-2 mt-2">
              <input 
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Nama Lengkap & Gelar"
                className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <input 
                type="text"
                value={editRole}
                onChange={(e) => setEditRole(e.target.value)}
                placeholder="Jabatan"
                className="w-full text-[10px] font-bold text-slate-600 bg-slate-50 border border-slate-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <div className="flex justify-center space-x-1.5 pt-1">
                <button
                  onClick={() => handleSaveMember(member.id)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white p-1 rounded transition-colors"
                  title="Simpan"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 p-1 rounded transition-colors text-[10px] px-1.5"
                >
                  Batal
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Badge Role */}
              <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-widest mb-1.5 ${
                member.category === 'korwil' 
                  ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' 
                  : member.category === 'fungsional'
                    ? 'bg-amber-100 text-amber-700 border border-amber-200'
                    : member.category === 'bidang'
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}>
                {member.role}
              </span>

              {/* Member Name */}
              <h4 className="font-extrabold text-xs text-slate-900 tracking-tight line-clamp-2 min-h-[2rem] flex items-center justify-center">
                {member.name || (
                  <span className="text-slate-400 italic text-[10px] font-medium">Belum Diisi / Kosong</span>
                )}
              </h4>

              {/* Action buttons (Ubah & Hapus) - Restricted to Korwil only */}
              {isKorwilUser && (
                <div className="flex items-center justify-center space-x-1.5 mt-2">
                  <button
                    onClick={() => startEditing(member)}
                    className="text-[10px] font-bold text-indigo-600 hover:text-indigo-850 flex items-center justify-center space-x-1 hover:bg-indigo-50 px-2 py-1 rounded transition-all"
                    title="Edit Nama/Jabatan"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Ubah</span>
                  </button>
                  {member.category !== 'korwil' && (
                    <button
                      onClick={() => handleDeleteMember(member.id, member.name, member.role)}
                      className="text-[10px] font-bold text-red-600 hover:text-red-800 flex items-center justify-center space-x-1 hover:bg-red-50 px-2 py-1 rounded transition-all"
                      title="Hapus Pegawai/Jabatan"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8" id="profil-korwil-container">
      {/* Top Header Card */}
      <div className="bg-indigo-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg border-b-4 border-amber-500 relative overflow-hidden">
        {/* Decorative Grid Accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <span className="bg-amber-500 text-indigo-950 text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full border border-amber-400 shadow-sm">
              Profil Instansi
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight uppercase font-sans">
              Korwil Dikbud Kecamatan Lalan
            </h2>
            <p className="text-xs sm:text-sm text-indigo-200 max-w-2xl leading-relaxed">
              Daftar susunan organisasi, pejabat fungsional, koordinator bidang, beserta tugas pokok dan fungsi (tupoksi) di lingkungan Koordinator Wilayah Dinas Pendidikan dan Kebudayaan Kecamatan Lalan, Kabupaten Musi Banyuasin.
            </p>
          </div>

          {session.role === 'Korwil' && (
            <button
              onClick={handleResetToDefault}
              className="bg-indigo-850 hover:bg-indigo-950 text-amber-400 border border-indigo-700 text-xs font-extrabold uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all shadow shrink-0 self-start md:self-center"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset ke Default</span>
            </button>
          )}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 bg-white p-1 rounded-xl shadow-sm" id="profil-korwil-tabs">
        <button
          onClick={() => setActiveTab('struktur')}
          className={`flex-1 py-3 text-xs uppercase tracking-wider font-extrabold rounded-lg flex items-center justify-center space-x-2.5 transition-all ${
            activeTab === 'struktur'
              ? 'bg-indigo-900 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Struktur Organisasi</span>
        </button>
        <button
          onClick={() => setActiveTab('tupoksi')}
          className={`flex-1 py-3 text-xs uppercase tracking-wider font-extrabold rounded-lg flex items-center justify-center space-x-2.5 transition-all ${
            activeTab === 'tupoksi'
              ? 'bg-indigo-900 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Tupoksi Pegawai</span>
        </button>
      </div>

      {/* Tab 1: Struktur Organisasi */}
      {activeTab === 'struktur' && (
        <div className="space-y-12">
          {/* Section: Kepala Korwil */}
          <div className="flex flex-col items-center justify-center space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Pimpinan Korwil Lalan</h3>
            <div className="w-64">
              {members.filter((m) => m.category === 'korwil').map(renderMemberCard)}
            </div>
            {/* Visual Down Connector line */}
            <div className="w-1 h-12 bg-indigo-200" />
          </div>

          {/* Grid: Fungsional & Bidang Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
            {/* Split Vertical Line Accent for large screens */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-indigo-100 -translate-x-1/2 z-0" />

            {/* Left Flow: Kelompok Jabatan Fungsional */}
            <div className="space-y-6 relative z-10 bg-slate-50/50 p-6 rounded-2xl border border-slate-200/60 shadow-inner">
              <div className="text-center border-b border-slate-200 pb-3 mb-6 flex flex-col items-center">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 mr-2 text-amber-500" />
                  Kelompok Jabatan Fungsional
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5 mb-2.5">Pengawas TK/SD, Pengawas SMP, dan Penilik PAUD</p>
                {session.role === 'Korwil' && (
                  <button
                    onClick={() => {
                      setAddCategory('fungsional');
                      setShowAddModal(true);
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 shadow-sm hover:shadow transition-all"
                    id="btn-add-fungsional"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Pegawai</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {members.filter((m) => m.category === 'fungsional').map(renderMemberCard)}
              </div>
            </div>

            {/* Right Flow: Koordinator Bidang */}
            <div className="space-y-6 relative z-10 bg-slate-50/50 p-6 rounded-2xl border border-slate-200/60 shadow-inner">
              <div className="text-center border-b border-slate-200 pb-3 mb-6 flex flex-col items-center">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center justify-center">
                  <Briefcase className="w-4 h-4 mr-2 text-emerald-500" />
                  Koordinator Bidang
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5 mb-2.5">Kepegawaian, Keuangan/Bendahara, Sarpras, & Perencanaan</p>
                {session.role === 'Korwil' && (
                  <button
                    onClick={() => {
                      setAddCategory('bidang');
                      setShowAddModal(true);
                    }}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 shadow-sm hover:shadow transition-all"
                    id="btn-add-bidang"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Pegawai</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {members.filter((m) => m.category === 'bidang').map(renderMemberCard)}
              </div>
            </div>
          </div>

          {/* Section: Staf Operator Korwil & Penunjang */}
          <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-200/60 shadow-inner">
            <div className="text-center border-b border-slate-200 pb-3 mb-6 flex flex-col items-center">
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center justify-center">
                <Users className="w-4 h-4 mr-2 text-indigo-500" />
                Staf Administrasi & Tim Penunjang Korwil
              </h3>
              <p className="text-[10px] text-slate-500 mt-0.5 mb-2.5">Operator Data Pendidikan, Urusan Kebersihan, dan Penjagaan Kantor</p>
              {session.role === 'Korwil' && (
                <button
                  onClick={() => {
                    setAddCategory('staf');
                    setShowAddModal(true);
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 shadow-sm hover:shadow transition-all"
                  id="btn-add-staf"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Pegawai</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              {/* Operators */}
              {members.filter((m) => m.category === 'staf' || m.category === 'penunjang').map(renderMemberCard)}
            </div>
          </div>

          {/* Footnotes / Notice */}
          <div className="bg-indigo-50/50 rounded-xl p-4 border border-indigo-100 flex items-start space-x-3 text-xs leading-relaxed text-indigo-950">
            <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5 animate-pulse" />
            <div>
              <p className="font-bold">Informasi Kustomisasi:</p>
              <p className="mt-1 opacity-90">
                Susunan di atas sesuai dengan dokumen keputusan resmi Korwil Bidang Pendidikan dan Kebudayaan Kecamatan Lalan. Selaku operator atau Korwil, Anda dapat memperbarui foto dan mengedit nama pegawai jika ada penyesuaian personil baru. Data kustomisasi tersimpan secara aman di dalam browser Anda.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Tupoksi Pegawai */}
      {activeTab === 'tupoksi' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="tupoksi-grid">
          {TUPOKSI_DATA.map((tup, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-700 font-black text-sm">
                    {index + 1}
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">{tup.title}</h4>
                </div>
                
                <p className="text-xs text-slate-600 mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100 leading-relaxed italic">
                  "{tup.desc}"
                </p>

                <ul className="space-y-2.5 text-xs text-slate-700 pl-1">
                  {tup.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <ChevronRight className="w-3.5 h-3.5 text-indigo-500 mr-2 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hidden File Input for uploading */}
      <input 
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
        id="member-photo-file-input"
      />

      {/* Modal Tambah Pegawai */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" id="modal-tambah-pegawai">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full border border-slate-100 overflow-hidden transform transition-all">
            <div className="bg-indigo-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm uppercase tracking-wider flex items-center">
                <Plus className="w-5 h-5 mr-2 text-amber-400" />
                Tambah Pegawai Baru
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-indigo-200 hover:text-white font-black text-xl leading-none"
                aria-label="Tutup"
              >
                &times;
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Kategori Jabatan
                </label>
                <select
                  value={addCategory}
                  onChange={(e) => setAddCategory(e.target.value as any)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-800"
                >
                  <option value="fungsional">Kelompok Jabatan Fungsional</option>
                  <option value="bidang">Koordinator Bidang</option>
                  <option value="staf">Staf Administrasi & Tim Penunjang</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Nama Lengkap & Gelar (Bisa dikosongkan dahulu)
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Contoh: SIGIT NUGROHO, S.Pd.SD., M.Si"
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Nama Jabatan / Peran
                </label>
                <input
                  type="text"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  placeholder="Contoh: PENGAWAS TK/SD WIL. 5"
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold uppercase text-slate-800"
                />
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 flex items-center justify-end space-x-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-lg transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleAddMember}
                className="bg-indigo-900 hover:bg-indigo-950 text-white font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-lg transition-colors"
              >
                Tambah Pegawai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
