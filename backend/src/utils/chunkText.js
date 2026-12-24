export const chunkText = (
    text,
    chunkSize = 1000,
    overlap = 200
) => {

    if (typeof text !== "string" || !text.trim()) {
        return [];
    }

    if (chunkSize <= 0 || overlap < 0 ||
        overlap >= chunkSize) {
        throw new Error("Invalid chunk configuration");
    }

    const chunks = [];

    let start = 0;

    while (start < text.length) {

        const end = Math.min(
            start + chunkSize,
            text.length
        );

        chunks.push(
            text.slice(start, end)
        );

        if (end === text.length) {
            break;
        }

        start = end - overlap;
    }

    return chunks;
};