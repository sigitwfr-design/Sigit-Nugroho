import { SchoolProfile, KepalaSekolah, SchoolTeacher, SchoolStaff, SchoolLevel } from '../types';
import { LALAN_SCHOOLS, SCHOOL_NPSN } from './mockData';

export const INITIAL_SCHOOL_PROFILES: SchoolProfile[] = [
  {
    schoolName: 'SDN AGUNG JAYA',
    npsn: '10605266',
    level: 'SD',
    visi: 'Mewujudkan insan bertaqwa, unggul dalam prestasi, terampil berkarya, dan peduli lingkungan.',
    misi: '1. Menyelenggarakan proses pembelajaran yang inovatif, kreatif dan menyenangkan.\n2. Mengembangkan bakat dan kreativitas siswa melalui kegiatan ekstrakurikuler.\n3. Mewujudkan sarana prasarana sekolah yang kondusif untuk mendukung literasi.\n4. Menjalin kerja sama yang harmonis antara sekolah, komite, dan masyarakat.',
    alamatDesa: 'Desa Agung Jaya (P.15)',
    kecamatan: 'Lalan',
    kabupaten: 'Musi Banyuasin',
    mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127500.0!2d104.3000!3d-2.3000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b2e3b2e3b2e3b%3A0x2e3b2e3b2e3b2e3b!2sKecamatan%20Lalan%2C%20Kabupaten%20Musi%20Banyuasin%2C%20Sumatera%20Selatan!5e0!3m2!1sid!2sid!4v1700000000000'
  },
  {
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    npsn: '10605187',
    level: 'SD',
    visi: 'Unggul dalam Prestasi, Berkarakter Kebangsaan, Berwawasan Lingkungan Berlandaskan Iman dan Taqwa.',
    misi: '1. Meningkatkan kualitas pembelajaran yang aktif, inovatif, kreatif, efektif dan menyenangkan.\n2. Menumbuhkan penghayatan terhadap ajaran agama yang dianut dan budaya bangsa.\n3. Menciptakan lingkungan sekolah yang bersih, sehat, indah dan asri.\n4. Menjalin kemitraan yang harmonis antara sekolah dengan komite dan masyarakat.',
    alamatDesa: 'Desa Perumpung Raya',
    kecamatan: 'Lalan',
    kabupaten: 'Musi Banyuasin',
    mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127500.0!2d104.3000!3d-2.3000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b2e3b2e3b2e3b%3A0x2e3b2e3b2e3b2e3b!2sKecamatan%20Lalan%2C%20Kabupaten%20Musi%20Banyuasin%2C%20Sumatera%20Selatan!5e0!3m2!1sid!2sid!4v1700000000000'
  }
];

export const INITIAL_KEPALA_SEKOLAH: KepalaSekolah[] = [
  {
    schoolName: 'SDN AGUNG JAYA',
    name: 'Bapak SIGIT NUGROHO, SPd.SD., M.Si',
    birthPlaceDate: 'Musi Banyuasin, 12 Mei 1978',
    nik: '1606111205780001',
    nip: '197805122005011003',
    pangkatGolongan: 'Pembina - IV/a',
    jabatan: 'Kepala Sekolah',
    skTanggal: '2020-03-05',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60'
  },
  {
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'SRIYANTA',
    birthPlaceDate: 'Boyolali, 09 Juni 1967',
    nik: '1606110906670001',
    nip: '196706091991041001',
    pangkatGolongan: 'Pembina - IV/b',
    jabatan: 'Kepala Sekolah',
    skTanggal: '2011-01-01',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=60'
  },
  {
    schoolName: 'SMPN 1 LALAN',
    name: 'Drs. H. Mulyono, M.Pd.',
    birthPlaceDate: 'Palembang, 15 Oktober 1970',
    nik: '1606111510700003',
    nip: '197010151995031002',
    pangkatGolongan: 'Pembina Tingkat I - IV/b',
    jabatan: 'Kepala Sekolah',
    skTanggal: '2018-07-20',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60'
  },
  {
    schoolName: 'TK NEGERI 1 LALAN',
    name: 'Ibu Retno Wahyuni, S.Pd.Aud.',
    birthPlaceDate: 'Surakarta, 2 April 1988',
    nik: '1606110204880002',
    nip: '198804022014022003',
    pangkatGolongan: 'Penata - III/c',
    jabatan: 'Kepala Sekolah / Guru',
    skTanggal: '2021-02-10',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=60'
  }
];

