import { retrieveContext }
    from "../services/rag.service.js";

export const retrieveKnowledgeNode = async (state) => {

    try {

        const query = `
            Brand: ${state.brand.name}

            Previous brand research,
            competitors, market positioning,
            strengths, weaknesses,
            growth opportunities and marketing strategies.
        `;

        const { context, sources } = await retrieveContext(
            state.brand.id,
            query
        );

        console.log(
            `[RAG] Retrieved ${sources.length} knowledge chunks`
        );

        return {
            knowledgeContext: context
        };

    } catch (error) {

        console.error(
            "[RAG] Retrieval failed:",
            error.message
        );

        return {
            knowledgeContext: ""
        };
    }
};