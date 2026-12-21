# IS Copilot — AI-Powered Indian Standards Intelligence for Procurement

<p align="center">
  <img src="public/india-map.png" alt="IS Copilot Banner" width="120" />
</p>

<p align="center">
  <strong>Smart India Hackathon (SIH 2026) | Problem Statement: SIH26108</strong><br />
  <em>Next-Generation Standards Recommendation, Gap Analysis & Tender Intelligence System for GeM and Public Procurement</em>
</p>

<p align="center">
  <a href="https://indian-standards-sih-testing.vercel.app/"><img src="https://img.shields.io/badge/Live%20Demo-Vercel%20Production-blue?style=for-the-badge&logo=vercel" alt="Live Demo" /></a>
  <a href="https://github.com/RajanKumar44/SIH-IS-Copilot"><img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub" /></a>
  <img src="https://img.shields.io/badge/SIH-2026%20Selected-FF9933?style=for-the-badge" alt="SIH 2026" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%2019-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite%208-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Supabase%20pgvector-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" />
</p>

---

## Before using the demo

The catalog contains representative metadata and paraphrased summaries. Verify the applicable edition, amendments and certification requirements directly with BIS before using any recommendation in a tender. A confidence score measures a match within this dataset. It cannot establish compliance.

Use public or synthetic examples only. The browser extracts PDF text and sends the extracted content to the analysis API. Depending on configuration, external providers may process it and Supabase may store analysis history. The history routes do not separate users. Keep shared demos free of confidential drafts and disable persistence on public instances.

## 📌 Executive Summary

Public procurement officers across Indian Government Departments, Central Public Sector Undertakings (CPSUs), and municipal bodies prepare thousands of technical tenders annually on platforms like **GeM (Government e-Marketplace)**. Under the **Public Procurement Policy**, tenders must cite applicable **Indian Standards (IS)** established by the **Bureau of Indian Standards (BIS)** to guarantee safety, interoperability, and quality.

### The Problem
* **Massive Standards Catalog**: Over 20,000+ active Indian Standards with frequent revisions, amendments, and cross-references.
* **Complex Multi-Tier Norms**: Recommending an equipment standard requires knowing its mandatory safety tests, performance thresholds, and installation practices.
* **Semantic Mismatch**: Traditional search fails when tender descriptions use colloquial terms, technical slang, or Hindi/Hinglish (e.g., *"waterproof 120W street light"* vs *"IS 10322 (Part 5/Sec 3) IP66"*).
* **Outdated References**: Tenders often inadvertently cite obsolete or superseded editions (e.g., citing *IS 694:1990* instead of *IS 694:2010*), triggering vendor disputes and audit disqualifications.
* **Missing Certifications**: Ambiguity over whether a product requires **BIS ISI Mark**, **CRS (Compulsory Registration Scheme)**, or **Hallmarking**.

### The Solution: IS Copilot
**IS Copilot** is a high-precision, evidence-grounded AI copilot built specifically to eliminate procurement errors. It ingests tender text or PDFs, parses specifications across **English, Hindi, and Hinglish**, retrieves and ranks the exact BIS standards, verifies version currency, maps normative relationship graphs, uncovers compliance gaps, and auto-generates a standards-compliant tender specification.

---

## 🚀 Key Features

| Capability | Technical Realization | User Benefit |
|---|---|---|
| **Multilingual Tender Analysis** | Devanagari detection + concept lexicon mapping for EN / HI / Hinglish | Procurement officers can query in native Hindi or mixed technical Hinglish without translation barriers. |
| **Client-Side PDF Extraction** | In-browser parsing with `pdf.js` (OCR-ready architecture) | The browser parses the PDF and submits extracted text for server analysis. |
| **Transparent Confidence Model** | 6-factor deterministic scoring with animated donut chart | Full explainability: judges and procurement committees see exact point breakdowns (semantic, metadata, coverage, etc.). |
| **Interactive Knowledge Graph** | `@xyflow/react` visualization of typed standard relationships | Visualizes the ecosystem: primary product, normative test methods, safety norms, dimensional requirements, and certification nodes. |
| **Automated Gap Analysis** | Heuristic & rule-based engine covering 10 distinct failure modes | Automatically flags missing test clauses, ambiguous warranties, and unspecified environmental parameters. |
| **Outdated-Reference Detection** | Granular version status engine against BIS catalog | Identifies superseded, withdrawn, or amended editions in tender drafts before public release. |
| **Standards-Ready Tender Generator** | 9-section structured specification builder | Export copy-paste-ready tender clauses formatted for GeM with full normative citations. |
| **Evidence-Grounded Copilot** | Context-restricted AI assistant with strict citation guardrails | Chat with the assistant to query *"Why was this standard selected?"* or *"What testing standards apply?"* with zero hallucinations. |
| **Dual Runtime Modes** | Zero-config offline **Demo Mode** + Enterprise **Live Mode** | Works out-of-the-box without API keys; scales with Anthropic Claude, OpenAI, Voyage AI, and Supabase pgvector. |