export const INITIAL_SCHOOL_TEACHERS: SchoolTeacher[] = [
  {
    id: 'ST1',
    schoolName: 'SDN AGUNG JAYA',
    name: 'Ahmad Faisal, S.Pd.',
    birthPlaceDate: 'Lalan, 12 Juni 1994',
    nik: '1606111206940003',
    nip: '-',
    pangkatGolongan: 'Penata Muda - III/a',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'PPPK',
    tugasMengajar: 'Guru Kelas 4'
  },
  {
    id: 'ST2',
    schoolName: 'SDN AGUNG JAYA',
    name: 'Rina Herawati, S.Pd.',
    birthPlaceDate: 'Sekayu, 25 Desember 1989',
    nik: '1606112512890001',
    nip: '198912252015032004',
    pangkatGolongan: 'Penata - III/c',
    jabatan: 'Guru Mapel',
    jenisPegawai: 'PNS',
    tugasMengajar: 'PJOK'
  },
  {
    id: 'ST3',
    schoolName: 'SDN AGUNG JAYA',
    name: 'Budi Santoso, S.Pd.',
    birthPlaceDate: 'Lalan, 5 Agustus 1996',
    nik: '1606110508960002',
    nip: '-',
    pangkatGolongan: '-',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'Honor',
    tugasMengajar: 'Guru Kelas 5'
  },
  {
    id: 'ST4',
    schoolName: 'SMPN 1 LALAN',
    name: 'Supardi, S.Pd.',
    birthPlaceDate: 'Sleman, 15 Oktober 1982',
    nik: '1606111510820005',
    nip: '198210152009041001',
    pangkatGolongan: 'Pembina - IV/a',
    jabatan: 'Guru Mapel',
    jenisPegawai: 'PNS',
    tugasMengajar: 'Matematika'
  },
  {
    id: 'ST5',
    schoolName: 'SMPN 1 LALAN',
    name: 'Diah Permata, S.Pd.',
    birthPlaceDate: 'Sekayu, 18 Agustus 1991',
    nik: '1606111808910004',
    nip: '199108182023212015',
    pangkatGolongan: 'Penata Muda - III/a',
    jabatan: 'Guru Mapel',
    jenisPegawai: 'PPPK',
    tugasMengajar: 'Bahasa Inggris'
  },
  {
    id: 'ST6',
    schoolName: 'TK NEGERI 1 LALAN',
    name: 'Siti Aminah, S.Pd.I.',
    birthPlaceDate: 'Lalan, 9 September 1995',
    nik: '1606110909950002',
    nip: '-',
    pangkatGolongan: '-',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'Honor',
    tugasMengajar: 'Kelas A'
  },
  {
    id: 'ST_PR1',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'PARDI',
    birthPlaceDate: 'Karang Manis, 11 Mei 1965',
    nik: '1606111105650001',
    nip: '196505111988041001',
    pangkatGolongan: 'Pembina - IV/a',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'PNS',
    tugasMengajar: 'Guru Kelas 2',
    gender: 'L',
    agama: 'Islam',
    tmt: '1988-04-01',
    masaKerjaTahun: 38,
    masaKerjaBulan: 3,
    pendidikanTerakhir: 'S1 PGSD',
    jjmMinggu: 24,
    keterangan: '-'
  },
  {
    id: 'ST_PR2',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'DEWANTO',
    birthPlaceDate: 'Jakarta, 31 Desember 1968',
    nik: '1606113112680001',
    nip: '196812311991041001',
    pangkatGolongan: 'Penata Tingkat I - III/d',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'PNS',
    tugasMengajar: 'Guru Kelas 3',
    gender: 'L',
    agama: 'Islam',
    tmt: '1991-04-01',
    masaKerjaTahun: 35,
    masaKerjaBulan: 3,
    pendidikanTerakhir: 'S1 PGSD',
    jjmMinggu: 24,
    keterangan: '-'
  },
  {
    id: 'ST_PR3',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'ASMA',
    birthPlaceDate: 'Musi Banyuasin, 29 Desember 1968',
    nik: '1606112912680002',
    nip: '196812291992112002',
    pangkatGolongan: 'Pembina - IV/a',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'PNS',
    tugasMengajar: 'Guru Kelas 1',
    gender: 'P',
    agama: 'Islam',
    tmt: '1992-11-01',
    masaKerjaTahun: 34,
    masaKerjaBulan: 3,
    pendidikanTerakhir: 'S1 PGSD',
    jjmMinggu: 24,
    keterangan: '-'
  },
  {
    id: 'ST_PR4',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'KUSMEINA PUJI RAHAYU',
    birthPlaceDate: 'Perumpung Raya, 11 Mei 1989',
    nik: '1606111105890003',
    nip: 'NUPTK. 2843767668300032',
    pangkatGolongan: '-',
    jabatan: 'Guru Mapel',
    jenisPegawai: 'Honor',
    tugasMengajar: 'Guru Mapel',
    gender: 'P',
    agama: 'Islam',
    tmt: '2009-07-01',
    masaKerjaTahun: 17,
    masaKerjaBulan: 3,
    pendidikanTerakhir: 'S1 PGSD',
    jjmMinggu: 24,
    keterangan: '-'
  },
  {
    id: 'ST_PR5',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'INDAH BUDIARTI',
    birthPlaceDate: 'Bajubang, Jambi, 23 Maret 1983',
    nik: '1606112303830001',
    nip: '198303232022212032',
    pangkatGolongan: 'Penata Muda - IX',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'PPPK',
    tugasMengajar: 'Guru Kelas 4',
    gender: 'P',
    agama: 'Islam',
    tmt: '2022-10-01',
    masaKerjaTahun: 18,
    masaKerjaBulan: 0,
    pendidikanTerakhir: 'S1 PGSD',
    jjmMinggu: 24,
    keterangan: '-'
  },
  {
    id: 'ST_PR6',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'KASMINI',
    birthPlaceDate: 'Tirta Mulya, 15 Desember 1989',
    nik: '1606111512890002',
    nip: 'NUPTK. 7547767668210023',
    pangkatGolongan: '-',
    jabatan: 'Guru Mapel',
    jenisPegawai: 'Honor',
    tugasMengajar: 'Guru Mapel',
    gender: 'P',
    agama: 'Islam',
    tmt: '2009-07-01',
    masaKerjaTahun: 17,
    masaKerjaBulan: 0,
    pendidikanTerakhir: 'S1 PGSD',
    jjmMinggu: 24,
    keterangan: '-'
  },
  {
    id: 'ST_PR7',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'MUHYIDIN',
    birthPlaceDate: 'Cilacap, 01 Mei 1985',
    nik: '1606110105850001',
    nip: '198505012022211011',
    pangkatGolongan: 'Penata Muda - IX',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'PPPK',
    tugasMengajar: 'Guru Kelas 5',
    gender: 'L',
    agama: 'Islam',
    tmt: '2022-10-01',
    masaKerjaTahun: 21,
    masaKerjaBulan: 0,
    pendidikanTerakhir: 'S1 PGSD',
    jjmMinggu: 24,
    keterangan: '-'
  },
  {
    id: 'ST_PR8',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'SAIFUL AMIN',
    birthPlaceDate: 'Lampung Tengah, 10 Juni 1984',
    nik: '1606111006840002',
    nip: '198406102022211017',
    pangkatGolongan: 'Penata Muda - IX',
    jabatan: 'Guru Kelas',
    jenisPegawai: 'PPPK',
    tugasMengajar: 'Guru Kelas 6',
    gender: 'L',
    agama: 'Islam',
    tmt: '2022-10-01',
    masaKerjaTahun: 21,
    masaKerjaBulan: 0,
    pendidikanTerakhir: 'S1 PGSD',
    jjmMinggu: 24,
    keterangan: '-'
  }
];

