import React, { useState } from 'react';
import { 
  Key, 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff, 
  ShieldAlert, 
  Check, 
  X, 
  Info,
  UserPlus,
  RefreshCw,
  School
} from 'lucide-react';
import { UserSession, SystemAccount, SchoolLevel } from '../types';
import { LALAN_SCHOOLS } from '../data/mockData';

interface KelolaAkunProps {
  session: UserSession;
  accounts: SystemAccount[];
  onUpdateAccounts: (accounts: SystemAccount[]) => void;
}

export default function KelolaAkun({ session, accounts, onUpdateAccounts }: KelolaAkunProps) {
  const isAuthorized = session.role === 'Korwil' || session.role === 'Admin Korwil';

  // State for search and filtering
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  // State for showing passwords
  const [visiblePasswords, setVisiblePasswords] = useState<{ [key: string]: boolean }>({});

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState<SystemAccount | null>(null);

  // Form State
  const [formUsername, setFormUsername] = useState('');
  const [formPasswordPin, setFormPasswordPin] = useState('');
  const [formRole, setFormRole] = useState<'Korwil' | 'Admin Korwil' | 'Pengawas' | 'Sekolah'>('Sekolah');
  const [formSchoolLevel, setFormSchoolLevel] = useState<SchoolLevel>('SD');
  const [formSchoolName, setFormSchoolName] = useState('');
  const [formError, setFormError] = useState('');

  const togglePasswordVisibility = (id: string) => {
    setVisiblePasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleOpenAddModal = () => {
    if (!isAuthorized) return;
    setEditingAccount(null);
    setFormUsername('');
    setFormPasswordPin('');
    setFormRole('Sekolah');
    setFormSchoolLevel('SD');
    const firstSDSchool = LALAN_SCHOOLS.SD[0] || '';
    setFormSchoolName(firstSDSchool);
    setFormError('');
    setShowModal(true);
  };

  const handleOpenEditModal = (account: SystemAccount) => {
    if (!isAuthorized) return;
    setEditingAccount(account);
    setFormUsername(account.username);
    setFormPasswordPin(account.passwordPin);
    setFormRole(account.role);
    setFormSchoolLevel(account.schoolLevel || 'SD');
    setFormSchoolName(account.schoolName || '');
    setFormError('');
    setShowModal(true);
  };

  const handleRoleChangeInForm = (role: 'Korwil' | 'Admin Korwil' | 'Pengawas' | 'Sekolah') => {
    setFormRole(role);
    if (role === 'Sekolah') {
      const level = formSchoolLevel || 'SD';
      const defaultSchool = LALAN_SCHOOLS[level]?.[0] || '';
      setFormSchoolName(defaultSchool);
    } else {
      setFormSchoolName('');
    }
  };

  const handleSchoolLevelChangeInForm = (level: SchoolLevel) => {
    setFormSchoolLevel(level);
    const schoolsForLevel = LALAN_SCHOOLS[level] || [];
    setFormSchoolName(schoolsForLevel[0] || '');
  };

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const usernameClean = formUsername.trim();
    if (!usernameClean) {
      setFormError('Username tidak boleh kosong.');
      return;
    }

    if (!formPasswordPin) {
      setFormError('Password/PIN tidak boleh kosong.');
      return;
    }

    // Check for duplicate username (excluding current account if editing)
    const duplicate = accounts.find(
      acc => acc.username.toLowerCase() === usernameClean.toLowerCase() && 
             (!editingAccount || acc.id !== editingAccount.id)
    );

    if (duplicate) {
      setFormError(`Username "${usernameClean}" sudah digunakan oleh akun lain.`);
      return;
    }

    const updatedAccounts = [...accounts];

    if (editingAccount) {
      // Edit mode
      const idx = updatedAccounts.findIndex(acc => acc.id === editingAccount.id);
      if (idx !== -1) {
        updatedAccounts[idx] = {
          ...editingAccount,
          username: usernameClean,
          passwordPin: formPasswordPin,
          role: formRole,
          schoolLevel: formRole === 'Sekolah' ? formSchoolLevel : undefined,
          schoolName: formRole === 'Sekolah' ? formSchoolName : undefined
        };
      }
    } else {
      // Add mode
      const newAccount: SystemAccount = {
        id: 'ACC' + Date.now(),
        username: usernameClean,
        passwordPin: formPasswordPin,
        role: formRole,
        schoolLevel: formRole === 'Sekolah' ? formSchoolLevel : undefined,
        schoolName: formRole === 'Sekolah' ? formSchoolName : undefined
      };
      updatedAccounts.push(newAccount);
    }

    onUpdateAccounts(updatedAccounts);
    setShowModal(false);
  };

  const handleDeleteAccount = (id: string, username: string) => {
    if (!isAuthorized) return;
    
    // Prevent deleting self if we are using that account to log in
    if (session.role === 'Korwil' && (username === 'korwil' || username === 'sigit.nugroho')) {
      alert('Tidak dapat menghapus akun Korwil utama saat sedang aktif simulasi.');
      return;
    }

    const conf = window.confirm(`Apakah Anda yakin ingin menghapus akun "${username}"?`);
    if (conf) {
      const updated = accounts.filter(acc => acc.id !== id);
      onUpdateAccounts(updated);
    }
  };

  // Filter accounts based on search and dropdown
  const filteredAccounts = accounts.filter(acc => {
    const matchesSearch = 
      acc.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (acc.schoolName && acc.schoolName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      acc.role.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || 
      (roleFilter === 'Sekolah' && acc.role === 'Sekolah') ||
      (roleFilter === 'Pengawas' && acc.role === 'Pengawas') ||
      (roleFilter === 'Admin Korwil' && acc.role === 'Admin Korwil') ||
      (roleFilter === 'Korwil' && acc.role === 'Korwil');

    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6" id="kelola-akun-section">
      {/* Banner / Header */}
      <div className="bg-indigo-900 rounded-2xl p-6 text-white shadow-lg border-b-4 border-amber-500 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-indigo-800 rounded-full opacity-20 pointer-events-none"></div>
        <div className="absolute left-1/3 bottom-0 w-32 h-32 bg-indigo-850 rounded-full opacity-10 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="bg-amber-400 text-indigo-950 text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded shadow-sm inline-flex items-center space-x-1">
              <Key className="w-3 h-3" />
              <span>Sistem Akses Portals</span>
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight mt-3 uppercase text-white">
              Kelola Akun & Hak Akses
            </h2>
            <p className="text-sm text-indigo-200 mt-1 max-w-2xl font-medium">
              Kelola kredensial pengguna, otorisasi peran, serta instansi sekolah yang terhubung di bawah naungan Kecamatan Lalan.
            </p>
          </div>

          {isAuthorized && (
            <button
              onClick={handleOpenAddModal}
              className="bg-amber-500 hover:bg-amber-600 text-indigo-950 border border-amber-400 text-xs font-extrabold uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all shadow shrink-0 self-start md:self-center"
              id="btn-tambah-akun"
            >
              <UserPlus className="w-4 h-4" />
              <span>Tambah Akun Baru</span>
            </button>
          )}
        </div>
      </div>

      {/* Info Warning if read-only */}
      {!isAuthorized && (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl shadow-sm flex items-start space-x-3 text-amber-900">
          <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold uppercase tracking-wider block mb-1 text-amber-950">Akses Terbatas (Mode Tampilan)</span>
            Sebagai peran <span className="font-semibold">{session.role}</span>, Anda diizinkan untuk melihat konfigurasi akun untuk kebutuhan pengujian simulasi, namun tidak diperbolehkan untuk menambah, mengubah, atau menghapus kredensial sistem.
          </div>
        </div>
      )}

      {/* Controls & Search */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari Username atau Peran Terhubung..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-700"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto shrink-0">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider hidden md:inline">Filter Peran:</span>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="w-full sm:w-auto bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white text-slate-700 font-semibold"
          >
            <option value="all">Semua Akses Peran</option>
            <option value="Korwil">Korwil</option>
            <option value="Admin Korwil">Admin Korwil</option>
            <option value="Pengawas">Pengawas</option>
            <option value="Sekolah">Admin Sekolah</option>
          </select>
        </div>
      </div>

      {/* Account Table List */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-600 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
                <th className="py-3 px-4">UserName</th>
                <th className="py-3 px-4">Password / PIN</th>
                <th className="py-3 px-4">Akses Peran</th>
                <th className="py-3 px-4">Peran Terhubung</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAccounts.length > 0 ? (
                filteredAccounts.map((acc) => {
                  const isVisible = !!visiblePasswords[acc.id];
                  return (
                    <tr key={acc.id} className="hover:bg-slate-50/80 transition-colors text-xs text-slate-700 font-medium">
                      <td className="py-3.5 px-4">
                        <div className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-1 rounded inline-block">
                          {acc.username}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-2 font-mono">
                          <span className="bg-indigo-50 px-2.5 py-1 rounded text-indigo-900 font-semibold tracking-wider">
                            {isVisible ? acc.passwordPin : '••••••'}
                          </span>
                          <button
                            onClick={() => togglePasswordVisibility(acc.id)}
                            className="p-1 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-600 transition-colors"
                            title={isVisible ? "Sembunyikan sandi" : "Tampilkan sandi"}
                          >
                            {isVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-block px-2 py-1 text-[9px] font-black uppercase rounded tracking-widest text-white ${
                          acc.role === 'Korwil' 
                            ? 'bg-blue-600' 
                            : acc.role === 'Admin Korwil' 
                              ? 'bg-purple-600' 
                              : acc.role === 'Pengawas' 
                                ? 'bg-amber-500' 
                                : 'bg-emerald-600'
                        }`}>
                          {acc.role === 'Sekolah' ? 'Admin Sekolah' : acc.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {acc.role === 'Sekolah' ? (
                          <div className="flex items-center space-x-1.5 text-slate-900">
                            <School className="w-3.5 h-3.5 text-slate-400" />
                            <span className="font-bold text-[11px]">{acc.schoolName}</span>
                            <span className="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 uppercase font-black tracking-widest">{acc.schoolLevel}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 font-normal">Sistem Utama / Kantor</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={() => handleOpenEditModal(acc)}
                            disabled={!isAuthorized}
                            className={`p-1.5 rounded transition-all flex items-center space-x-1 ${
                              isAuthorized 
                                ? 'text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50' 
                                : 'text-slate-300 cursor-not-allowed'
                            }`}
                            title="Edit Akun"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            onClick={() => handleDeleteAccount(acc.id, acc.username)}
                            disabled={!isAuthorized}
                            className={`p-1.5 rounded transition-all flex items-center space-x-1 ${
                              isAuthorized 
                                ? 'text-red-600 hover:text-red-900 hover:bg-red-50' 
                                : 'text-slate-300 cursor-not-allowed'
                            }`}
                            title="Hapus Akun"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 px-4 text-center text-slate-400">
                    Tidak ada akun yang cocok dengan kriteria pencarian atau filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="bg-slate-50 px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold uppercase tracking-wider">
          <span>Menampilkan {filteredAccounts.length} dari {accounts.length} Total Akun</span>
          <span className="font-mono text-[10px]">Secure Storage Enabled</span>
        </div>
      </div>

      {/* Form Dialog Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-md overflow-hidden transform transition-all scale-100">
            {/* Header */}
            <div className="bg-indigo-950 p-4 text-white flex items-center justify-between border-b-2 border-amber-500">
              <div className="flex items-center space-x-2">
                <Key className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-black uppercase tracking-wider">
                  {editingAccount ? 'Edit Akun Pengguna' : 'Tambah Akun Baru'}
                </h3>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="text-slate-300 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveAccount} className="p-5 space-y-4">
              {formError && (
                <div className="bg-red-50 border-l-4 border-red-500 p-2.5 text-xs text-red-900 font-semibold flex items-center space-x-2">
                  <span className="bg-red-100 text-red-700 w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0 font-bold">!</span>
                  <span>{formError}</span>
                </div>
              )}

              {/* Username Input */}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">UserName</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. sdn.agung.jaya"
                  value={formUsername}
                  onChange={(e) => setFormUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white font-mono text-slate-800"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Password / PIN</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. lalan123"
                  value={formPasswordPin}
                  onChange={(e) => setFormPasswordPin(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white font-mono text-slate-800"
                />
              </div>

              {/* Role Select */}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Akses Peran</label>
                <select
                  value={formRole}
                  onChange={(e) => handleRoleChangeInForm(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 focus:bg-white font-bold text-slate-700"
                >
                  <option value="Korwil">Korwil</option>
                  <option value="Admin Korwil">Admin Korwil</option>
                  <option value="Pengawas">Pengawas</option>
                  <option value="Sekolah">Admin Sekolah (Operator)</option>
                </select>
              </div>

              {/* Conditional School Dropdown if role is Sekolah */}
              {formRole === 'Sekolah' && (
                <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/50 space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-indigo-700 block">Tingkatan Sekolah</label>
                    <div className="flex space-x-2">
                      {['PAUD', 'SD', 'SMP'].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => handleSchoolLevelChangeInForm(lvl as SchoolLevel)}
                          className={`flex-1 py-1.5 text-[10px] font-black rounded uppercase tracking-wider border transition-all ${
                            formSchoolLevel === lvl 
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow' 
                              : 'bg-white text-indigo-900 border-indigo-100 hover:bg-indigo-100/30'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-indigo-700 block">Pilih Instansi Sekolah</label>
                    <select
                      value={formSchoolName}
                      onChange={(e) => setFormSchoolName(e.target.value)}
                      className="w-full bg-white border border-indigo-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-indigo-500 font-bold text-indigo-950"
                    >
                      {(LALAN_SCHOOLS[formSchoolLevel] || []).map((school) => (
                        <option key={school} value={school}>
                          {school}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Submit / Action Buttons */}
              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 border border-slate-200 text-slate-500 hover:bg-slate-50 text-xs font-black uppercase tracking-wider py-2.5 rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-black uppercase tracking-wider py-2.5 rounded-lg transition-colors shadow flex items-center justify-center space-x-1"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Akun</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
