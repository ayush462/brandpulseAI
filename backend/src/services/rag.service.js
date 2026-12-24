import { searchKnowledge }
    from "./knowledge.service.js";


export const retrieveContext = async (
    brandId,
    query,
    limit = 5
) => {

    const documents = await searchKnowledge(
        brandId,
        query,
        limit
    );

    if (!documents.length) {

        return {
            context: "",
            sources: []
        };
    }

    const context = documents
        .map((doc, index) => {

            return `
Source ${index + 1}
Type: ${doc.source_type}

${doc.content}
            `.trim();

        })
        .join("\n\n---\n\n");

    const sources = documents.map(doc => ({
        id: doc.id,
        type: doc.source_type,
        similarity: doc.similarity,
        metadata: doc.metadata
    }));

    return {
        context,
        sources
    };
};