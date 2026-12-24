import { Annotation } from "@langchain/langgraph";

export const BrandState = Annotation.Root({

    brand: Annotation(),

    // NEW: Retrieved RAG knowledge

    knowledgeContext: Annotation({
        default: () => "",
        reducer: (_, next) => next
    }),

    research: Annotation({
        default: () => null,
        reducer: (_, next) => next
    }),

    competitors: Annotation({
        default: () => [],
        reducer: (_, next) => next
    }),

    analysis: Annotation({
        default: () => null,
        reducer: (_, next) => next
    }),

    strategy: Annotation({
        default: () => null,
        reducer: (_, next) => next
    }),

    attempts: Annotation({
        default: () => 0,
        reducer: (previous, next) => previous + next
    })

});