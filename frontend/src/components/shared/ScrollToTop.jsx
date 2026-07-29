import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the top whenever the route changes (fixes footer/nav-link scroll retention).
// Temporarily overrides CSS `scroll-behavior: smooth` so page changes land instantly.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return; // preserve in-page anchor scroll
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    // restore next frame so subsequent user scrolls remain smooth
    requestAnimationFrame(() => { html.style.scrollBehavior = prev; });
  }, [pathname, hash]);
  return null;
}
