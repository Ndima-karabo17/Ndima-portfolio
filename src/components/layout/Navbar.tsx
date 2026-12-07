import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { profile } from "../../data/profile";
import ThemeToggle from "../ui/ThemeToggle";

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const ResumeButton = ({ className = "" }: { className?: string }) => (
  <a
    href={profile.cv}
    target="_blank"
    rel="noopener noreferrer"
    className={`rounded-lg bg-accent px-5 py-2 text-center font-medium text-white transition hover:bg-accent-hover ${className}`}
  >
    Resume
  </a>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-line bg-page/80 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        <a
          href="#home"
          className="text-2xl font-bold tracking-wide text-accent-text"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-4">
          {/* Desktop menu */}
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-muted transition hover:text-accent-text"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <ResumeButton />
            </li>
          </ul>

          <ThemeToggle />

          {/* Mobile button */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="text-3xl text-fg md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-page md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-6 py-4 text-muted hover:bg-alt"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="p-6">
            <ResumeButton className="block" />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;