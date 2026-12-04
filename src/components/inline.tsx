import type { ReactNode } from "react";

// Renders the tiny inline markup used by src/content/manifesto.ts:
// [text](https://url) links and **bold**. Nothing else is interpreted, and only
// https links are turned into anchors.
const TOKEN = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<a key={i++} href={m[2]}>{m[1]}</a>);
    else out.push(<strong key={i++}>{m[3]}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
