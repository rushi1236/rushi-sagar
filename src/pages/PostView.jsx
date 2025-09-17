// src/pages/PostView.jsx
import React, { useEffect, useState } from "react";
import { marked } from "marked";
import { format } from "date-fns";

export default function PostView({ slug, onBack }) {
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const raw = await import(`../posts/${slug}.md?raw`);
        // parse frontmatter
        const fmMatch = raw.default.match(/^---\s*([\s\S]*?)\s*---/);
        let fm = {};
        let body = raw.default;
        if (fmMatch) {
          const fmRaw = fmMatch[1];
          body = raw.default.slice(fmMatch[0].length).trim();
          fmRaw.split(/\r?\n/).forEach((line) => {
            const [k, ...rest] = line.split(":");
            if (!k) return;
            fm[k.trim()] = rest.join(":").trim().replace(/^["']|["']$/g, "");
          });
        }
        setPost({ fm, body });
      } catch (err) {
        console.error(err);
        setPost({ fm: { title: "Not found" }, body: "Post not found." });
      }
    }
    load();
  }, [slug]);

  if (!post) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button className="text-sm text-gray-600 mb-4" onClick={() => onBack?.()}>← Back</button>
      <h1 className="text-3xl font-bold">{post.fm.title}</h1>
      {post.fm.date && <div className="text-sm text-gray-500 mt-1">{format(new Date(post.fm.date), "dd MMM yyyy")}</div>}
      <div className="mt-6 prose" dangerouslySetInnerHTML={{ __html: marked.parse(post.body) }} />
    </div>
  );
}
