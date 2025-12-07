import React, { useState } from "react";
import JobList from "./JobList";
import JobDetail from "./JobDetail";

function App() {
  // Menyimpan data lowongan yang sedang dilihat detailnya. Jika null, tampilkan daftar.
  const [selectedJob, setSelectedJob] = useState(null);

  // Fungsi yang dipicu dari JobList untuk berpindah ke mode detail
  const handleViewDetail = (jobData) => {
    setSelectedJob(jobData);
  };

  // Fungsi untuk kembali ke mode daftar
  const handleBackToList = () => {
    setSelectedJob(null);
  };

  return (
    <div className="container">
      {selectedJob ? (
        // Tampilkan Detail
        <JobDetail job={selectedJob} onBack={handleBackToList} />
      ) : (
        // Tampilkan Daftar
        <JobList onViewDetail={handleViewDetail} />
      )}
    </div>
  );
}

export default App;
