const https = require('https');

// Simulate the fetchCompanies logic in a script
const fetchCompanies = async (batchPage) => {
    const ITEMS_PER_SUB_REQUEST = 100;
    const BATCH_SIZE = 10;

    const startPage = (batchPage - 1) * BATCH_SIZE + 1;
    const promises = [];

    console.log(`Fetching Batch ${batchPage}: Pages ${startPage} to ${startPage + BATCH_SIZE - 1}`);

    for (let i = 0; i < BATCH_SIZE; i++) {
        const page = startPage + i;
        const url = `https://maganghub.kemnaker.go.id/be/v1/api/list/companies?page=${page}&limit=${ITEMS_PER_SUB_REQUEST}`;

        promises.push(new Promise((resolve, reject) => {
            https.get(url, (res) => {
                let data = '';
                res.on('data', c => data += c);
                res.on('end', () => {
                    try {
                        const json = JSON.parse(data);
                        resolve(json);
                    } catch (e) { resolve({ data: [] }); }
                });
            }).on('error', err => resolve({ data: [] })); // Resolve empty on error to keep processing
        }));
    }

    try {
        const results = await Promise.all(promises);
        const combinedData = results.reduce((acc, curr) => {
            // Basic response validation
            const items = (curr && curr.data) ? curr.data : [];
            return acc.concat(items);
        }, []);

        console.log(`Success! Total items fetched: ${combinedData.length}`);
        if (combinedData.length > 0) {
            console.log("Sample Item:", combinedData[0].nama_perusahaan);
        }
        return combinedData;

    } catch (error) {
        console.error("Batch fetch failed:", error);
    }
};

fetchCompanies(1);