---

## 🏛️ System Architecture

IS Copilot is designed with a **clean hexagonal (ports-and-adapters) architecture** ensuring strict decoupling between the user interface, the isomorphic processing engine, and external cloud providers.

```mermaid
flowchart TD
    subgraph Client ["Client Layer (React 19 + TypeScript + Tailwind CSS v4)"]
        UI["Modern Web Interface (Dashboard, Explorer, Graph, Gaps, Spec Generator)"]
        PDF["Client-Side PDF Text Extractor (pdf.js)"]
        STORE["Local State & Cache Engine"]
    end

    subgraph API ["API & Integration Layer (Node.js / Vercel Serverless)"]
        ROUTER["Framework-Agnostic Express Router"]
        ZOD["Zod Schema Validation & Input Sanitization"]
        RATE["Per-IP Rate Limiting & Security Middlewares"]
        ADAPTER["Vercel Serverless Function Adapter (api/index.js)"]
    end

    subgraph Engine ["Isomorphic Core Engine (src/engine)"]
        LANG["Language Detector & Multilingual Normalizer (EN / HI / Hinglish)"]
        EXTRACT["Parameter & Requirement Extractor (30+ Engineering Rules)"]
        EMBED["Dual Embedding Providers (Deterministic Local 384d / Voyage AI)"]
        RETRIEVE["Vector Retrieval & Hybrid Filtering"]
        RERANK["Multi-Factor Scoring & Ranking Engine"]
        GRAPH["Typed Graph Expansion (Normative, Safety, Testing, Allied)"]
        GAP["Gap Analysis & Outdated-Reference Detector"]
        SPEC["Tender Specification Builder & Grounded Chat Engine"]
    end

    subgraph Data ["Data & Persistence Layer"]
        INMEM["In-Memory BIS Standards Catalog (data/demo/*.json)"]
        SUPA["Supabase PostgreSQL with pgvector & Row-Level Security"]
        LLM["Cloud LLM Providers (Anthropic Claude / OpenAI / Groq)"]
    end

    UI --> |REST /api/*| ROUTER
    PDF --> UI
    ROUTER --> ZOD --> RATE --> ADAPTER
    ADAPTER --> Engine
    LANG --> EXTRACT --> EMBED --> RETRIEVE --> RERANK --> GRAPH --> GAP --> SPEC
    RETRIEVE <--> INMEM
    RETRIEVE <--> SUPA
    RERANK <--> LLM
    SPEC <--> LLM
```

---

## 🔄 The 7-Stage Evidence-Grounded Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Officer as Procurement Officer
    participant Browser as Browser Client
    participant Engine as IS Copilot Engine
    participant Repo as Standards Repository
    participant LLM as Provider / Local Reranker

    Officer->>Browser: Submits Tender Text or Uploads PDF
    Browser->>Browser: Extracts clean text & detects language (Devanagari / Latin)
    Browser->>Engine: POST /api/analyze (sanitized payload)
    Engine->>Engine: Normalizes terminology (e.g., जलरोधक / waterproof -> IP66)
    Engine->>Engine: Extracts quantitative parameters (W, V, lm/W, IP, THD, CRI)
    Engine->>Repo: Vector similarity search + metadata filtering
    Repo-->>Engine: Returns candidate standards
    Engine->>LLM: Multi-factor reranking & evidence alignment
    LLM-->>Engine: Scored candidates with evidentiary citations
    Engine->>Engine: Expands 1-hop typed graph (normative, safety, testing)
    Engine->>Engine: Executes 10-point Gap Analysis & checks version freshness
    Engine-->>Browser: Full structured report (Recommendations, Graph, Gaps, Spec)
    Browser-->>Officer: Interactive dashboard presentation
