import { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate, useNavigationType } from "react-router";
import { getHomeScroll, saveHomeScroll } from "./utils/homeScroll";
import { Home } from "./components/content/Home";
import { Projects } from "./components/content/Projects";
import { Archive } from "./components/content/Archive";
import { About } from "./components/content/About";
import { Footer } from "./components/content/Footer";
import { CaseStudy } from "./components/content/CaseStudy";

// Jump without animating. The page uses CSS smooth scrolling for in-page
// links, so position resets must ask for "instant" explicitly.
const jumpTo = (top) => window.scrollTo({ top, behavior: "instant" });

function MainPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();

  // Remember how far down the homepage the visitor is, so coming back from a
  // case study returns them to the same spot.
  useEffect(() => {
    const onScroll = () => {
      const hash = window.location.hash;
      if (hash === "" || hash === "#/") saveHomeScroll(window.scrollY);
    };
    const onClick = (e) => {
      if (e.target.closest?.('a[href*="#/work/"]')) saveHomeScroll(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    const state = location.state;
    const savedY = getHomeScroll();
    const returning = state?.restoreScroll || navigationType === "POP";
    if (!returning && !state?.scrollTo) return;

    // Scroll instructions are one-offs: clear them so a reload starts at the top.
    if (state) navigate(location.pathname, { replace: true, state: null });

    if (returning && savedY !== null) {
      jumpTo(savedY);
      return;
    }

    // No remembered position (the case study was opened from a shared link):
    // go to that project's row, or the section a nav link asked for.
    const el = state?.scrollTo && document.getElementById(state.scrollTo.replace(/^#/, ""));
    if (el) el.scrollIntoView({ behavior: "instant" });
  }, [location, navigate, navigationType]);

  return (
    <>
      <Home />
      <Projects />
      <Archive />
      <About />
    </>
  );
}

function App() {
  const location = useLocation();
  const navigationType = useNavigationType();

  // Every new page starts at the top, except a return to the homepage, which
  // MainPage puts back where the visitor was.
  useEffect(() => {
    if (location.state?.scrollTo || location.state?.restoreScroll) return;
    if (navigationType === "POP" && location.pathname === "/" && getHomeScroll() !== null) return;
    jumpTo(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <>
      <main className="min-h-dvh overflow-x-clip px-6 md:px-8 lg:px-12">
        <div className="max-w-[var(--container)] mx-auto">
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
          </Routes>
          <Footer />
        </div>
      </main>
    </>
  );
}

export default App;
