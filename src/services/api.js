export const fetchJobs = async (page) => {
    const API_ENDPOINT = `https://maganghub.kemnaker.go.id/be/v1/api/list/vacancies-aktif?page=${page}`;

    const response = await fetch(API_ENDPOINT);
    if (!response.ok) {
        throw new Error(`Gagal memuat data lowongan. Kode Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
};

export const fetchCompanies = async (batchPage) => {
    // API limits response to 100 items per request despite 'limit' param.
    // To implement our "Fetch 1000 items" feature, we perform Parallel Fetching.
    // batchPage 1 = Pages 1-10
    // batchPage 2 = Pages 11-20

    const ITEMS_PER_SUB_REQUEST = 100; // API Limit
    const BATCH_SIZE = 10; // We want 1000 items total (10 * 100)

    const startPage = (batchPage - 1) * BATCH_SIZE + 1;
    const promises = [];

    for (let i = 0; i < BATCH_SIZE; i++) {
        const page = startPage + i;
        const API_ENDPOINT = `https://maganghub.kemnaker.go.id/be/v1/api/list/companies?page=${page}&limit=${ITEMS_PER_SUB_REQUEST}`;
        promises.push(fetch(API_ENDPOINT).then(res => res.json()));
    }

    try {
        const results = await Promise.all(promises);

        // Combine all data
        const combinedData = results.reduce((acc, curr) => {
            return acc.concat(curr.data || []);
        }, []);

        return {
            status: 200,
            message: "Batch fetched successfully",
            data: combinedData,
            meta: {
                batch: batchPage,
                total_loaded: combinedData.length
            }
        };
    } catch (error) {
        throw new Error(`Gagal memuat batch data perusahaan. ${error.message}`);
    }
};
