import { storeKnowledge }
    from "./knowledge.service.js";


export const indexAgentResult = async (
    brandId,
    sourceType,
    data
) => {

    if (!data) {
        return [];
    }

    try {

        const documents = await storeKnowledge(
            brandId,
            sourceType,
            data,
            {
                source: "ai_agent",
                indexedAt: new Date().toISOString()
            }
        );

        console.log(
            `[RAG] Indexed ${documents.length} ${sourceType} chunks`
        );

        return documents;

    } catch (error) {

        console.error(
            `[RAG] ${sourceType} indexing failed:`,
            error.message
        );

        return [];
    }
};