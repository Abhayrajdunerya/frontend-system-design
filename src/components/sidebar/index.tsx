import { Link } from "react-router-dom";

const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Counter", href: "/counter" },
  { label: "Checkbox Counter", href: "/dynamic-checkbox-counter" },
  { label: "Nested Circle", href: "/nested-circle" },
  { label: "Infinite Scroll", href: "/infinite-scroll" },
];

const Sidebar = () => {
  return (
    <aside className="w-60 bg-slate-200 h-screen fixed left-0 p-2 top-0 flex flex-col gap-4">
      {NAV_LINKS.map((link) => (
        <Link
          className="w-full p-2 transition-all duration-300 hover:bg-slate-100"
          key={link.href}
          to={link.href}
        >
          {link.label}
        </Link>
      ))}
    </aside>
  );
};

export default Sidebar;
