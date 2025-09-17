// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { marked } from "marked";

/**
 * Simple loader using Vite import.meta.glob for markdown posts.
 * Expects src/posts/*.md files (raw).
 */
export default function Home({ onOpenPost }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // load all posts as raw text
    const modules = import.meta.glob("../posts/*.md", { as: "raw" });
    async function load() {
      const entries = await Promise.all(
        Object.entries(modules).map(async ([path, loader]) => {
          const raw = await loader();
          // parse frontmatter
          const fmMatch = raw.match(/^---\s*([\s\S]*?)\s*---/);
          let fm = {};
          let body = raw;
          if (fmMatch) {
            const fmRaw = fmMatch[1];
            body = raw.slice(fmMatch[0].length).trim();
            fmRaw.split(/\r?\n/).forEach((line) => {
              const [k, ...rest] = line.split(":");
              if (!k) return;
              fm[k.trim()] = rest.join(":").trim().replace(/^["']|["']$/g, "");
            });
          }
          const slugMatch = path.match(/\/([^/]+)\.md$/);
          const slug = slugMatch ? slugMatch[1] : path;
          return {
            slug,
            title: fm.title || slug,
            date: fm.date || null,
            summary: fm.summary || (body.slice(0, 200) + (body.length>200 ? "…" : "")),
            content: body,
            raw
          };
        })
      );
      // sort by date (newest first) if date present
      entries.sort((a,b) => (b.date || "").localeCompare(a.date || ""));
      setPosts(entries);
    }
    load();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero */}
      <header className="grid md:grid-cols-3 gap-6 items-center mb-10">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-extrabold leading-tight">Rushi — Projects & Blog</h1>
          <p className="mt-3 text-lg text-gray-600">
            Quant research · Crypto · ML · Tools — research-first bots, notebooks and writeups.
          </p>

          <div className="mt-4 flex gap-3">
            <a className="px-4 py-2 bg-black text-white rounded" href="#posts">Latest posts</a>
            <a className="px-4 py-2 border rounded" href="mailto:licensed.gambler@gmail.com">Contact</a>
            <a className="px-4 py-2 border rounded" href="https://github.com/rushi1236" target="_blank" rel="noreferrer">GitHub</a>
            <a className="px-4 py-2 border rounded" href="https://www.linkedin.com/in/rushi-sagar-873b4b251/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="h-40 bg-gradient-to-br from-indigo-500 to-sky-400 rounded-lg shadow-lg flex items-center justify-center text-white">
            <div>
              <div className="text-sm">Latest notebooks</div>
              <ol className="mt-2 text-white/90">
                <li>poker-bot (deck, evaluator, sim)</li>
                <li>monte-carlo equity</li>
                <li>rl training</li>
              </ol>
            </div>
          </div>
        </div>
      </header>

      {/* Main: two-column posts + sidebar */}
      <main className="grid md:grid-cols-3 gap-8">
        <section id="posts" className="md:col-span-2">
          <div className="grid md:grid-cols-2 gap-6">
            {posts.map(p => (
              <article key={p.slug} className="border rounded-lg p-4 hover:shadow-lg transition">
                <div className="text-sm text-gray-500">{p.date ? format(new Date(p.date), "dd MMM yyyy") : ""}</div>
                <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-gray-700">{p.summary}</p>
                <div className="mt-3 flex justify-between items-center">
                  <button
                    className="text-sm text-indigo-600"
                    onClick={() => onOpenPost?.(p.slug)}
                  >Read →</button>
                  <a className="text-xs text-gray-500" href={`#${p.slug}`} onClick={(e)=>{e.preventDefault(); navigator.clipboard?.writeText(window.location.href + `#${p.slug}`); alert("Permalink copied");}}>Share</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <div className="p-4 border rounded">
            <h4 className="font-semibold">Contact</h4>
            <p className="text-sm mt-2">Email: <a href="mailto:licensed.gambler@gmail.com" className="text-indigo-600">licensed.gambler@gmail.com</a></p>
            <p className="text-sm mt-1">GitHub: <a href="https://github.com/rushi1236" className="text-indigo-600" target="_blank" rel="noreferrer">rushi1236</a></p>
            <p className="text-sm mt-1">LinkedIn: <a href="https://www.linkedin.com/in/rushi-sagar-873b4b251/" className="text-indigo-600" target="_blank" rel="noreferrer">linkedin.com/in/rushi</a></p>
          </div>

          <div className="p-4 border rounded">
            <h4 className="font-semibold">Skills</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Python","React","Tailwind","ML","Quant","CCXT"].map(s => (
                <span key={s} className="text-xs px-2 py-1 border rounded">{s}</span>
              ))}
            </div>
          </div>

          <div className="p-4 border rounded">
            <h4 className="font-semibold">About</h4>
            <p className="text-sm mt-2">Building research-first bots & quant tools — notebooks, simulations and ML agents.</p>
          </div>
        </aside>
      </main>
    </div>
  );
}
