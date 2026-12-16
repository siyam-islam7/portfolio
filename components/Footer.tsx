import CurrentYear from "./CurrentYear";
const links = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--footer-border)] bg-[var(--footer-bg)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        {/* Name */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Siyam<span className="text-[var(--accent)]">.</span>
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
            Web developer building clean, fast and modern websites.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-[var(--accent)]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Get in Touch
          </h3>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              <a
                href="mailto:rxsiyam82408@gmail.com"
                className="transition-colors hover:text-[var(--accent)]"
              >
                rxsiyam82408@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+8801352801214" className="transition-colors hover:text-[var(--accent)]">
                01352801214
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/8801352801214"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--accent)]"
              >
                WhatsApp me
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--footer-border)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-[var(--muted)] sm:flex-row">
          <p>© <CurrentYear /> Siyam. All rights reserved.</p>
          <a href="#home" className="transition-colors hover:text-[var(--accent)]">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}