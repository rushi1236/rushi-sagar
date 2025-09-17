import React, { useEffect, useState } from "react";
import Home from "./pages/Home";
import PostView from "./pages/PostView";
import Admin from "./admin/Admin";
import SocialLinks from "./components/SocialLinks";

/**
 * App.jsx
 *
 * Simple hash-based routing:
 * - #admin -> shows Admin
 * - #<slug> -> shows PostView for slug
 * - (no hash) -> shows Home
 *
 * Exposes onOpenPost to Home to open posts by slug.
 */

function parseHash() {
  const h = (window.location.hash || "").replace(/^#/, "");
  if (!h) return { route: "home" };
  if (h === "admin") return { route: "admin" };
  // otherwise assume slug
  return { route: "post", slug: h };
}

export default function App() {
  const [route, setRoute] = useState(parseHash());

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function handleOpenPost(slug) {
    // navigate to #<slug>
    window.location.hash = slug;
  }

  // basic header with SocialLinks (keeps your existing component)
  const Header = () => (
    <header className="w-full border-b py-4 mb-6">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div>
          <a href="/" onClick={(e)=>{e.preventDefault(); window.location.hash="";}} className="text-xl font-bold">Rushi</a>
        </div>
        <div className="flex items-center gap-4">
          <SocialLinks />
          <nav className="text-sm">
            <a className="mr-4" href="#posts" onClick={(e)=>{}}>Blog</a>
            <a className="mr-4" href="#admin">Admin</a>
          </nav>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen text-gray-900">
      <Header />
      <main className="container mx-auto px-4 pb-16">
        {route.route === "home" && <Home onOpenPost={handleOpenPost} />}
        {route.route === "post" && <PostView slug={route.slug} onBack={() => { window.location.hash = ""; }} />}
        {route.route === "admin" && <Admin />}
      </main>
    </div>
  );
}