```

---

## 📊 Transparent AI Confidence Model

To eliminate black-box AI decisions in critical public tenders, every standard recommendation carries an explainable, deterministic **Recommendation Confidence Score (0–100%)**:

$$	ext{Confidence Score} = 100 	imes sum_{i} (w_i cdot s_i)$$

| Component Factor | Weight ($w_i$) | Description & Criteria |
|---|:---:|---|
| **Semantic Similarity** | **35%** | Cosine similarity between tender embeddings and standard scope/title embeddings. |
| **Metadata Overlap** | **20%** | Match between tender keywords and standard index categories/product tags. |
| **Requirement Coverage** | **15%** | Percentage of extracted quantitative parameters explicitly satisfied by standard scope. |
| **Relationship Density** | **10%** | Connectedness of standard in the normative BIS graph (allied, safety, testing). |
| **Evidence Strength** | **10%** | High-precision textual overlap within official scope definitions. |
| **Category Alignment** | **10%** | Sector classification match (e.g., Electrotechnical, Civil, Mechanical). |

### Confidence Bands
* **Very High ($ge 80%$)**: Definite match; standard covers core product scope, safety, and operational ratings.
* **High ($65% - 79%$)**: Strong match; covers primary specifications with minor allied requirements.
* **Medium ($45% - 64%$)**: General compliance standard or allied testing guideline.
* **Low ($< 45%$)**: Displayed exclusively under *Related Standards*, never recommended as primary.

---

## ⚡ 60-Second Judge Demo Flow

Experience the complete end-to-end flow locally in under a minute:

1. **Launch App**: Run `npm install && npm run dev` and navigate to `http://localhost:5173`.
2. **Select Demo Preset**: On the **Dashboard**, click the pre-filled card **"LED Street Lighting"** (*120W, IP66, outdoor installation*).
3. **Execute Analysis**: Click **"Analyze Standards"**.
4. **Inspect Recommendations**: Observe **IS 10322 (Part 5/Sec 3)** identified at **Very High Confidence**, complete with 15 typed relationships, normative cross-references, and evidence snippets.
5. **View BIS Certifications**: Check the **Certification** tab confirming mandatory **BIS CRS (Compulsory Registration Scheme)** applicability.
6. **Review Gap Analysis**: Open the **Potential Gaps** tab to see automated flags for missing surge protection (IS 16107) and harmonic distortion clauses.
7. **Explore Knowledge Graph**: Click **Knowledge Graph** to interactively pan, zoom, and inspect connected safety and testing standards via React Flow.
8. **Generate GeM Tender Spec**: Switch to **Generate Specification** to produce a 9-section, copy-paste-ready markdown specification.
9. **Test Hindi Query**: Paste:  
   `एलईडी स्ट्रीट लाइट नगर निगम सड़क के लिए, 120 वाट, जलरोधक IP66`  
   Notice the system flawlessly normalizes Hindi concepts to canonical standards.
10. **Test Outdated Detection**: Paste a legacy clause referencing `IS 694:1990` and watch the system flag the superseded standard with the latest `IS 694:2010` replacement.

---

## 🛠️ Tech Stack & Technologies

### Frontend
* **Core Framework**: React 19 (Modern Hooks, Error Boundaries, Concurrent features)
* **Build System**: Vite 8 with fast HMR and optimized asset pipeline
* **Language**: TypeScript 6.0 (Strict mode, full type safety across engine and UI)
* **Styling**: Tailwind CSS v4 with modern CSS theme variables & dark mode support
* **Interactive Graphs**: `@xyflow/react` (React Flow) for DAG standards visualization
* **Icons**: Lucide React
* **Client PDF Engine**: `pdfjs-dist` for secure in-browser text extraction

