// Diabol Guides (decided 15 Nov 2026): free, text-only, step-by-step guides at diabolai.com/guides.
// The site reads these documents; this Studio only edits them. No image field: the link preview is drawn from the title by code.
// Text fields are plain markdown (paragraphs, lists, **bold**, `code`, [links](url), ``` fences). The site renders it safely.
const TOOLS = ["Claude", "n8n", "Obsidian"];
const TOPICS = ["Sales", "Operations", "Content", "Setup"];

export default {
  name: "guide",
  title: "Guide",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", description: "Names the result, in Title Case.", validation: Rule => Rule.required().max(90) },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: Rule => Rule.required() },
    { name: "promise", title: "Promise", type: "string", description: "One line: what the reader has when they are done.", validation: Rule => Rule.required().max(200) },
    { name: "tools", title: "Tools", type: "array", of: [{ type: "string" }], options: { list: TOOLS, layout: "tags" } },
    { name: "topics", title: "Topics", type: "array", of: [{ type: "string" }], options: { list: TOPICS, layout: "tags" } },
    { name: "minutes", title: "Minutes to set up", type: "number", validation: Rule => Rule.min(1).max(600).integer() },
    { name: "youNeed", title: "What you need", type: "array", of: [{ type: "string" }] },
    { name: "intro", title: "Intro", type: "text", rows: 6, description: "Markdown. Why this matters and what you will have at the end." },
    {
      name: "steps",
      title: "Steps",
      type: "array",
      validation: Rule => Rule.required().min(1),
      of: [{
        type: "object",
        name: "guideStep",
        fields: [
          { name: "heading", title: "Heading", type: "string", validation: Rule => Rule.required() },
          { name: "body", title: "Body", type: "text", rows: 10, description: "Markdown." },
          { name: "prompt", title: "Prompt to copy", type: "text", rows: 8, description: "Optional. Shown with a Copy button." },
          { name: "after", title: "After the prompt", type: "text", rows: 4, description: "Optional markdown shown below the prompt, for what to do with its answer." },
        ],
        preview: { select: { title: "heading", subtitle: "prompt" }, prepare: ({ title, subtitle }) => ({ title, subtitle: subtitle ? "Has a prompt" : "" }) },
      }],
    },
    { name: "outro", title: "What you have now", type: "text", rows: 4, description: "Markdown." },
    { name: "download", title: "Download", type: "file", description: "Optional: a skill or file the reader can download." },
    {
      name: "sources",
      title: "Sources",
      type: "array",
      of: [{ type: "object", name: "guideSource", fields: [
        { name: "title", title: "Title", type: "string", validation: Rule => Rule.required() },
        { name: "url", title: "URL", type: "url", validation: Rule => Rule.required().uri({ scheme: ["https", "http"] }) },
      ] }],
    },
    { name: "factCheck", title: "Fact-check", type: "text", rows: 4, readOnly: true, description: "Written by the guide writer: the Perplexity check that cleared this guide." },
    { name: "publishedAt", title: "Published at", type: "datetime", description: "The site shows a guide only once this is set and in the past." },
    { name: "updatedAt", title: "Updated at", type: "datetime" },
  ],
  orderings: [{ title: "Published, newest first", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "promise" } },
};
