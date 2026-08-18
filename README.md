# Build You

Build You is a focused career-preparation application with four modules: **Resume Builder**, **Global Job Search**, **Interview Preparation**, and **Motivational Stories**. It is now a deployed full-stack RAG application: the React and Tailwind interface calls a same-origin server API, so the published site no longer depends on `localhost` or a separate Python host.

## Architecture

| Layer | Location | Responsibility |
| --- | --- | --- |
| React application | `client/` | Responsive four-module workspace, PDF selection, typed server calls, loading states, and actionable error alerts. |
| Managed API | `server/routers.ts` | Same-origin tRPC procedures consumed by the frontend at `/api/trpc`. |
| Resume RAG service | `server/rag.ts` | Securely stores a PDF, extracts resume text with the server-side model, chunks it, ranks relevant excerpts, and grounds generated guidance in those excerpts. |
| Persistent data | `drizzle/schema.ts`, `server/db.ts` | Stores resume metadata and retrieval chunks in the managed database. |
| File storage | `server/storage.ts` | Stores the uploaded PDF in managed object storage rather than a database column. |
| Live jobs | `server/jobSearch.ts` | Retrieves and normalizes public Remote OK listings, preserving source attribution.[1] |

## RAG workflow

The first resume question uploads the PDF to managed storage and invokes the server-side model to transcribe its readable content. The app persists overlapping resume chunks, then ranks those chunks against later resume and interview questions. The response model receives only the highest-ranked excerpts plus the user’s question, which keeps the guidance grounded in the uploaded document instead of relying on generic advice.

The motivational module follows the same retrieval pattern over a concise curated biography knowledge base. The interview module retrieves the connected resume context when available and combines it with the target job description before generating its response.

## Local development

The managed runtime supplies server credentials for model invocation, storage, and database access. No browser-side API key or `VITE_API_BASE_URL` configuration is required.

```bash
pnpm install
pnpm dev
```

The application runs as one service and exposes its typed API through the same origin as the React client. Run the verification suite with:

```bash
pnpm check
pnpm test
pnpm build
```

## Deployed API surface

| Procedure | Input | Result |
| --- | --- | --- |
| `career.resumeChat` | Resume PDF on first use, career context, and a question. | Persists and retrieves resume context, then returns grounded resume advice and a reusable `resumeId`. |
| `career.jobsSearch` | Job title, optional location, and India/international scope. | Returns normalized live job cards from the public provider. |
| `career.interviewChat` | Job description, message, and optional `resumeId`. | Returns a role-aware mock-interview reply using relevant resume context when available. |
| `career.motivationStory` | Career direction and concern. | Returns a retrieved, role-relevant motivation story and practical takeaway. |
| `career.health` | None. | Confirms that the managed API router is reachable. |

## Scope and privacy

The app deliberately remains focused on preparation. It does not add account-management screens, payment flows, background jobs, or unrelated features. Resume PDF bytes are stored in managed object storage, while extracted text and chunks are kept in the database to support retrieval. The earlier standalone `backend/` FastAPI package remains as local reference code, but the published application uses the managed server implementation so every frontend request has a reachable deployed endpoint.

## References

[1] [Remote OK Public API](https://remoteok.com/api)
