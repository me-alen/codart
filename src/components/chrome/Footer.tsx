import Link from "next/link";
import { footer, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="gutter border-t border-ink-600 pt-20 pb-10">
      <div className="flex flex-col gap-12 sm:flex-row sm:justify-between">
        <div>
          <p className="kicker">Get in touch</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 block text-2xl font-medium tracking-[-0.03em] transition-colors duration-300 hover:text-accent-text sm:text-3xl"
          >
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="flex gap-10 sm:gap-14">
          {footer.socials.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {footer.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    className="text-sm text-bone-dim transition-colors hover:text-bone"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          <ul className="flex flex-col gap-3">
            {footer.legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-bone-dim transition-colors hover:text-bone"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* The wordmark as a real close — bled to the gutters, tagline beneath. */}
      <div className="mt-20 sm:mt-28">
        <p
          aria-hidden="true"
          className="text-[19vw] leading-[0.78] font-semibold tracking-[-0.05em] text-ink-700 select-none"
        >
          {site.name}
          <span className="text-accent">.</span>
        </p>
        <div className="mt-8 flex flex-col gap-3 border-t border-ink-600 pt-6 sm:flex-row sm:justify-between">
          <p className="kicker">{site.tagline}</p>
          <p className="kicker">
            © {year} {site.name} — {site.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
