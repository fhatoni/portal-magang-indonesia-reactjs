import React from "react";
import JobCard from "./JobCard";

const JobList = ({ jobs, totalJobs, loading, currentPage, lastPage, setCurrentPage, onViewDetail, error }) => {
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
                    <JobCard key={job.id_posisi} job={job} onViewDetail={onViewDetail} />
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

export default JobList;
