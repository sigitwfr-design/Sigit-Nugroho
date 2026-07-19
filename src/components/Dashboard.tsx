import { motion } from 'motion/react';
import { 
  Users, 
  FileText, 
  ShieldCheck, 
  Bell, 
  TrendingUp, 
  Award, 
  ChevronRight, 
  Calendar,
  AlertTriangle,
  Building2,
  BookOpen
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { Teacher, Announcement, MonthlyReport, InspectorActivity, UserSession } from '../types';

interface DashboardProps {
  session: UserSession;
  teachers: Teacher[];
  announcements: Announcement[];
  reports: MonthlyReport[];
  activities: InspectorActivity[];
  setActiveTab: (tab: string) => void;
}

export default function Dashboard({ 
  session, 
  teachers, 
  announcements, 
  reports, 
  activities,
  setActiveTab 
}: DashboardProps) {

  // Statistics Calculation
  const totalTeachers = teachers.length;
  const totalReports = reports.length;
  const totalActivities = activities.length;
  const pinnedAnnouncements = announcements.filter(a => a.isPinned).length;

  // Level Counts for Teachers
  const paudTeachers = teachers.filter(t => t.level === 'PAUD').length;
  const sdTeachers = teachers.filter(t => t.level === 'SD').length;
  const smpTeachers = teachers.filter(t => t.level === 'SMP').length;

  // Status Counts for Teachers
  const pnsCount = teachers.filter(t => t.status === 'PNS').length;
  const pppkCount = teachers.filter(t => t.status === 'PPPK').length;
  const honorerCount = teachers.filter(t => t.status === 'Honorer').length;

  // Recharts Data for Teacher Status
  const statusChartData = [
    { name: 'PNS', value: pnsCount, color: '#4f46e5' }, // indigo-600
    { name: 'PPPK', value: pppkCount, color: '#10b981' }, // emerald-500
    { name: 'Honorer', value: honorerCount, color: '#f59e0b' }, // amber-500
  ];

  // Recharts Data for Teacher Levels
  const levelChartData = [
    { name: 'PAUD', jumlah: paudTeachers, fill: '#f43f5e' }, // rose-500
    { name: 'SD', jumlah: sdTeachers, fill: '#4f46e5' }, // indigo-600
    { name: 'SMP', jumlah: smpTeachers, fill: '#f59e0b' }, // amber-500
  ];

  // Monthly Reports Recap (e.g. June/July 2026 submissions count)
  const levelReportRecap = [
    {
      name: 'PAUD',
      dikirim: reports.filter(r => r.level === 'PAUD').length,
      belum: 5 - reports.filter(r => r.level === 'PAUD').length, // assume 5 PAUDs
    },
    {
      name: 'SD',
      dikirim: reports.filter(r => r.level === 'SD').length,
      belum: 6 - reports.filter(r => r.level === 'SD').length, // assume 6 SDs
    },
    {
      name: 'SMP',
      dikirim: reports.filter(r => r.level === 'SMP').length,
      belum: 4 - reports.filter(r => r.level === 'SMP').length, // assume 4 SMPs
    },
  ];

  return (
    <div className="space-y-6" id="dashboard-view">
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-indigo-900 border-l-4 border-amber-500 text-white rounded-r-xl rounded-l-none p-6 shadow-lg"
        id="welcome-banner"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="bg-amber-400 text-indigo-950 text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded shadow-sm">
              {session.role === 'Korwil' 
                ? 'Koordinator Wilayah (Korwil)' 
                : session.role === 'Admin Korwil'
                  ? 'Admin Kantor Korwil'
                  : session.role === 'Pengawas' 
                    ? 'Pengawas Sekolah (SI PAWAS)' 
                    : session.role === 'Sekolah'
                      ? 'Operator Sekolah / PAUD / SD / SMP'
                      : 'Tamu / Umum (Read-Only)'}
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight mt-3 uppercase text-white">
              Selamat Datang di {
                session.role === 'Korwil' || session.role === 'Admin Korwil'
                  ? 'PORTAL LAYANAN PENDIDIKAN KORWIL DIKBUD KECAMATAN LALAN' 
                  : session.role === 'Pengawas' 
                    ? 'Tim Pengawas Kecamatan Lalan' 
                    : session.role === 'Sekolah'
                      ? session.schoolName
                      : 'LAYANAN PENDIDIKAN KORWIL LALAN (GUEST MODE)'
              }
            </h2>
            <p className="text-sm text-indigo-200 mt-1 max-w-2xl font-medium">
              Gunakan portal ini untuk memantau data pendidik, menyusun agenda kepengawasan, 
              serta memvalidasi Laporan Bulanan Sekolah dari jenjang PAUD, SD, dan SMP di wilayah Kecamatan Lalan.
            </p>
          </div>
          <div className="flex gap-2">
            {session.role === 'Sekolah' ? (
              <button
                onClick={() => setActiveTab('laporan')}
                className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-extrabold px-4 py-2.5 rounded uppercase tracking-wider transition-colors shadow-md"
              >
                Kirim Laporan Bulanan
              </button>
            ) : (
              <button
                onClick={() => setActiveTab('sipawas')}
                className="bg-amber-500 hover:bg-amber-600 text-indigo-950 text-xs font-extrabold px-4 py-2.5 rounded uppercase tracking-wider transition-colors shadow-md"
              >
                Mulai Instrumen SI PAWAS
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* PAPAN INFORMASI & EDARAN KORWIL LALAN */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6" id="korwil-announcements-board">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-100 gap-3">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-amber-500 text-indigo-950 rounded-lg shrink-0">
              <Bell className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">Papan Informasi & Edaran Korwil Lalan</h3>
              <p className="text-xs text-slate-500 mt-0.5">Informasi operasional, edaran dinas, dan berita pendidikan terkini</p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            {session.role === 'Korwil' && (
              <button 
                onClick={() => setActiveTab('pengumuman')}
                className="bg-indigo-900 hover:bg-indigo-950 text-white text-xs font-extrabold px-3 py-2 rounded uppercase tracking-wider transition-colors shadow-sm"
              >
                Tulis Edaran Baru
              </button>
            )}
            <button 
              onClick={() => setActiveTab('pengumuman')}
              className="border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold px-3 py-2 rounded uppercase tracking-wider transition-all"
            >
              Lihat Semua
            </button>
          </div>
        </div>

        {announcements.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">
            Belum ada pengumuman atau edaran terbaru yang diterbitkan.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            {announcements.slice(0, 3).map((ann) => (
              <div 
                key={ann.id}
                className={`p-4 rounded-lg border-2 text-sm flex flex-col justify-between transition-all hover:shadow-md ${
                  ann.isPinned 
                    ? 'bg-amber-50/50 border-amber-300' 
                    : 'bg-slate-50/40 border-slate-100 hover:border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest ${
                      ann.type === 'Circular' 
                        ? 'bg-red-100 text-red-700 border border-red-200' 
                        : ann.type === 'Operational' 
                          ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                          : 'bg-green-100 text-green-700 border border-green-200'
                    }`}>
                      {ann.type === 'Circular' ? 'Surat Edaran' : ann.type === 'Operational' ? 'Operasional' : 'Berita'}
                    </span>
                    {ann.isPinned && (
                      <span className="flex items-center text-[10px] text-amber-600 font-extrabold uppercase tracking-wider bg-amber-100 px-2 py-0.5 rounded border border-amber-200">
                        📌 Pinned
                      </span>
                    )}
                  </div>
                  <h4 className="font-extrabold text-slate-900 tracking-tight leading-snug line-clamp-2">{ann.title}</h4>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-4 leading-relaxed">{ann.content}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>Oleh: {ann.author}</span>
                  <span className="flex items-center font-bold text-slate-500">
                    <Calendar className="w-3 h-3 mr-1" />
                    {ann.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" id="stats-grid">
        <div className="bg-white p-5 rounded border-l-4 border-indigo-600 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Total Guru & Pendidik</p>
            <h3 className="text-2xl font-black text-slate-800 mt-1">{totalTeachers}</h3>
            <p className="text-xs text-indigo-600 font-mono mt-1 flex items-center font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-1 text-indigo-500" />
              Aktif Terdata
            </p>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded border-l-4 border-emerald-500 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Laporan Bulanan Masuk</p>
            <h3 className="text-2xl font-black text-slate-800 mt-1">{totalReports}</h3>
            <p className="text-xs text-emerald-600 font-mono mt-1 flex items-center font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-1 text-emerald-500" />
              Periode Aktif
            </p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded border-l-4 border-amber-500 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Kunjungan SI PAWAS</p>
            <h3 className="text-2xl font-black text-slate-800 mt-1">{totalActivities}</h3>
            <p className="text-xs text-amber-600 font-mono mt-1 flex items-center font-bold">
              <Award className="w-3.5 h-3.5 mr-1 text-amber-500" />
              Selesai Supervisi
            </p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded border-l-4 border-rose-500 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Pengumuman Penting</p>
            <h3 className="text-2xl font-black text-slate-800 mt-1">{pinnedAnnouncements}</h3>
            <p className="text-xs text-rose-600 font-mono mt-1 flex items-center font-bold">
              <AlertTriangle className="w-3.5 h-3.5 mr-1 text-rose-500" />
              Semat Terpasang
            </p>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-lg">
            <Bell className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="charts-grid">
        {/* Chart 1: Teacher Status Breakdown */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-900 tracking-tight flex items-center uppercase">
              <Users className="w-4 h-4 mr-1.5 text-indigo-600" />
              Status Kepegawaian Guru
            </h4>
            <p className="text-xs text-slate-500 mt-1">Proporsi PNS, PPPK, dan Honorer di Lalan</p>
          </div>
          <div className="h-64 my-4 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} Guru`, 'Jumlah']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around text-xs font-medium text-slate-700">
            {statusChartData.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: Teacher Levels */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-900 tracking-tight flex items-center uppercase">
              <BookOpen className="w-4 h-4 mr-1.5 text-indigo-600" />
              Distribusi Guru per Jenjang
            </h4>
            <p className="text-xs text-slate-500 mt-1">Jumlah guru aktif berdasarkan tingkatan sekolah</p>
          </div>
          <div className="h-64 my-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={levelChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value) => [`${value} Guru`, 'Jumlah']} />
                <Bar dataKey="jumlah" radius={[4, 4, 0, 0]}>
                  {levelChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center text-xs text-slate-500 font-mono">
            Paling banyak di jenjang SD
          </div>
        </div>

        {/* Chart 3: Monthly Reports Submission Compliance */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-900 tracking-tight flex items-center">
              <FileText className="w-4 h-4 mr-1.5 text-green-600" />
              Kepatuhan Laporan Bulanan
            </h4>
            <p className="text-xs text-slate-500 mt-1">Jumlah sekolah yang telah menyerahkan laporan bulan lalu</p>
          </div>
          <div className="h-64 my-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={levelReportRecap} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="dikirim" name="Sudah Kirim" fill="#10b981" stackId="a" />
                <Bar dataKey="belum" name="Belum Kirim" fill="#f87171" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center text-xs text-slate-500 font-mono">
            Kecamatan Lalan menargetkan 100% kepatuhan
          </div>
        </div>
      </div>

      {/* Announcements and Recent Activities Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="news-activities-split">
        {/* Latest Announcements Board */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight flex items-center uppercase">
              <Bell className="w-4 h-4 mr-1.5 text-amber-500" />
              Pengumuman Terbaru
            </h4>
            <button 
              onClick={() => setActiveTab('pengumuman')}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-bold uppercase tracking-wider flex items-center transition-colors"
            >
              Lihat Semua
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>

          <div className="mt-4 space-y-4 flex-1">
            {announcements.slice(0, 2).map((ann) => (
              <div 
                key={ann.id} 
                className={`p-3.5 rounded-lg border text-sm transition-all ${
                  ann.isPinned 
                    ? 'bg-amber-50/50 border-amber-200 hover:bg-amber-50' 
                    : 'bg-slate-50/50 border-slate-100 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    ann.type === 'Circular' 
                      ? 'bg-red-100 text-red-700' 
                      : ann.type === 'Operational' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                  }`}>
                    {ann.type === 'Circular' ? 'Surat Edaran' : ann.type === 'Operational' ? 'Operasional' : 'Berita'}
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {ann.date}
                  </span>
                </div>
                <h5 className="font-bold text-slate-900 mt-2 line-clamp-1">{ann.title}</h5>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{ann.content}</p>
                <div className="text-[11px] text-slate-400 font-mono mt-2.5">
                  Oleh: {ann.author}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Inspector Activities Log */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight flex items-center uppercase">
              <ShieldCheck className="w-4 h-4 mr-1.5 text-indigo-600" />
              Log Kunjungan Pengawas (SI PAWAS)
            </h4>
            <button 
              onClick={() => setActiveTab('sipawas')}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-bold uppercase tracking-wider flex items-center transition-colors"
            >
              Log Kunjungan
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>

          <div className="mt-4 space-y-4 flex-1">
            {activities.slice(0, 2).map((act) => (
              <div key={act.id} className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-lg hover:bg-slate-50 transition-all text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-indigo-700 flex items-center">
                    <Building2 className="w-3.5 h-3.5 mr-1 text-indigo-500" />
                    {act.schoolVisited}
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {act.date}
                  </span>
                </div>
                <h5 className="font-bold text-slate-900 mt-2 flex items-center">
                  <span className={`w-1.5 h-1.5 rounded-full mr-2 ${
                    act.type === 'Academic' 
                      ? 'bg-pink-500' 
                      : act.type === 'Managerial' 
                        ? 'bg-blue-500' 
                        : 'bg-amber-500'
                  }`} />
                  {act.title}
                </h5>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{act.notes}</p>
                <div className="mt-2 bg-white p-2 rounded border border-slate-100 text-xs text-slate-600">
                  <span className="font-bold text-slate-700">Rekomendasi: </span>
                  <span className="line-clamp-1">{act.recommendations}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
