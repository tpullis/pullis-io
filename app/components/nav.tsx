import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Crafts Collector", href: "/crafts" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  return (
    <nav className="nav-bar">
      {links.map((link, i) => (
        <span key={link.href} className="nav-item">
          {i > 0 && <span className="nav-sep">|</span>}
          <span className="nav-prompt">&gt; </span>
          <Link href={link.href} className="nav-link">
            {link.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
