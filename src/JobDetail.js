import React from "react";

// Gaya sederhana untuk Komponen Detail
const detailContainerStyle = { padding: "20px", border: "1px solid #ddd", borderRadius: "10px" };
const backButtonStyle = {
  backgroundColor: "#6c757d",
  color: "white",
  padding: "10px 15px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  marginBottom: "20px",
};

function JobDetail({ job, onBack }) {
  // Parsing string JSON untuk tampilan yang lebih rapi
  const programStudi = job.program_studi ? JSON.parse(job.program_studi) : [];
  const jenjangPendidikan = job.jenjang ? JSON.parse(job.jenjang) : [];

  return (
    <div style={detailContainerStyle}>
      <button onClick={onBack} style={backButtonStyle}>
        ← Kembali ke Daftar Lowongan
      </button>

      <h1 style={{ marginTop: "20px" }}>{job.posisi}</h1>
      <hr />

      <h2>🏢 Detail Perusahaan</h2>
      <p>
        <strong>Nama Perusahaan:</strong> {job.perusahaan.nama_perusahaan}
        <br />
        <strong>Alamat Lengkap:</strong> {job.perusahaan.alamat}, {job.perusahaan.nama_kabupaten}, {job.perusahaan.nama_provinsi}
      </p>

      <h2>📋 Deskripsi & Persyaratan</h2>
      <p style={{ whiteSpace: "pre-line" }}>
        {/* Menggunakan pre-line untuk menjaga format baris baru (\n) */}
        {job.deskripsi_posisi}
      </p>

      <p>
        <strong>Jenjang Pendidikan:</strong> {jenjangPendidikan.join(", ") || "-"}
        <br />
        <strong>Program Studi Terkait:</strong> {programStudi.map((p) => p.title).join(", ") || "-"}
      </p>

      <h2>⏱️ Jadwal Penting</h2>
      <p>
        <strong>Batas Akhir Pendaftaran:</strong> {new Date(job.jadwal.tanggal_batas_pendaftaran).toLocaleDateString("id-ID")}
        <br />
        <strong>Mulai Magang:</strong> {new Date(job.jadwal.tanggal_mulai).toLocaleDateString("id-ID")}
      </p>

      <button onClick={onBack} style={backButtonStyle}>
        ← Kembali
      </button>
    </div>
  );
}

export default JobDetail;