export const INITIAL_SCHOOL_STAFF: SchoolStaff[] = [
  {
    id: 'SS1',
    schoolName: 'SDN AGUNG JAYA',
    name: 'Eko Prasetyo, A.Ma.',
    birthPlaceDate: 'Lalan, 3 Februari 1992',
    nik: '1606110302920002',
    nip: '-',
    pangkatGolongan: '-',
    jabatan: 'Operator Sekolah',
    jenisPegawai: 'Honor'
  },
  {
    id: 'SS2',
    schoolName: 'SDN AGUNG JAYA',
    name: 'Joko Susilo',
    birthPlaceDate: 'Lalan, 28 November 1985',
    nik: '1606112811850005',
    nip: '-',
    pangkatGolongan: '-',
    jabatan: 'Penjaga Sekolah',
    jenisPegawai: 'Paruh Waktu'
  },
  {
    id: 'SS3',
    schoolName: 'SMPN 1 LALAN',
    name: 'Yanto Saputra, S.E.',
    birthPlaceDate: 'Palembang, 11 Maret 1988',
    nik: '1606111103880004',
    nip: '198803112020121002',
    pangkatGolongan: 'Penata - III/c',
    jabatan: 'Tenaga Administrasi/TU',
    jenisPegawai: 'PNS'
  },
  {
    id: 'SS4',
    schoolName: 'TK NEGERI 1 LALAN',
    name: 'Ambarwati, S.E.',
    birthPlaceDate: 'Lalan, 12 April 1996',
    nik: '1606111204960002',
    nip: '-',
    pangkatGolongan: '-',
    jabatan: 'Operator Sekolah',
    jenisPegawai: 'Honor'
  },
  {
    id: 'SS_PR1',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'AGUS WARSONO',
    birthPlaceDate: 'Musi Banyuasin, 16 Agustus 1996',
    nik: '1606111608960002',
    nip: 'NUPTK. 2148774675130123',
    pangkatGolongan: '-',
    jabatan: 'Penjaga Sekolah',
    jenisPegawai: 'Honor',
    gender: 'L',
    agama: 'Islam',
    tmt: '2019-01-01',
    masaKerjaTahun: 7,
    masaKerjaBulan: 11,
    pendidikanTerakhir: 'SMA',
    jjmMinggu: 0,
    keterangan: '-'
  },
  {
    id: 'SS_PR2',
    schoolName: 'SDN 2 PERUMPUNG RAYA',
    name: 'SYARIFUDIN',
    birthPlaceDate: 'Sukaraja, 02 November 1990',
    nik: '1606110211900003',
    nip: 'NUPTK. 4434768669130223',
    pangkatGolongan: '-',
    jabatan: 'Tenaga Administrasi/TU',
    jenisPegawai: 'Honor',
    gender: 'L',
    agama: 'Islam',
    tmt: '2021-03-01',
    masaKerjaTahun: 5,
    masaKerjaBulan: 4,
    pendidikanTerakhir: 'SMA',
    jjmMinggu: 0,
    keterangan: '-'
  }
];

