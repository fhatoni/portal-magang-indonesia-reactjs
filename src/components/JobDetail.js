import React from "react";
import { parseJsonArray, formatDate } from "../utils/helpers";

const JobDetail = ({ job, onBack }) => {
    if (!job) return null;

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

export default JobDetail;