### Backend & API
* **Runtime**: Node.js 20+ / Node.js 24
* **API Layer**: Framework-agnostic Express router with Vite middleware adapter
* **Validation**: Zod 4 for strict request/response schema validation
* **Serverless Deployment**: Pre-bundled standalone ES module (`api/index.js`) optimized for Vercel Serverless Functions

### AI & Data Engine
* **Local Engine**: Zero-dependency deterministic lexical and n-gram embedding vectorizer (384 dimensions)
* **Vector Store**: In-memory demo repository with cosine similarity ranking; Supabase PostgreSQL + `pgvector` integration
* **Cloud LLM Support**: Pluggable providers for Anthropic Claude (Opus/Sonnet), OpenAI (GPT-4o), Groq (Llama 3.3 70B), Voyage AI

### Testing & Quality
* **Test Runner**: Vitest 5.0 with JSDOM
* **Test Coverage**: Unit and integration tests covering language parsing, extraction, retrieval, ranking, gap rules, router endpoints, and UI flows.

---

## 🚀 Getting Started

### Prerequisites
* **Node.js**: v20.0.0 or higher (tested on Node.js v24)
* **npm**: v10.0.0 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/RajanKumar44/SIH-IS-Copilot.git

# 2. Navigate to project root
cd SIH-IS-Copilot

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The app runs immediately in **Demo Mode** with zero configuration or API keys required!

---

## ⚙️ Environment Configuration

To enable enterprise cloud LLMs or Supabase persistence, copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Default | Purpose / Description |
|---|---|---|
| `AI_PROVIDER` | `demo` | Active LLM provider (`demo` | `anthropic` | `openai` | `groq`) |
| `ANTHROPIC_API_KEY` | — | Anthropic API Key (required when `AI_PROVIDER=anthropic`) |
| `ANTHROPIC_MODEL` | `claude-opus-5` | Claude model identifier |
| `OPENAI_API_KEY` | — | OpenAI API Key (for GPT-4o reranking or text-embedding-3-small) |
| `OPENAI_MODEL` | `gpt-4o-mini` | OpenAI chat completion model |
| `GROQ_API_KEY` | — | Groq API Key (for high-speed Llama 3.3 inference) |
| `EMBEDDING_PROVIDER` | `local` | Vector provider (`local` 384d | `voyage` 512d) |
| `VOYAGE_API_KEY` | — | Voyage AI API Key |
| `SUPABASE_URL` | — | Supabase project URL for pgvector persistence |
| `SUPABASE_SERVICE_ROLE_KEY` | — | Server-only Supabase service-role key |
| `MAX_UPLOAD_MB` | `10` | Maximum allowed tender PDF upload size in MB |
| `RATE_LIMIT_PER_MINUTE` | `60` | Per-IP rate limiting threshold |

> [!NOTE]
> All credentials are **strictly server-side**. They are never bundled into client JavaScript or exposed over public API responses.

---

## 🗄️ Supabase + pgvector Setup

To enable production vector search across thousands of standards:

1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in Supabase and run:
   - `supabase/migrations/0001_schema.sql` (tables, enums, indexes)
   - `supabase/migrations/0002_functions_rls.sql` (pgvector match function & RLS policies)
3. Populate `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in your `.env` file.
4. Ingest the dataset:
   ```bash
   npm run ingest
   ```
5. Restart your server (`npm run dev`). The system will automatically transition from in-memory mode to `repository: supabase:pgvector`.

---

## 🧪 Testing & Validation

### Check the demo catalog without installing dependencies

From the repository root with Node.js 24, run the following command before and after editing files in `data/demo/`.

```bash
node --test scripts/check-catalog.mjs
```

The current snapshot loads 876 standards, 95 relationships and 26 certification mappings. The tests use the same normalizer as the app. They check duplicate IDs, missing references and silently dropped links. Counts may change as the catalog grows. A passing check confirms structural consistency only.

When adding a standard, use a unique lowercase ID and reference it exactly in both mapping files. If a test fails, fix the source record or its links and rerun the check. Include the before and after counts in your pull request.

### Run the application checks after installing dependencies

```bash
# Run all Vitest unit and integration tests
npm test

# Run TypeScript compilation and strict type checking
npm run typecheck

# Run ESLint validation
npm run lint

