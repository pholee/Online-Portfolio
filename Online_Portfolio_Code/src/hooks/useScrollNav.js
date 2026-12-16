import { useNavigate, useLocation } from "react-router";

// Scrolls to a section of the homepage (e.g. "#about"), or to the very top
// for "#home". From a case study, it goes to the homepage first and lands on
// that section. CSS scroll-behavior gives the glide and honours reduced motion;
// scroll-padding-top keeps the section clear of the sticky header.
export const useScrollNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    if (id === "#home") {
      window.scrollTo({ top: 0 });
      return;
    }
    // getElementById rather than querySelector: slugs like "2d-platformer-game"
    // start with a digit, which isn't a valid CSS id selector.
    document.getElementById(id.replace(/^#/, ""))?.scrollIntoView();
  };
};
