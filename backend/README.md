# BrandPulse AI — Backend & Agentic AI Architecture

**AI-powered brand intelligence, competitor research and marketing strategy platform**

`Node.js` · `Express.js` · `PostgreSQL` · `pgvector` · `LangChain.js` · `LangGraph` · `Google Gemini` · `Zod`

## Overview

BrandPulse AI helps businesses understand their market, discover competitors, analyze their brand positioning and generate actionable marketing strategies through specialized AI agents. Instead of repeatedly researching a brand from scratch, BrandPulse stores generated reports in PostgreSQL and automatically indexes useful knowledge for semantic retrieval.

The conversational assistant allows users to ask questions about their brand, previous research and marketing plans. It combines persistent conversation memory, retrieval-augmented generation (RAG) and read-only tools that access the application's actual database.

> **Project status:** Backend MVP implemented and tested by the project author using Postman. React frontend is the next development phase. This document describes the implementation developed through Phase 8; repository-specific paths, environment variable names and non-chat route names should be checked against the source before publishing.

## Table of contents

- [What users can do](#what-users-can-do)
- [Technology stack](#technology-stack)
- [System architecture](#system-architecture)
- [Backend structure](#backend-structure)
- [Multi-agent research workflow](#multi-agent-research-workflow)
- [RAG and autonomous indexing](#rag-and-autonomous-indexing)
- [Conversational AI assistant](#conversational-ai-assistant)
- [Tool calling](#tool-calling)
- [Database design](#database-design)
- [API reference](#api-reference)
- [Local setup](#local-setup)
- [End-to-end example](#end-to-end-example)
- [Testing and security](#testing-and-security)
- [Scope and future improvements](#scope-and-future-improvements)

## What users can do

| Feature | How it helps |
| --- | --- |
| Authentication | Register and access a personal workspace with JWT-protected APIs. |
| Brand management | Register brands and manage their associated information. |
| Competitor management | Add competitors manually or discover candidates using AI. |
| AI research | Generate structured research about a selected brand and its market. |
| Market analysis | Receive positioning, SWOT, advantages, gaps and audience insights. |
| Marketing strategy | Receive SEO, social media, content ideas, differentiation, acquisition and a four-week action plan. |
| Knowledge base | Reuse previously generated research, analysis and strategies through vector search. |
| AI assistant | Ask contextual questions, recall earlier messages and fetch current registered data. |

The frontend is intended to expose these capabilities as a brand dashboard, research reports and conversational assistant. Marketing outputs are recommendations and drafts; the MVP does not automatically publish campaigns, purchase advertising or send marketing communications.

## Technology stack

| Layer | Technology | Why it is used |
| --- | --- | --- |
| API | Node.js, Express.js (JavaScript) | REST endpoints, middleware and application services |
| Authentication | JWT | Identify the requesting user and protect routes |
| Database | PostgreSQL, hosted on Neon | Relational data, durable conversations and flexible reports |
| Database driver | `pg` | Parameterized SQL queries and connection pooling |
| Vector search | pgvector | Store and search semantic embeddings in the same database |
| AI model | Google Gemini | Research, analysis, strategy and conversational generation |
| AI integration | LangChain.js | Model invocation, messages, tools and structured output |
| AI orchestration | LangGraph | Stateful multi-step workflow with conditional execution |
| Validation | Zod | Define and validate structured model responses and tool inputs |
| API testing | Postman | Test endpoints, persistence and integrated AI behavior |
| Frontend (planned) | React + Vite, Tailwind CSS, shadcn/ui | Dashboard and chat interface |

## System architecture

The backend is a **modular monolith**. One Express application contains authentication, brand services, the AI workflow and the chatbot. PostgreSQL serves both relational and vector workloads, reducing infrastructure complexity for the MVP.

```mermaid
flowchart TD
    U[User] --> UI[React dashboard - planned]
    UI --> API[Express REST API]
    API --> AUTH[JWT authentication and ownership checks]
    AUTH --> BUS[Brand and competitor services]
    AUTH --> REP[Research / report service]
    AUTH --> CHAT[Chat service]
    BUS --> PG[(PostgreSQL relational data)]
    REP --> GRAPH[LangGraph research workflow]
    GRAPH --> LLM[Gemini via LangChain]
    GRAPH --> SAVE[Persist structured reports]
    SAVE --> PG
    SAVE --> INDEX[Autonomous indexing]
    INDEX --> EMB[Gemini embeddings]
    EMB --> VDB[(pgvector knowledge base)]
    CHAT --> MEM[Conversation memory]
    MEM <--> PG
    CHAT --> RET[RAG retrieval]
    RET <--> VDB
    CHAT --> AGENT[Chatbot agent]
    MEM --> AGENT
    RET --> AGENT
    AGENT <--> LLM
    AGENT <--> TOOLS[Read-only brand tools]
    TOOLS --> BUS
    AGENT --> OUT[Zod-structured response]
    OUT --> CHAT
```

PostgreSQL relational data and pgvector are logical components of the same database, not separate database servers.

### Request lifecycle

1. A client sends an authenticated REST request.
2. Middleware identifies the user and validates access to the requested resource.
3. A controller validates request data and delegates to a service.
4. The service reads or writes PostgreSQL and invokes the appropriate AI component when required.
5. The AI component returns structured information rather than an arbitrary response shape.
6. The service persists results when applicable and the controller returns JSON.
7. Centralized error handling converts application errors into HTTP responses.

## Backend structure

The following is the logical source layout. Individual filenames may vary in the actual repository.

```text
backend/
├── src/
│   ├── config/          # PostgreSQL pool, Gemini LLM and embedding configuration
│   ├── routes/          # API endpoints and middleware registration
│   ├── controllers/     # HTTP request/response handling
│   ├── middlewares/     # Authentication, resource validation, error handling
│   ├── services/        # Business logic, persistence, retrieval and orchestration
│   ├── agents/          # Research, competitor, analysis, strategy, chatbot
│   ├── graphs/          # LangGraph state, nodes, edges and compiled workflow
│   ├── schemas/         # Zod schemas for structured AI outputs
│   ├── tools/           # Allowed functions exposed to the chatbot
│   └── utils/           # asyncHandler, AppError and shared helpers
├── package.json
├── .env                # Local secrets (never commit)
└── README.md
```

| Module | Responsibility |
| --- | --- |
| `brand.service.js` | Store/retrieve brands with user ownership checks. |
| `competitor.service.js` | Manage brand-specific competitors, including manual and AI sources. |
| Research/report service | Invoke the compiled graph and coordinate report persistence and indexing. |
| `rag.service.js` | Retrieve relevant knowledge from the vector store. |
| `memory.service.js` | Create conversations, load history and persist messages. |
| `chat.service.js` | Combine ownership verification, memory, retrieval and chatbot invocation. |
| `chatbot.agent.js` | Invoke Gemini, select tools, process results and generate Zod output. |
| `brand.tools.js` | Expose approved read-only services as LangChain tools. |
| `chatbot.schema.js` | Define the assistant response contract. |

## Multi-agent research workflow

### Why LangGraph?

A single prompt could produce a long report, but the project separates research, competitor discovery, analysis and strategy into specialized steps. LangGraph manages the state passed between those steps and controls conditional retry behavior.

```mermaid
flowchart TD
    S([START]) --> R[Brand research]
    R --> C[Competitor discovery]
    C --> D{Competitor result sufficient?}
    D -->|Empty and retry budget remains| C
    D -->|Results available or retry exhausted| K[Knowledge retrieval]
    K --> A[Market analysis]
    A --> T[Marketing strategy]
    T --> E([END])
    E --> P[Persist results and index knowledge]
```

The diagram describes the intended research, retrieval and analysis sequence. Knowledge retrieval may be implemented as a dedicated node or inside an existing agent/service; the key requirement is that relevant stored context reaches downstream analysis. Competitor discovery has a bounded retry policy (attempts limited to two in the developed workflow), rather than an unlimited loop.

### Specialized agents

| Agent | Input | Output and purpose |
| --- | --- | --- |
| Brand research | Registered brand details | Research summary and source information; establishes the market context. |
| Competitor discovery | Brand and research context | Candidate competitors, with name, website and description where available. |
| Knowledge retrieval | Selected brand and semantic query | Relevant existing research, analysis and strategies from pgvector. |
| Market analysis | Brand, research, competitors and relevant knowledge | Executive summary, positioning, SWOT, advantages, gaps, target audience and limitations. |
| Marketing strategy | Research and analysis | SEO, social strategies, content ideas, differentiation, acquisition, visibility, four-week plan, KPIs and assumptions. |

Research source information and AI-generated claims should be reviewed; model-generated research is not a guarantee of live web verification or factual accuracy.

### Shared graph state

LangGraph state is a shared data structure used to pass intermediate outputs between nodes. Conceptually:

```javascript
{
  brand: {},
  research: {},
  competitors: [],
  analysis: {},
  strategy: {},
  attempts: 0
}
```

A node reads the current state and returns updates. The next node can use those outputs without independently repeating all prior work. This is orchestration state, not the same as persistent chatbot memory.

### Structured output with Zod

Analysis and strategy use schemas describing their expected fields. For example:

```javascript
const structuredLLM = llm.withStructuredOutput(strategySchema);
const strategy = await structuredLLM.invoke(messages);
```

The model returns a structured object rather than relying on manual parsing of Markdown. Reports can be persisted as JSONB and rendered as structured sections in the frontend. Schema validation checks the structure, not whether every factual claim is correct.

## RAG and autonomous indexing

### The problem RAG solves

Gemini's general knowledge is not a substitute for the application's private, brand-specific reports. RAG retrieves relevant stored information and supplies it as context when the model generates an answer.

### Write path: autonomous indexing

```mermaid
flowchart LR
    A[Generated research, analysis or strategy] --> B[Persist structured result]
    B --> C[Convert useful content to text]
    C --> D[Generate Gemini embedding]
    D --> E[(Brand-scoped knowledge in pgvector)]
```

After a workflow produces useful knowledge, the application automatically runs indexing as part of its report processing path. Each indexed record associates text with its embedding and source type, such as `research`, `analysis` or `strategy`. The project's configured embedding dimension is **768**.

This is not model training and does not modify Gemini's weights. It updates the application's searchable knowledge base. Automatic indexing is not the same as a background scheduler or autonomous web monitoring.

### Read path: knowledge retrieval

```mermaid
flowchart LR
    Q[User question or agent query] --> E[Generate query embedding]
    E --> V[Brand-filtered vector similarity search]
    V --> C[Relevant retrieved text and source metadata]
    C --> L[Gemini prompt context]
    L --> A[Contextual answer]
```

The chat integration uses the following service contract developed for the project:

```javascript
const { context, sources } = await retrieveContext(
  conversation.brand_id,
  message,
  5
);
```

- `brand_id` comes from the authenticated conversation, not model-generated input.
- The query is embedded using a compatible embedding model.
- pgvector ranks stored embeddings by semantic similarity within that brand.
- Up to five documents are retrieved in this chat flow.
- The context is supplied to the chatbot alongside the current question and history.

Returned sources identify retrieved knowledge records; they do not automatically establish a verified citation for every claim in the generated answer. Retrieval quality depends on relevant indexed content and the search implementation.

### How indexing and retrieval connect to the agents

| Component | When it runs | Result |
| --- | --- | --- |
| Autonomous indexing | After useful research/analysis/strategy is produced | Updates the searchable knowledge base. |
| RAG retrieval | When an agent or chatbot needs relevant context | Reads relevant indexed knowledge. |
| LLM generation | After inputs and context are prepared | Produces an analysis, strategy or answer. |

In short: **Workflow generates knowledge → indexing stores it → retrieval finds it → agents reuse it.**

## Conversational AI assistant

The assistant is a separate request-driven flow from the research graph. It uses the same database and model configuration but serves interactive questions rather than automatically launching the full workflow.

```mermaid
sequenceDiagram
    participant U as User
    participant API as Chat API
    participant S as Chat service
    participant DB as PostgreSQL / pgvector
    participant A as Chatbot agent
    participant G as Gemini
    U->>API: Send message + JWT
    API->>S: Conversation ID, user ID, message
    S->>DB: Verify conversation ownership
    S->>DB: Load recent conversation history
    S->>DB: Retrieve brand-specific knowledge
    S->>A: History, question, context, scoped IDs
    A->>G: Invoke model with available tools
    opt Tool requested
        G-->>A: Tool call
        A->>DB: Execute approved read-only service
        DB-->>A: Tool result
        A->>G: ToolMessage with result
    end
    A->>G: Generate Zod-structured response
    G-->>A: Structured answer
    A-->>S: Answer and executed tools
    S->>DB: Persist user and assistant messages
    S-->>API: Response and retrieved sources
    API-->>U: JSON response
```

### Persistent conversation memory

An LLM does not automatically remember previous API requests. BrandPulse stores each conversation and its messages in PostgreSQL. On a new chat request, the memory service loads the latest 20 messages in chronological order and converts them into LangChain `HumanMessage` and `AIMessage` objects.

The assistant receives system instructions, conversation history, retrieved knowledge and the current message. After it responds, the application saves the user message and assistant response. Reusing the conversation ID allows history to survive application restarts. The 20-message window limits context size; earlier messages remain stored but are not automatically included in every prompt.

Assistant responses are stored as JSON strings in the existing `TEXT` content column. The client should parse structured responses when rendering history and gracefully fall back to legacy text messages.

### Chatbot response schema

```javascript
const chatbotSchema = z.object({
  answer: z.string(),
  summary: z.string(),
  recommendations: z.array(z.string()),
  followUpQuestions: z.array(z.string())
});
```

The schema makes the response easier to display in the UI. The prompt asks for no more than three follow-up questions; enforce that in the schema if it is a strict product requirement.

## Tool calling

Tool calling lets Gemini request a predefined backend operation. The model never receives direct database access or permission to run arbitrary SQL.

| Tool | Purpose | Access |
| --- | --- | --- |
| `get_brand_details` | Read registered details for the current brand | Read-only |
| `get_competitors` | Read saved competitors for the current brand | Read-only |

```mermaid
sequenceDiagram
    participant G as Gemini
    participant A as Chatbot agent
    participant T as Approved LangChain tool
    participant S as Existing service
    A->>G: Question and tool definitions
    G-->>A: Tool name, arguments and call ID
    A->>T: Validate and invoke selected tool
    T->>S: Read scoped brand data
    S-->>T: Database result
    T-->>A: Tool output
    A->>G: ToolMessage with matching call ID
    G-->>A: Answer grounded in tool result
```

Tools are created with the verified `brandId` and `userId` captured in JavaScript closures. The model selects the tool name, but it does not choose those security-sensitive identifiers. The chatbot uses a bounded tool-selection loop (five rounds in the developed version), and then a separate structured model invocation produces its final response.

The current chatbot does **not** execute the entire LangGraph research workflow as a tool. Research is initiated through the separate research/report API. This keeps costly research execution predictable and the chatbot focused.

### Four concepts, four different responsibilities

| Concept | Responsibility | Example |
| --- | --- | --- |
| LangGraph state | Share data across steps in one workflow | Transfer SWOT analysis to strategy agent |
| RAG | Find relevant previously indexed knowledge | Retrieve a previous four-week strategy |
| Persistent memory | Recall earlier conversation messages | Remember a user's marketing budget |
| Tool calling | Execute an approved backend function | Fetch actual saved competitors |

## Database design

PostgreSQL combines relational integrity, flexible JSONB reports and vector search in one system.

```mermaid
erDiagram
    USERS ||--o{ BRANDS : owns
    USERS ||--o{ CONVERSATIONS : starts
    BRANDS ||--o{ COMPETITORS : has
    BRANDS ||--o{ CONVERSATIONS : scopes
    BRANDS ||--o{ KNOWLEDGE : indexes
    CONVERSATIONS ||--o{ MESSAGES : contains
```

Logical entities and responsibilities (check the schema/migrations for exact field names):

| Entity | Important information |
| --- | --- |
| `users` | User identity and authentication data |
| `brands` | Brand ID, owner and registered brand details |
| `competitors` | Brand ID, name, website, description, source (`manual` / `ai`), creation time |
| Report data | Brand-associated research, analysis and strategy results using JSONB where appropriate |
| `knowledge` | Brand-scoped source type, content and 768-dimensional embedding; metadata/source association where implemented |
| `conversations` | UUID, user ID, brand ID, title and creation time |
| `messages` | UUID, conversation ID, role (`user` / `assistant`), text content and creation time |

Important design choices:

- UUID primary keys and foreign keys identify related resources.
- Competitor names are unique within a brand, avoiding duplicate entries for the same brand.
- Cascading deletes are defined for dependent entities such as competitors and conversation messages.
- Conversation history uses an index on conversation ID and creation time.
- Conversations can be looked up using user and brand identifiers.
- JSONB is suitable for nested AI reports, while ordinary relational fields support ownership and CRUD operations.
- pgvector provides semantic search over stored vectors. Its vector dimensions must match the configured embedding output.

## API reference

All protected endpoints require the JWT mechanism configured in the application. For the developed chat API, use:

```http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Chat endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/chat/conversations` | Start a conversation for an owned brand |
| GET | `/api/chat/conversations/brand/:brandId` | List the user's conversations for a brand |
| POST | `/api/chat/conversations/:conversationId/messages` | Send a message and get the AI response |
| GET | `/api/chat/conversations/:conversationId/messages` | Retrieve recent conversation history |

### Other API modules

The backend also provides authentication, brand management, competitor CRUD and AI research/report workflows. Their exact route paths and request schemas are repository-dependent; consult the relevant route files before integrating the frontend. The research endpoint invokes the compiled graph; the chat endpoint invokes the conversational assistant.

### Start a conversation

`POST /api/chat/conversations`

```json
{
  "brandId": "<owned-brand-uuid>",
  "title": "Marketing discussion"
}
```

Copy the returned conversation ID from the successful response.

### Send a message

`POST /api/chat/conversations/:conversationId/messages`

```json
{
  "message": "Fetch my saved competitors and suggest a strategy within my previous budget."
}
```

Illustrative response (generated content and sources depend on actual stored data):

```json
{
  "success": true,
  "conversationId": "<conversation-uuid>",
  "message": {
    "answer": "Focus on a targeted local campaign within your budget.",
    "summary": "Prioritize differentiation and local engagement.",
    "recommendations": [
      "Compare saved competitors' positioning",
      "Test a small social media campaign"
    ],
    "followUpQuestions": ["Which audience should we prioritize?"]
  },
  "sources": [
    {
      "id": "<knowledge-document-uuid>",
      "type": "strategy",
      "similarity": 0.89,
      "metadata": {}
    }
  ],
  "executedTools": ["get_competitors"]
}
```

A normal question may result in no executed tools. The sources array can still contain documents because the MVP retrieves knowledge for every chat request.

## Local setup

### Prerequisites

- Node.js and npm (use the version required by `package.json`).
- PostgreSQL database with the `vector` extension available (local PostgreSQL or Neon).
- Google Gemini API credentials.
- Postman or another HTTP client.

### 1. Install dependencies

From the repository's backend directory:

```bash
npm install
```

### 2. Configure environment variables

Create a local `.env` file based on the repository's configuration. The names below are examples; use the exact names referenced by the application's `process.env` calls.

```dotenv
PORT=5000
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
JWT_SECRET=replace-with-a-long-random-secret
GOOGLE_API_KEY=your-gemini-api-key
```

Do not commit `.env`, live database URLs, tokens or API keys. Use a strong generated JWT secret and a secure database connection configuration. If the backend expects a separate Gemini embedding or model configuration, configure it as implemented in `src/config`.

### 3. Initialize the database

Enable pgvector in the selected PostgreSQL database:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

Apply the project's existing SQL schema or migration scripts for users, brands, competitors, report storage, knowledge, conversations and messages. Creating the extension alone does not create any application tables. Match the knowledge vector column to the configured 768-dimensional embeddings.

Verify that the application can connect to the database and that the expected tables exist.

### 4. Start the backend

```bash
npm run dev
```

Confirm that the development script exists in `package.json` and use the configured port in Postman. The sample port above is illustrative. In production, use the actual production start script and set environment secrets in the hosting provider.

## End-to-end example

Imagine a business registers a fictional sportswear brand called **StrideWorks**.

1. The user logs in and registers StrideWorks.
2. The user initiates AI research from the research API (eventually from a dashboard button).
3. LangGraph invokes the research and competitor agents, retrieves available knowledge, then generates a structured market analysis and strategy.
4. The backend saves the report and automatically indexes useful content using embeddings.
5. The user starts a chat and says: "My marketing budget is ₹50,000."
6. The assistant stores the exchange in PostgreSQL.
7. The user asks: "Using our previous strategy and saved competitors, what should we do with the budget?"
8. The chat service obtains the previous budget from memory and relevant strategy from pgvector. If needed, Gemini requests the `get_competitors` tool to fetch current saved records.
9. Gemini combines those inputs and returns structured recommendations.
10. The new messages are stored for follow-up questions, and the frontend can render recommendations, sources and follow-up suggestions.

This example shows why the architecture uses both an orchestrated research workflow and a separate interactive assistant. The research workflow creates reusable knowledge; the assistant helps the user act on that knowledge through questions and approved read operations.

## Testing and security

### Postman end-to-end checklist

| Test | Expected behavior |
| --- | --- |
| Register / login | User can authenticate and access protected modules. |
| Unauthorized request | Missing or invalid credentials are rejected. |
| Brand management | An authenticated user can access their own registered brand. |
| Competitor CRUD | Saved competitors are associated with the selected brand. |
| Run research workflow | Structured report is generated and persisted. |
| Retry policy | Empty competitor results do not cause an unlimited loop. |
| Autonomous indexing | Newly generated knowledge appears in the vector store. |
| Retrieval | Query returns relevant sources associated with the selected brand. |
| Chat memory | Follow-up can recall previously stated information. |
| Restart backend | Same conversation can still access persisted recent history. |
| Tool calling | Explicit data requests return actual saved records and executed tool names. |
| Structured output | Chat response follows the Zod contract. |
| Brand isolation | Another user's conversation or brand is not exposed. |

Use unique details from your stored report to test RAG; an answer containing commonly known competitor names is not sufficient proof of successful retrieval. Inspect retrieved records and compare them with the original report. Use a different user's token to exercise ownership checks, and remove debug logs containing private data before deployment.

### Security design and hardening

The MVP uses authenticated routes, ownership-aware service queries, parameterized SQL, tool allowlisting, scoped IDs and bounded tool/retry loops. Retrieved documents and tool outputs should be treated as untrusted data, not instructions.

Before public production use, check that ownership is enforced end-to-end (including vector queries and competitor tools), validate IDs and request bodies, protect secrets, configure CORS and rate limits, and handle provider timeouts, errors and quota limits. Make paired message inserts transactional, consider concurrent chat requests, and avoid returning sensitive information in error messages. These are hardening recommendations, not claims of an audited or production-certified system.

## Scope and future improvements

### Implemented MVP scope

- PERN-oriented application backend with PostgreSQL and JWT authentication.
- Brand and competitor management.
- Stateful multi-agent LangGraph research, analysis and strategy pipeline.
- Zod structured generation and JSONB persistence.
- pgvector RAG with automatic knowledge indexing.
- Persistent PostgreSQL conversation memory.
- Conversational RAG assistant and basic read-only tool calling.

### Next steps

- React dashboard and authenticated frontend integration.
- Deployment of backend and frontend; environment and CORS configuration.
- Report versioning and indexing deduplication/freshness improvements.
- Query rewriting for ambiguous follow-up questions and better retrieval quality.
- Transactional message persistence, automated tests, rate limiting and observability.
- Background job processing if lengthy research requests require it.

### Deliberately deferred

A separate content-generation agent, chatbot-triggered full research workflows, Human-in-the-Loop (HITL), Model Context Protocol (MCP), Redis/BullMQ, SSE and Docker/CI/CD are not required for the current MVP. Basic content drafting is possible through the existing assistant. HITL becomes important if the platform adds actions such as publishing posts or spending money; MCP may become useful when exposing capabilities to external agent systems.

---

**Project focus:** practical backend engineering and agentic AI integration with a clear separation between workflow orchestration, data persistence, semantic retrieval, conversational context and controlled tool execution.
