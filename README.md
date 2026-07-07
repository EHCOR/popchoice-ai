# Overview
PopChoice is a simple movie recommendation app using RAG (Retrieval-Augmented Generation).

It embeds your question, finds matching movie context in a Supabase vector store, and asks the OpenAI Chat Completions API for a recommendation based on the available content.

Basic Vite, React, TypeScript, and Tailwind CSS project.

>**Disclaimer:** This is a demo project. It runs entirely in the browser,
>which exposes your API keys to the client. It is **not safe to deploy**

# Getting Started
Create your `.env`
```
VITE_OPENAI_API_KEY=Your OpenAI API key
VITE_OPENAI_MODEL=your chat model (e.g. gpt-4o-mini)
VITE_SUPABASE_URL=your Supabase project URL
VITE_SUPABASE_API_KEY=your Supabase API key
```

Your Supabase project needs a `documents` table (with `content` and `embedding` columns)
and a `match_documents` RPC for vector similarity search.

Install the dependencies and run the project
```
bun install
bun run dev
```
