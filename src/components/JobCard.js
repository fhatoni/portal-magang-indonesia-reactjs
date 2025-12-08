import React from "react";
import { parseJsonArray, formatShortDate } from "../utils/helpers";

const JobCard = ({ job, onViewDetail }) => {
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

export default JobCard;
