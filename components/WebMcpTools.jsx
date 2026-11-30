"use client";

import { useEffect } from "react";

// Read-only WebMCP tools for AI agents running in the browser. Does nothing in
// browsers without the API.
const TOOLS = [
  {
    name: "get_site_overview",
    description:
      "Get a Markdown summary of Emsphere Technologies: products, CLMS modules, company pages, contact details and links.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    async execute() {
      const response = await fetch("/llms.txt");
      if (!response.ok) throw new Error(`Could not load the site overview (HTTP ${response.status}).`);
      return { content: [{ type: "text", text: await response.text() }] };
    },
  },
];

export default function WebMcpTools() {
  useEffect(() => {
    // The API has been exposed on document and, in earlier drafts, on navigator.
    const modelContext = document.modelContext || navigator.modelContext;
    if (!modelContext?.registerTool) return;

    const controller = new AbortController();
    for (const tool of TOOLS) {
      // registerTool may return a promise, and may throw on a duplicate name.
      try {
        Promise.resolve(modelContext.registerTool(tool, { signal: controller.signal })).catch(() => {});
      } catch {}
    }
    return () => controller.abort();
  }, []);

  return null;
}
