const https = require('https');

const url = "https://maganghub.kemnaker.go.id/be/v1/api/list/companies?page=1&limit=1000";

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            console.log("Total received items:", json.data ? json.data.length : 0);
            console.log("Meta:", JSON.stringify(json.meta || {}));
        } catch (e) {
            console.error("Error parsing JSON:", e.message);
        }
    });
}).on('error', (err) => {
    console.error("Error:", err.message);
});
