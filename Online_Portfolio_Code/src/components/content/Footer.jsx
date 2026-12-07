import { useScrollNav } from "../../hooks/useScrollNav";

export const Footer = () => {
  const scrollTo = useScrollNav();

  return (
    <footer className="flex justify-between items-center flex-wrap gap-3 pb-10 font-mono text-[.74rem] text-text-3">
      <span className="inline-flex items-center gap-[.7em]">
        Phoebe Lee · London
      </span>

      <span className="inline-flex items-center gap-[1.2em]">
        <span>© 2026</span>
      </span>
    </footer>
  );
};
