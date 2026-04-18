const navLinks = [
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Visit", href: "#visit" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(58,36,24,0.08)] bg-[rgba(251,245,239,0.94)] backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="font-display text-lg font-semibold tracking-[0.12em] text-accent-strong sm:text-xl"
        >
          Cascadja Coffee
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-sm font-medium text-foreground/70 transition hover:text-accent-strong"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#visit"
          className="inline-flex items-center rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-surface transition hover:bg-accent-strong"
        >
          Visit us
        </a>
      </nav>
    </header>
  );
}
