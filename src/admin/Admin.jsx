// src/admin/Admin.jsx
import React, { useState } from "react";
import { marked } from "marked";

/**
 * Small Admin uploader:
 * - paste frontmatter + markdown
 * - filename input
 * - Download .md file to save into src/posts
 * - Preview (rendered markdown)
 *
 * Browser cannot write to your repo; this gives a 1-click download you can drop into src/posts.
 */
export default function Admin() {
  const [md, setMd] = useState(`---\ntitle: "New Post"\ndate: "${new Date().toISOString().slice(0,10)}"\nsummary: "Short summary"\n---\n\nWrite your post here.`);
  const [filename, setFilename] = useState("new-post.md");

  function download() {
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function copyToClipboard() {
    navigator.clipboard?.writeText(md);
    alert("Markdown copied to clipboard — paste into src/posts and save.");
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Admin — Post uploader</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium">File name</label>
        <input
          className="mt-1 w-full p-2 border rounded"
          value={filename}
          onChange={(e) => setFilename(e.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Markdown (frontmatter + content)</label>
          <textarea
            value={md}
            onChange={(e) => setMd(e.target.value)}
            rows={18}
            className="mt-1 w-full p-3 border rounded font-mono text-sm"
          />
          <div className="flex gap-2 mt-3">
            <button onClick={download} className="px-4 py-2 bg-blue-600 text-white rounded">Download .md</button>
            <button onClick={copyToClipboard} className="px-4 py-2 bg-gray-700 text-white rounded">Copy to clipboard</button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Preview</label>
          <div
            className="mt-1 p-3 border rounded prose max-w-none overflow-auto"
            dangerouslySetInnerHTML={{ __html: marked.parse(md) }}
          />
        </div>
      </div>
    </div>
  );
}
