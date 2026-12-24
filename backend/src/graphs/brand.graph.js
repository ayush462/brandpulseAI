import {
    StateGraph,
    START,
    END
} from "@langchain/langgraph";

import { BrandState } from "./brand.state.js";

import {
    brandResearchAgent
} from "../agents/brandResearch.agent.js";

import {
    competitorDiscoveryAgent
} from "../agents/competitor.agent.js";

import {
    analysisAgent
} from "../agents/analysis.agent.js";

import {
    strategyAgent
} from "../agents/strategy.agent.js";

// NEW: Import knowledge retrieval node

import {
    retrieveKnowledgeNode
} from "../agents/knowledge.agent.js";


const researchNode = async (state) => {

    const research = await brandResearchAgent(
        state.brand
    );

    return {
        research
    };
};


const competitorNode = async (state) => {

    const result = await competitorDiscoveryAgent(
        state.brand
    );

    return {
        competitors: result.competitors,
        attempts: 1
    };
};


const shouldContinue = (state) => {

    if (state.competitors.length > 0) {
        return "analyze";
    }

    if (state.attempts >= 2) {
        return "analyze";
    }

    return "retry";
};


const workflow = new StateGraph(BrandState)

    // NEW: Register knowledge retrieval node

    .addNode("knowledgeNode", retrieveKnowledgeNode)

    .addNode("researchNode", researchNode)

    .addNode("competitorNode", competitorNode)

    .addNode("analysisNode", analysisAgent)

    .addNode("strategyNode", strategyAgent)

    // NEW: Retrieve knowledge before research

    .addEdge(START, "knowledgeNode")

    .addEdge("knowledgeNode", "researchNode")

    .addEdge("researchNode", "competitorNode")

    .addConditionalEdges(
        "competitorNode",
        shouldContinue,
        {
            retry: "competitorNode",
            analyze: "analysisNode"
        }
    )

    .addEdge("analysisNode", "strategyNode")

    .addEdge("strategyNode", END);


export const brandGraph = workflow.compile();