# Run end-to-end validation pipeline (lint + typecheck + test + build)
npm run validate
```

### Test Coverage Highlights
* **Language Engine**: Hindi script transliteration, Devanagari concept normalization, mixed Hinglish query parsing.
* **Extraction**: Extraction of electrical, mechanical, environmental, and safety parameters.
* **Retrieval & Reranking**: Cosine similarity matching, metadata boosting, lexical fallback on zero hits.
* **Analysis**: Outdated standard detection, gap analysis rules, tender spec assembly.
* **UI Workflows**: Dashboard navigation, judge demo flow, PDF upload handling, Copilot grounded Q&A.

---

## 📦 Project Structure

```
SIH-IS-Copilot/
├── api/                   # Vercel serverless entrypoint & pre-bundled function
│   └── index.js           # Production bundled serverless API handler
├── data/                  # BIS standards datasets & relationships
│   └── demo/              # Normalized JSON dataset (standards, relationships, certifications)
├── public/                # Static public assets (favicon, India map insignia)
├── scripts/               # Utility & CLI execution scripts
│   ├── ingest.ts          # Supabase pgvector dataset ingestion pipeline
│   └── smoke.ts           # End-to-end command-line smoke test
├── server/                # Framework-agnostic backend server
│   ├── config.ts          # Environment variables parsing & validation
│   ├── http.ts            # Web Request/Response adapter helpers
│   ├── persistence.ts     # Analysis history storage interface
│   ├── routes.ts          # REST API route handlers (/api/analyze, /api/status, etc.)
│   └── serverless.ts      # Vercel serverless export definition
├── src/                   # Frontend React 19 application
│   ├── components/        # Reusable UI primitives & feature components
│   │   ├── analysis/      # RecommendationCard, ConfidenceMeter, GapList, etc.
│   │   ├── graph/         # React Flow interactive standards relationship graph
│   │   └── ui/            # Buttons, dialogs, badges, drawer, language toggle
│   ├── context/           # React Context (Language, Theme, Application state)
│   ├── engine/            # Isomorphic Standards Intelligence RAG Engine
│   │   ├── analysis/      # Gap analysis, certification lookup, outdated reference checks
│   │   ├── extraction/    # Engineering requirement extraction rules
│   │   ├── graph/         # Graph expansion & topology traversal
│   │   ├── language/      # Multilingual normalization & lexicon
│   │   ├── providers/     # Pluggable AI & Embedding provider ports
│   │   ├── ranking/       # Multi-factor confidence scoring & reranking
│   │   ├── repository/    # Standards storage adapters (In-Memory & Supabase)
│   │   └── retrieval/     # Vector similarity retrieval
│   ├── layouts/           # AppShell layout with sidebar, header, and copilot drawer
│   ├── pages/             # Route pages (Dashboard, Analyze, Explorer, Graph, Gaps, Spec)
│   └── services/          # API client, PDF text extraction, local storage history
├── supabase/              # Database migrations & schemas
│   └── migrations/        # PostgreSQL schema, pgvector search RPC, RLS policies
├── tests/                 # Automated Vitest test suite
│   ├── engine/            # Core RAG engine unit tests
│   ├── server/            # API router integration tests
│   └── ui/                # JSDOM React UI workflow tests
├── LICENSE                # MIT License
├── package.json           # Dependencies, scripts, and package metadata
├── tsconfig.json          # TypeScript project configuration
├── vercel.json            # Vercel deployment & routing configuration
└── vite.config.ts         # Vite build configuration with Tailwind v4 plugin
```

---

## 👨‍💻 Author & Acknowledgements

**Developed by**:
* **Rajan Kumar** — Lead Developer & Systems Architect  
  GitHub: [@RajanKumar44](https://github.com/RajanKumar44) | Email: [sujalambuj99733@gmail.com](mailto:sujalambuj99733@gmail.com)

**Hackathon Context**:
* **Event**: Smart India Hackathon (SIH 2026)
* **Problem Statement ID**: **SIH26108**
* **Title**: *AI-Powered Recommendation Engine for Identification of Relevant Indian Standards (BIS) in Procurement*
* **Theme**: Smart Automation / Public Procurement / e-Governance

---

## 📄 License

This project is open-source and licensed under the **[MIT License](LICENSE)**.
