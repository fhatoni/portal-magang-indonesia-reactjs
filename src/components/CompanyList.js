import React from "react";

const CompanyList = ({ companies, totalCompanies, loading, currentPage, lastPage, setCurrentPage, onLoadMore, error }) => {
    if (loading && companies.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 border-4 border-gray-200 border-t-teal-600 rounded-full animate-spin reverse"></div>
                    </div>
                </div>
                <p className="mt-6 text-lg font-medium text-gray-700">Memuat daftar perusahaan...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto py-16 px-4">
                <div className="bg-red-50 rounded-2xl p-8 text-center border border-red-100">
                    <p className="text-red-700 font-medium mb-4">{error}</p>
                    <button onClick={() => window.location.reload()} className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                        Coba Lagi
                    </button>
                </div>
            </div>
        );
    }

    if (companies.length === 0 && !loading) {
        return (
            <div className="max-w-2xl mx-auto py-20 text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Tidak Ada Perusahaan Ditemukan</h3>
                <p className="text-gray-600 mb-6">Coba ubah kata kunci pencarian Anda atau muat lebih banyak data.</p>
                <button
                    onClick={onLoadMore}
                    disabled={loading}
                    className="px-6 py-2.5 bg-blue-50 text-blue-700 font-medium rounded-xl hover:bg-blue-100 transition-colors flex items-center gap-2 mx-auto disabled:opacity-50"
                >
                    {loading ? (
                        <>
                            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            Memuat...
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
                            Muat Lebih Banyak Data
                        </>
                    )}
                </button>
            </div>
        );
    }

    const CompanyCard = ({ company }) => (
        <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 hover:border-blue-200 flex flex-col h-full">
            <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 flex-shrink-0 bg-gray-50 rounded-xl border border-gray-100 p-2 flex items-center justify-center">
                    {company.logo ? (
                        <img
                            src={company.logo}
                            alt={company.nama_perusahaan}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://via.placeholder.com/64x64?text=Logo";
                            }}
                        />
                    ) : (
                        <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    )}
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">{company.nama_perusahaan}</h3>
                    <p className="text-sm text-gray-500 mt-1">{company.nama_sektor_usaha}</p>
                </div>
            </div>

            <div className="mt-auto space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <span className="truncate">{company.nama_kabupaten}, {company.nama_provinsi}</span>
                </div>

                {company.ref_jumlah_pegawai?.jumlah_pegawai && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>
                            {company.ref_jumlah_pegawai.jumlah_pegawai.split('. ')[1] || company.ref_jumlah_pegawai.jumlah_pegawai}
                        </span>
                    </div>
                )}

            </div>
        </div>
    );

    return (
        <div className="w-full">
            {/* Header Statistik */}
            <div className="mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Daftar Perusahaan</h2>
                    <p className="text-gray-600">Mitra magang terpercaya</p>
                </div>
                <div className="bg-blue-50 text-blue-800 px-4 py-2 rounded-lg font-semibold">
                    {totalCompanies.toLocaleString()} Perusahaan
                </div>
            </div>

            {/* Load More Data (Moved to Top) */}
            <div className="flex justify-center mb-6">
                <button
                    onClick={onLoadMore}
                    disabled={loading}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50"
                >
                    {loading ? (
                        <>
                            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            Sedang memuat data tambahan...
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                            Muat 1000 Perusahaan Lagi
                        </>
                    )}
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
                {companies.map((company) => (
                    <CompanyCard key={company.id_perusahaan} company={company} />
                ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-gray-200">
                <div className="text-gray-700 font-medium">
                    Halaman <span className="font-bold">{currentPage}</span> dari <span className="font-bold">{lastPage}</span>
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={() => setCurrentPage((prev) => prev - 1)} disabled={currentPage === 1 || loading} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${currentPage === 1 || loading ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"}`}>
                        Sebelumnya
                    </button>

                    <button onClick={() => setCurrentPage((prev) => prev + 1)} disabled={currentPage === lastPage || loading} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${currentPage === lastPage || loading ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"}`}>
                        Berikutnya
                    </button>
                </div>
            </div>


        </div>
    );
};

export default CompanyList;
