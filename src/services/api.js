export const fetchJobs = async (page) => {
    const API_ENDPOINT = `https://maganghub.kemnaker.go.id/be/v1/api/list/vacancies-aktif?page=${page}`;

    const response = await fetch(API_ENDPOINT);
    if (!response.ok) {
        throw new Error(`Gagal memuat data lowongan. Kode Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
};

export const fetchCompanies = async (page) => {
    const API_ENDPOINT = `https://maganghub.kemnaker.go.id/be/v1/api/list/companies?page=${page}`;

    const response = await fetch(API_ENDPOINT);
    if (!response.ok) {
        throw new Error(`Gagal memuat data perusahaan. Kode Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
};
