import React, { useEffect, useState } from 'react';
import { loadPosts } from '../lib/posts';

export default function BlogList({ onOpen }) {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    loadPosts().then(setPosts);
  }, []);
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Blog</h2>
      </div>
      <div className="grid gap-4">
        {posts.map((p) => {
          const title = p.meta.title || p.slug;
          const excerpt = p.meta.excerpt || (p.body.slice(0, 200) + '...');
          return (
            <article key={p.slug} className="bg-white p-4 rounded border">
              <h3 className="text-lg font-medium">
                <button onClick={() => onOpen(p.slug)} className="text-left">
                  {title}
                </button>
              </h3>
              <p className="text-xs text-gray-500">{p.meta.date}</p>
              <p className="mt-2 text-sm text-gray-700">{excerpt}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
