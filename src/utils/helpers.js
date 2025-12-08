export const parseJsonArray = (str) => {
    try {
        if (!str) return [];
        return JSON.parse(str);
    } catch (error) {
        console.error("Error parsing JSON:", error);
        return [];
    }
};

export const formatDate = (dateString) => {
    if (!dateString) return "Tidak ditentukan";

    try {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    } catch (error) {
        return dateString;
    }
};

export const formatShortDate = (dateString) => {
    if (!dateString) return "";
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
        });
    } catch (error) {
        return dateString.split(" ")[0];
    }
};
