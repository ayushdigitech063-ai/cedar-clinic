import type { Block } from "./blog-posts";

export const h = (text: string): Block => ({ type: "h2", text });
export const p = (text: string): Block => ({ type: "p", text });
export const ul = (items: [string, string][]): Block => ({
  type: "ul",
  items: items.map(([lead, text]) => ({ lead, text })),
});
export const a = (text: string, linkText: string, to: string, after = ""): Block => ({
  type: "link",
  text,
  linkText,
  to,
  after,
});
