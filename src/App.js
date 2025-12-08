import React, { useState, useEffect, useMemo } from "react";
import JobList from "./components/JobList";
import JobDetail from "./components/JobDetail";
import CompanyList from "./components/CompanyList";
import { fetchJobs, fetchCompanies } from "./services/api";

const App = () => {
  // --- State ---
  const [activeTab, setActiveTab] = useState("jobs"); // 'jobs' or 'companies'

  // Jobs Data (Server-Side Pagination)
  const [jobs, setJobs] = useState([]);
  const [jobsMeta, setJobsMeta] = useState({ total: 0, lastPage: 1 });

  // Companies Data (Client-Side Pagination from 1000 items)
  const [companies, setCompanies] = useState([]);
  // We don't rely on server meta for companies anymore since we fetch 'all' (1000)

  // Shared UI State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  // Pagination State
  const [currentJobPage, setCurrentJobPage] = useState(1);
  const [currentCompanyPage, setCurrentCompanyPage] = useState(1);
  const [serverCompanyPage, setServerCompanyPage] = useState(1); // Track server batch page

  // Filter State
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // --- Effects ---
  // --- Effects ---

  // 1. Fetch Jobs
  useEffect(() => {
    if (activeTab === "jobs" && !selectedJob) {
      setLoading(true);
      setError(null);

      fetchJobs(currentJobPage)
        .then((response) => {
          setJobs(response.data || []);
          if (response.meta?.pagination) {
            setJobsMeta({
              total: response.meta.pagination.total,
              lastPage: response.meta.pagination.last_page,
            });
          }
        })
        .catch((err) => {
          console.error("Error loading jobs:", err);
          setError("Gagal memuat data lowongan.");
          setJobs([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [activeTab, currentJobPage, selectedJob]);

  // 2. Fetch Companies (Once or if empty)
  useEffect(() => {
    if (activeTab === "companies" && !selectedJob && companies.length === 0) {
      setLoading(true);
      setError(null);

      fetchCompanies(1) // Always page 1 (1000 items)
        .then((response) => {
          setCompanies(response.data || []);
        })
        .catch((err) => {
          console.error("Error loading companies:", err);
          setError("Gagal memuat data perusahaan.");
          // Don't clear companies on error if we had some? (Though condition prevents running if length>0)
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [activeTab, selectedJob, companies.length]);

  // --- Handlers ---
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    // Reset standard pagination for jobs
    if (tab === "jobs") setCurrentJobPage(1);
    // Reset client pagination for companies
    if (tab === "companies") setCurrentCompanyPage(1);

    setSearchQuery("");
    setSelectedProvince("");
    setSelectedCity("");
    setSelectedJob(null);
    setError(null);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentCompanyPage(1); // Reset company page on search
  };

  const handleProvinceChange = (e) => {
    setSelectedProvince(e.target.value);
    setSelectedCity("");
    setCurrentCompanyPage(1); // Reset company page on filter
  };

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
    setCurrentCompanyPage(1); // Reset company page on filter
  };

  const handleViewDetail = (job) => {
    setSelectedJob(job);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedJob(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLoadMore = async () => {
    setLoading(true);
    try {
      const nextPage = serverCompanyPage + 1;
      const response = await fetchCompanies(nextPage);
      const newCompanies = response.data || [];

      if (newCompanies.length > 0) {
        // Unique check to avoid duplicates if API returns same data
        const existingIds = new Set(companies.map(c => c.id_perusahaan));
        const uniqueNewCompanies = newCompanies.filter(c => !existingIds.has(c.id_perusahaan));

        if (uniqueNewCompanies.length > 0) {
          setCompanies(prev => [...prev, ...uniqueNewCompanies]);
          setServerCompanyPage(nextPage);
        } else {
          console.log("No new unique companies found in next batch.");
          // Optionally handle "End of Data" visual cue
        }
      }
    } catch (err) {
      console.error("Error loading more data:", err);
      setError("Gagal memuat data tambahan.");
    } finally {
      setLoading(false);
    }
  };

  // --- Helper: Extract Locations ---
  const currentData = activeTab === "jobs" ? jobs : companies;

  const provinces = useMemo(() => {
    const rawProvinces = currentData.map(item =>
      activeTab === "jobs" ? item.perusahaan?.nama_provinsi : item.nama_provinsi
    ).filter(Boolean);
    return [...new Set(rawProvinces)].sort();
  }, [currentData, activeTab]);

  const cities = useMemo(() => {
    if (!selectedProvince) return [];
    const rawCities = currentData
      .filter(item => {
        const p = activeTab === "jobs" ? item.perusahaan?.nama_provinsi : item.nama_provinsi;
        return p === selectedProvince;
      })
      .map(item =>
        activeTab === "jobs" ? item.perusahaan?.nama_kabupaten : item.nama_kabupaten
      ).filter(Boolean);
    return [...new Set(rawCities)].sort();
  }, [currentData, activeTab, selectedProvince]);

  // --- Filtering & Slicing ---

  // Jobs (Server Side Pagination - Filter applied to current 10 items)
  const filteredJobs = useMemo(() => jobs.filter((job) => {
    if (searchQuery) {
      const term = searchQuery.toLowerCase();
      const matchesSearch =
        job.posisi?.toLowerCase().includes(term) ||
        job.perusahaan?.nama_perusahaan?.toLowerCase().includes(term) ||
        job.perusahaan?.nama_kabupaten?.toLowerCase().includes(term);
      if (!matchesSearch) return false;
    }
    if (selectedProvince && job.perusahaan?.nama_provinsi !== selectedProvince) return false;
    if (selectedCity && job.perusahaan?.nama_kabupaten !== selectedCity) return false;
    return true;
  }), [jobs, searchQuery, selectedProvince, selectedCity]);

  // Companies (Client Side Pagination - Filter applied to ALL fetched items)
  const filteredAllCompanies = useMemo(() => companies.filter((company) => {
    if (searchQuery) {
      const term = searchQuery.toLowerCase();
      const matchesSearch =
        company.nama_perusahaan?.toLowerCase().includes(term) ||
        company.nama_sektor_usaha?.toLowerCase().includes(term) ||
        company.nama_kabupaten?.toLowerCase().includes(term);
      if (!matchesSearch) return false;
    }
    if (selectedProvince && company.nama_provinsi !== selectedProvince) return false;
    if (selectedCity && company.nama_kabupaten !== selectedCity) return false;
    return true;
  }), [companies, searchQuery, selectedProvince, selectedCity]);

  // Companies Paged
  const ITEMS_PER_PAGE = 20;
  const companyTotalPages = Math.ceil(filteredAllCompanies.length / ITEMS_PER_PAGE);
  const slicedCompanies = filteredAllCompanies.slice(
    (currentCompanyPage - 1) * ITEMS_PER_PAGE,
    currentCompanyPage * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col">
      {/* --- Optimized Header --- */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between py-3 sm:h-16 gap-3">
            {/* Logo */}
            <div onClick={handleBack} className="flex items-center gap-2.5 cursor-pointer group hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center text-white shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <h1 className="text-base font-bold text-gray-900 leading-none">Portal Magang</h1>
                <p className="text-[10px] text-gray-500 font-medium tracking-wide">INDONESIA</p>
              </div>
            </div>

            {/* Tabs - Scrolls horizontally on very small screens if needed */}
            {!selectedJob && (
              <nav className="flex bg-gray-100 p-1 rounded-lg w-full sm:w-auto mt-2 sm:mt-0">
                <button
                  onClick={() => handleTabChange("jobs")}
                  className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 text-center ${activeTab === "jobs" ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                >
                  Lowongan
                </button>
                <button
                  onClick={() => handleTabChange("companies")}
                  className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 text-center ${activeTab === "companies" ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                >
                  Perusahaan
                </button>
              </nav>
            )}
          </div>
        </div>
      </header>


      {/* --- Main Content --- */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">

        {/* --- Hero Section (Compact) --- */}
        {!selectedJob && (
          <div className="mb-8">
            {/* Hero Title */}
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Temukan <span className="text-blue-600">Peluangmu</span>
              </h2>
              <p className="text-sm text-gray-500 max-w-lg mx-auto">
                Cari magang impian di ribuan perusahaan dan instansi pemerintah.
                {activeTab === "companies" && companies.length > 0 &&
                  <span className="block mt-1 text-xs text-teal-600 font-medium"> Data yang dimuat sebanyak {companies.length} data perusahaan, muat lagi data perusahaan untuk pencarian akurat</span>
                }
              </p>
            </div>

            {/* Compact Search & Filter Card */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                {/* Search Input */}
                <div className="md:col-span-5 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder={activeTab === "jobs" ? "Cari lowongan / perusahaan..." : "Cari nama perusahaan..."}
                    value={searchQuery}
                    onChange={handleSearch}
                  />
                </div>

                {/* Province Filter */}
                <div className="md:col-span-3.5 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                  </div>
                  <select
                    value={selectedProvince}
                    onChange={handleProvinceChange}
                    className="appearance-none block w-full pl-9 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors cursor-pointer disabled:bg-gray-100"
                    disabled={loading || provinces.length === 0}
                  >
                    <option value="">Semua Provinsi</option>
                    {provinces.map((prov) => (
                      <option key={prov} value={prov}>{prov}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>

                {/* City Filter */}
                <div className="md:col-span-3.5 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3" /></svg>
                  </div>
                  <select
                    value={selectedCity}
                    onChange={handleCityChange}
                    className="appearance-none block w-full pl-9 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors cursor-pointer disabled:bg-gray-100"
                    disabled={!selectedProvince || cities.length === 0}
                  >
                    <option value="">{selectedProvince ? "Semua Kota/Kab" : "Pilih Provinsi First"}</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {(searchQuery || selectedProvince) && (
                <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-100">
                  {searchQuery && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                      "{searchQuery}"
                      <button onClick={() => setSearchQuery("")} className="hover:text-blue-900"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </span>
                  )}
                  {selectedProvince && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-teal-50 text-teal-700 rounded text-xs font-medium">
                      {selectedProvince}
                      <button onClick={() => { setSelectedProvince(""); setSelectedCity(""); }} className="hover:text-teal-900"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </span>
                  )}
                  {selectedCity && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-teal-50 text-teal-700 rounded text-xs font-medium">
                      {selectedCity}
                      <button onClick={() => setSelectedCity("")} className="hover:text-teal-900"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </span>
                  )}
                  <button onClick={() => { setSearchQuery(""); setSelectedProvince(""); setSelectedCity(""); }} className="text-xs text-red-500 hover:text-red-700 ml-auto font-medium">
                    Hapus Filter
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {selectedJob ? (
          // --- DETAIL VIEW ---
          <JobDetail job={selectedJob} onBack={handleBack} />
        ) : (
          // --- LIST VIEWS ---
          <>
            {activeTab === "jobs" ? (
              <JobList
                jobs={filteredJobs}
                totalJobs={jobsMeta.total}
                loading={loading}
                currentPage={currentJobPage}
                lastPage={jobsMeta.lastPage}
                setCurrentPage={setCurrentJobPage}
                onViewDetail={handleViewDetail}
                error={error}
              />
            ) : (
              <CompanyList
                companies={slicedCompanies} // Use sliced data
                totalCompanies={filteredAllCompanies.length} // Use total filtered count
                loading={loading}
                currentPage={currentCompanyPage}
                lastPage={companyTotalPages}
                setCurrentPage={setCurrentCompanyPage}
                onLoadMore={handleLoadMore} // Pass the handler
                error={error}
              />
            )}
          </>
        )}
      </main>

      {/* --- Simple Footer --- */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <p className="text-center text-gray-400 text-xs sm:text-sm">&copy; {new Date().getFullYear()} Portal Magang Indonesia. Data courtesy of Kemnaker RI.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