// Helper to construct a dynamic fallback profile for any school
export function getFallbackProfile(schoolName: string, level: SchoolLevel): SchoolProfile {
  return {
    schoolName,
    npsn: SCHOOL_NPSN[schoolName] || '10605000',
    level,
    visi: 'Mewujudkan insan didik yang berakhlak mulia, cerdas, kreatif, berprestasi, dan siap menghadapi tantangan global.',
    misi: '1. Mengembangkan proses belajar yang dinamis dan berorientasi pada profil pelajar Pancasila.\n2. Meningkatkan kompetensi guru dan tenaga kependidikan secara berkelanjutan.\n3. Menyediakan fasilitas sarana pembelajaran yang aman dan modern.\n4. Mendorong keterlibatan aktif komite, orang tua, dan masyarakat dalam program sekolah.',
    alamatDesa: schoolName.includes('GALIH SARI') ? 'Desa Galih Sari' : 
                schoolName.includes('KARANG MAKMUR') ? 'Desa Karang Makmur' : 
                schoolName.includes('RINGIN AGUNG') ? 'Desa Ringin Agung' : 
                schoolName.includes('SRI GADING') ? 'Desa Sri Gading' : 
                schoolName.includes('BANDAR AGUNG') ? 'Desa Bandar Agung' : 'Desa Karang Agung (P.16)',
    kecamatan: 'Lalan',
    kabupaten: 'Musi Banyuasin',
    mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127500.0!2d104.3000!3d-2.3000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b2e3b2e3b2e3b%3A0x2e3b2e3b2e3b2e3b!2sKecamatan%20Lalan%2C%20Kabupaten%20Musi%20Banyuasin%2C%20Sumatera%20Selatan!5e0!3m2!1sid!2sid!4v1700000000000',
    latitude: -2.3000,
    longitude: 104.3000
  };
}

// Helper to construct a dynamic fallback kepala sekolah
export function getFallbackKepalaSekolah(schoolName: string): KepalaSekolah {
  return {
    schoolName,
    name: 'Belum Ditentukan',
    birthPlaceDate: 'Lalan, 1 Januari 1980',
    nik: '-',
    nip: '-',
    pangkatGolongan: '-',
    jabatan: 'Kepala Sekolah',
    skTanggal: '2022-01-01'
  };
}
