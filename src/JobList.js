import React, { useState, useEffect } from "react";

// --- Fungsi Pengambilan Data ---
const fetchJobs = async (page) => {
  const API_ENDPOINT = `https://maganghub.kemnaker.go.id/be/v1/api/list/vacancies-aktif?page=${page}`;

  const response = await fetch(API_ENDPOINT);
  if (!response.ok) {
    throw new Error(`Gagal memuat data lowongan. Kode Status: ${response.status}`);
  }
  const data = await response.json();
  return data;
};

// --- Komponen JobDetail ---
const JobDetail = ({ job, onBack }) => {
  if (!job) return null;

  // Fungsi untuk parsing array JSON dari string
  const parseJsonArray = (str) => {
    try {
      if (!str) return [];
      return JSON.parse(str);
    } catch (error) {
      console.error("Error parsing JSON:", error);
      return [];
    }
  };

  // Render list dengan bullet points
  const renderList = (content) => {
    if (!content) return null;
    // Split by newlines and filter empty lines
    const items = content
      .split("\n")
      .filter((item) => item.trim())
      .map((item) => item.replace(/^\d+\.\s*/, "").trim()); // Remove numbering

    if (items.length === 0) return null;

    return (
      <ul className="list-disc pl-6 space-y-2.5 text-gray-700">
        {items.map((item, index) => (
          <li key={index} className="leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    );
  };

  // Format tanggal dengan opsi yang lebih baik
  const formatDate = (dateString) => {
    if (!dateString) return "Tidak ditentukan";

    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch (error) {
      return dateString;
    }
  };

  const mapQuery = `${job.perusahaan.nama_kabupaten}, ${job.perusahaan.nama_provinsi}`;
  const programStudi = parseJsonArray(job.program_studi);
  const jenjang = parseJsonArray(job.jenjang);
  const gaji = job.gaji || "Disesuaikan dengan kebijakan instansi";

  return (
    <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-xl w-full max-w-5xl mx-auto transition-all duration-300 animate-fadeIn">
      {/* Header dengan Background Gradient */}
      <div className="relative mb-8">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium mb-8 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
          <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Daftar
        </button>

        <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-3">
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold mb-3 leading-tight">{job.posisi}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">{job.perusahaan.nama_perusahaan}</h2>
                {job.government_agency?.government_agency_name && <span className="text-sm bg-white/10 px-3 py-1.5 rounded-full">{job.government_agency.government_agency_name}</span>}
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex flex-wrap gap-2">
              <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${job.ref_status_posisi?.nama_status_posisi === "Terverifikasi" ? "bg-gradient-to-r from-green-500 to-green-600 text-white" : "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white"}`}>{job.ref_status_posisi?.nama_status_posisi || "Pending"}</span>

              {/* Kuota Badge */}
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <span className="text-sm font-medium">
                  {job.jumlah_terdaftar || 0} / {job.jumlah_kuota || 1} Pendaftar
                </span>
              </div>
            </div>
          </div>

          {/* Angkatan dan Tahun */}
          <div className="mt-4 text-blue-100">
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>Angkatan {job.jadwal?.angkatan || "-"}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Tahun {job.jadwal?.tahun || "-"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Informasi Utama dalam Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {/* Gaji */}
        <div className="bg-gradient-to-br from-blue-50 to-white p-5 rounded-xl border border-blue-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700">Gaji</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{gaji}</p>
        </div>

        {/* Lokasi */}
        <div className="bg-gradient-to-br from-teal-50 to-white p-5 rounded-xl border border-teal-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-teal-100 rounded-lg">
              <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700">Lokasi</h3>
          </div>
          <div className="space-y-1">
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-gray-900 hover:text-teal-600 transition-colors duration-200 inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50 rounded">
              {job.perusahaan.nama_kabupaten}, {job.perusahaan.nama_provinsi}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            {job.perusahaan.alamat && <p className="text-sm text-gray-600">{job.perusahaan.alamat}</p>}
          </div>
        </div>

        {/* Batas Pendaftaran */}
        <div className="bg-gradient-to-br from-purple-50 to-white p-5 rounded-xl border border-purple-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700">Batas Pendaftaran</h3>
          </div>
          <p className="text-lg font-bold text-purple-700">{formatDate(job.jadwal?.tanggal_batas_pendaftaran)}</p>
          <p className="text-sm text-gray-600 mt-1">
            {formatDate(job.jadwal?.tanggal_mulai)} - {formatDate(job.jadwal?.tanggal_selesai)}
          </p>
        </div>

        {/* Kuota dan Pendaftar */}
        <div className="bg-gradient-to-br from-amber-50 to-white p-5 rounded-xl border border-amber-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-700">Kuota</h3>
          </div>
          <div className="mb-2">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Terdaftar</span>
              <span>
                {job.jumlah_terdaftar || 0} / {job.jumlah_kuota || 1}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full"
                style={{
                  width: `${Math.min(100, ((job.jumlah_terdaftar || 0) / (job.jumlah_kuota || 1)) * 100)}%`,
                }}
              ></div>
            </div>
          </div>
          <span className="text-sm font-medium text-amber-700">{job.jumlah_kuota === 1 ? "1 Posisi tersedia" : `${job.jumlah_kuota} Posisi tersedia`}</span>
        </div>
      </div>

      {/* Informasi Program Studi dan Jenjang */}
      {(programStudi.length > 0 || jenjang.length > 0) && (
        <div className="mb-8 p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Kualifikasi Pendidikan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programStudi.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                  </svg>
                  Program Studi
                </h4>
                <div className="flex flex-wrap gap-2">
                  {programStudi.map((prodi, index) => (
                    <span key={index} className="px-3 py-1.5 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                      {prodi.title || prodi}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {jenjang.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  Jenjang Pendidikan
                </h4>
                <div className="flex flex-wrap gap-2">
                  {jenjang.map((j, index) => (
                    <span key={index} className="px-3 py-1.5 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                      {j}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Konten Detail */}
      <div className="space-y-10">
        {/* Deskripsi Pekerjaan */}
        {job.deskripsi_posisi && (
          <section className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Deskripsi Pekerjaan</h3>
            </div>
            <div className="prose prose-lg max-w-none">
              <div className="text-gray-700 leading-relaxed bg-white p-5 rounded-xl border">{renderList(job.deskripsi_posisi)}</div>
            </div>
          </section>
        )}

        {/* Persyaratan Khusus */}
        {job.syarat_khusus && (
          <section className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-teal-500 to-teal-600 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Persyaratan Khusus</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border">{renderList(job.syarat_khusus)}</div>
          </section>
        )}

        {/* Informasi Jadwal Lengkap */}
        <section className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Jadwal Program</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Periode Pendaftaran</h4>
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Mulai: {formatDate(job.jadwal?.tanggal_pendaftaran_awal)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>Berakhir: {formatDate(job.jadwal?.tanggal_pendaftaran_akhir)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Periode Magang</h4>
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Mulai: {formatDate(job.jadwal?.tanggal_mulai)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Selesai: {formatDate(job.jadwal?.tanggal_selesai)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Seleksi</h4>
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Mulai: {formatDate(job.jadwal?.tanggal_seleksi_mulai)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Berakhir: {formatDate(job.jadwal?.tanggal_seleksi_akhir)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Pengumuman</h4>
                <div className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                    </svg>
                    <span>
                      {formatDate(job.jadwal?.tanggal_pengumuman_mulai)} - {formatDate(job.jadwal?.tanggal_pengumuman_akhir)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Informasi Perusahaan */}
        <section className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Informasi Perusahaan</h3>
          </div>

          <div className="bg-white p-6 rounded-xl border">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Logo Perusahaan */}
              {job.perusahaan.logo && (
                <div className="flex-shrink-0">
                  <img
                    src={job.perusahaan.logo}
                    alt={`Logo ${job.perusahaan.nama_perusahaan}`}
                    className="w-32 h-32 object-contain bg-gray-100 rounded-lg p-2"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/128x128?text=No+Logo";
                    }}
                  />
                </div>
              )}

              <div className="flex-1">
                <h4 className="text-xl font-bold text-gray-900 mb-3">{job.perusahaan.nama_perusahaan}</h4>

                {/* Informasi Instansi Pemerintah */}
                {job.government_agency?.government_agency_name && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Instansi Pemerintah:</p>
                    <p className="font-medium text-gray-800">{job.government_agency.government_agency_name}</p>
                  </div>
                )}

                {/* Alamat */}
                {job.perusahaan.alamat && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Alamat:</p>
                    <p className="text-gray-800">{job.perusahaan.alamat}</p>
                  </div>
                )}

                {/* Lokasi */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Kabupaten/Kota:</p>
                    <p className="font-medium text-gray-800">{job.perusahaan.nama_kabupaten}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Provinsi:</p>
                    <p className="font-medium text-gray-800">{job.perusahaan.nama_provinsi}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

// --- Komponen JobList ---
const JobList = ({ jobs, totalJobs, loading, currentPage, lastPage, setCurrentPage, onViewDetail, error }) => {
  // Fungsi untuk parsing data
  const parseJsonArray = (str) => {
    try {
      if (!str) return [];
      return JSON.parse(str);
    } catch (error) {
      return [];
    }
  };

  // Format tanggal singkat
  const formatShortDate = (dateString) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
      });
    } catch (error) {
      return dateString.split(" ")[0];
    }
  };

  if (loading && jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-teal-600 rounded-full animate-spin reverse"></div>
          </div>
        </div>
        <p className="mt-6 text-lg font-medium text-gray-700">Memuat daftar lowongan...</p>
        <p className="text-gray-500 mt-2">Mohon tunggu sebentar</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4">
        <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-8 text-center border border-red-100">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Terjadi Kesalahan</h3>
          <p className="text-gray-700 mb-6">{error}</p>
          <button onClick={() => window.location.reload()} className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  if (jobs.length === 0 && !loading) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">Tidak Ada Lowongan Tersedia</h3>
        <p className="text-gray-600 mb-8">Saat ini belum ada lowongan yang tersedia. Silakan cek kembali nanti.</p>
      </div>
    );
  }

  // Helper Card Component
  const JobCard = ({ job }) => {
    const mapQuery = `${job.perusahaan.nama_kabupaten}, ${job.perusahaan.nama_provinsi}`;
    const programStudi = parseJsonArray(job.program_studi);
    const jenjang = parseJsonArray(job.jenjang);
    const isVerified = job.ref_status_posisi?.nama_status_posisi === "Terverifikasi";
    const deadline = new Date(job.jadwal?.tanggal_batas_pendaftaran);
    const isExpired = deadline < new Date();
    const daysLeft = Math.ceil((deadline - new Date()) / (1000 * 60 * 60 * 24));

    return (
      <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 hover:border-blue-200 flex flex-col h-full">
        {/* Header dengan Status dan Deadline */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-wrap gap-2">
            {/* Status Verifikasi */}
            {isVerified && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-green-50 to-green-100 text-green-800 text-xs font-semibold rounded-full border border-green-200">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Terverifikasi
              </span>
            )}

            {/* Badge Deadline */}
            {!isExpired ? (
              <span className={`inline-flex items-center gap-1 px-3 py-1 ${daysLeft <= 3 ? "bg-gradient-to-r from-red-50 to-red-100 text-red-800 border-red-200" : "bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border-amber-200"} text-xs font-semibold rounded-full border`}>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {daysLeft > 0 ? `${daysLeft} hari lagi` : "Hari ini"}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-gray-50 to-gray-100 text-gray-600 text-xs font-semibold rounded-full border border-gray-200">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Ditutup
              </span>
            )}

            {/* Badge Kuota */}
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 text-xs font-semibold rounded-full border border-blue-200">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {job.jumlah_kuota || 1} posisi
            </span>
          </div>

          {/* Logo Perusahaan Kecil */}
          {job.perusahaan.logo && (
            <img
              src={job.perusahaan.logo}
              alt={`Logo ${job.perusahaan.nama_perusahaan}`}
              className="w-12 h-12 object-contain bg-gray-100 rounded-lg p-1 border"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/48x48?text=Logo";
              }}
            />
          )}
        </div>

        {/* Judul dan Perusahaan */}
        <div className="mb-4 flex-grow">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{job.posisi}</h3>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-700">{job.perusahaan.nama_perusahaan}</p>
              {job.government_agency?.government_agency_name && <p className="text-xs text-gray-500 mt-1">{job.government_agency.government_agency_name}</p>}
            </div>
          </div>
        </div>

        {/* Program Studi dan Jenjang */}
        {(programStudi.length > 0 || jenjang.length > 0) && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1 mb-2">
              {programStudi.slice(0, 2).map((prodi, index) => (
                <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded">
                  {prodi.title || prodi}
                </span>
              ))}
              {jenjang.slice(0, 2).map((j, index) => (
                <span key={index} className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">
                  {j}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Detail Informasi */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span className="font-medium">Lokasi:</span>
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-600 hover:underline transition-colors truncate focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded" title="Lihat di Google Maps">
              {job.perusahaan.nama_kabupaten}
            </a>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">Batas:</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-700 font-medium">{formatShortDate(job.jadwal?.tanggal_batas_pendaftaran)}</span>
              <span className="text-xs text-gray-500">Angkatan {job.jadwal?.angkatan || "-"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="font-medium">Pendaftar:</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>{job.jumlah_terdaftar || 0} terdaftar</span>
                <span>{job.jumlah_kuota || 1} kuota</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-1.5 rounded-full"
                  style={{
                    width: `${Math.min(100, ((job.jumlah_terdaftar || 0) / (job.jumlah_kuota || 1)) * 100)}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tombol Action */}
        <button onClick={() => onViewDetail(job)} className="group relative w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold py-3.5 rounded-xl hover:shadow-xl transition-all duration-300 overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed" disabled={isExpired}>
          <span className="relative z-10 flex items-center justify-center gap-2">
            {isExpired ? "Pendaftaran Ditutup" : "Lihat Detail"}
            {!isExpired && (
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* Header dengan Statistik */}
      <div className="mb-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Lowongan Magang Tersedia</h1>
            <p className="text-gray-600">Temukan kesempatan magang terbaik di instansi pemerintah dan perusahaan</p>
          </div>
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-3 rounded-2xl shadow-lg">
            <div className="text-3xl font-bold">{totalJobs.toLocaleString("id-ID")}</div>
            <div className="text-sm opacity-90">Total Lowongan</div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{jobs.filter((job) => job.ref_status_posisi?.nama_status_posisi === "Terverifikasi").length}</p>
                <p className="text-sm text-gray-600">Terverifikasi</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {
                    jobs.filter((job) => {
                      const deadline = new Date(job.jadwal?.tanggal_batas_pendaftaran);
                      const daysLeft = Math.ceil((deadline - new Date()) / (1000 * 60 * 60 * 24));
                      return daysLeft <= 3 && daysLeft > 0;
                    }).length
                  }
                </p>
                <p className="text-sm text-gray-600">Segera Ditutup</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{jobs.reduce((sum, job) => sum + (job.jumlah_kuota || 1), 0)}</p>
                <p className="text-sm text-gray-600">Total Kuota</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Lowongan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {jobs.map((job) => (
          <JobCard key={job.id_posisi} job={job} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-gray-200">
        <div className="text-gray-700 font-medium">
          Menampilkan <span className="text-blue-600 font-bold">{jobs.length}</span> dari <span className="text-blue-600 font-bold">{totalJobs.toLocaleString("id-ID")}</span> lowongan
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentPage((prev) => prev - 1)} disabled={currentPage === 1 || loading} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${currentPage === 1 || loading ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-gray-100 to-white text-gray-700 hover:from-gray-200 hover:shadow-md border border-gray-300"}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Sebelumnya
          </button>

          {/* Page Numbers */}
          <div className="flex items-center gap-2">
            {Array.from({ length: Math.min(5, lastPage) }, (_, i) => {
              let pageNum;
              if (lastPage <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= lastPage - 2) {
                pageNum = lastPage - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              if (pageNum < 1 || pageNum > lastPage) return null;

              return (
                <button key={pageNum} onClick={() => setCurrentPage(pageNum)} className={`w-10 h-10 flex items-center justify-center rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${currentPage === pageNum ? "bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"}`}>
                  {pageNum}
                </button>
              );
            })}
          </div>

          <button onClick={() => setCurrentPage((prev) => prev + 1)} disabled={currentPage === lastPage || loading} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${currentPage === lastPage || loading ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-gray-100 to-white text-gray-700 hover:from-gray-200 hover:shadow-md border border-gray-300"}`}>
            Berikutnya
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-6">
          <div className="inline-flex items-center gap-3 text-blue-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            Memuat data...
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main Application Component ---
const App = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    if (selectedJob) return;

    setLoading(true);
    setError(null);

    const fetchData = async () => {
      try {
        const response = await fetchJobs(currentPage);
        const { data, meta } = response;

        setJobs(data || []);

        if (meta && meta.pagination) {
          setLastPage(meta.pagination.last_page);
          setTotalJobs(meta.pagination.total);
        }
      } catch (err) {
        console.error("Error fetching job list:", err);
        setError("Gagal memuat data lowongan. Silakan periksa koneksi internet Anda atau coba lagi.");
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentPage, selectedJob]);

  const handleViewDetail = (job) => {
    setSelectedJob(job);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedJob(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white font-sans">
      {/* Header Modern */}
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-teal-900 shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-400/20 to-teal-400/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                <svg className="w-12 h-12 sm:w-14 sm:h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
              Portal <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Magang</span> Indonesia
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Temukan kesempatan magang terbaik dari
              <span className="font-semibold text-white"> MagangHub Kemenaker RI</span>
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium">💼 {totalJobs.toLocaleString("id-ID")} Lowongan Aktif</div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium">📍 Seluruh Indonesia</div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium">⚡ Data Real-time</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 -mt-8 relative z-10">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-4 sm:p-8 border border-white/20">{selectedJob ? <JobDetail job={selectedJob} onBack={handleBack} /> : <JobList jobs={jobs} totalJobs={totalJobs} loading={loading} currentPage={currentPage} lastPage={lastPage} setCurrentPage={setCurrentPage} onViewDetail={handleViewDetail} error={error} />}</div>
      </main>

      {/* Footer Modern */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Portal Magang Indonesia</h3>
              </div>
              <p className="text-gray-300 max-w-md">Platform unofficial untuk menemukan peluang magang terbaik di seluruh Indonesia. Data diambil langsung dari MagangHub Kementerian Ketenagakerjaan Republik Indonesia.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              <div>
                <h4 className="font-semibold text-lg mb-4">Kontak</h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    (021) 123-4567
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89-5.26a2 2 0 012.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    info@maganghub.kemnaker.go.id
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Portal Magang Indonesia. Semua hak dilindungi.</p>
            <p className="mt-2 text-sm">Data Diambil dari API MagangHub Kementerian Ketenagakerjaan Republik Indonesia</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
