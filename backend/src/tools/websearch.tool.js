import { TavilySearch } from "@langchain/tavily";
import dotenv from "dotenv";

dotenv.config();

const webSearchTool = new TavilySearch({
    maxResults: 5,
    searchDepth: "basic",
    topic: "general"
});

export default webSearchTool;